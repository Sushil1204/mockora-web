import { createHash } from "node:crypto";

import { HttpStatus, Inject, Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import type { Prisma, RefundStatus } from "@prisma/client";

import type { PublicUser } from "../auth/auth.types";
import { expireBookingWithinTransaction } from "../bookings/booking-expiry";
import { lockBooking } from "../bookings/booking-lock";
import { findActivePricingRule } from "../bookings/pricing";
import { BookingsService } from "../bookings/bookings.service";
import { AppException } from "../common/errors/app.exception";
import { readIdempotencyKey } from "../common/idempotency";
import { enqueueNotificationEvent } from "../notifications/notification-events";
import { NotificationsService } from "../notifications/notifications.service";
import { PrismaService } from "../prisma/prisma.service";
import {
  RAZORPAY_CLIENT,
  type RazorpayClient,
  type RazorpayPaymentEntity,
  type RazorpayRefundEntity,
} from "./providers/razorpay.client";
import {
  verifyCheckoutSignature,
  verifyWebhookSignature,
} from "./razorpay-signature";
import type {
  RazorpayCheckoutInput,
  RazorpayRefundInput,
} from "./payments.schemas";

const RAZORPAY = "RAZORPAY" as const;
const PROVIDER_UNKNOWN = "PROVIDER_UNCERTAIN";
const REQUEST_TIMEOUT_MS = 15_000;
const STALE_PAYMENT_MS = 2 * 60_000;
const MAX_ORDER_MINOR = 100_000_000;
const RETRY_DELAYS_SECONDS = [2, 5, 15, 30];

const paymentInclude = {
  booking: {
    include: {
      reservation: { select: { id: true, status: true } },
    },
  },
} satisfies Prisma.PaymentInclude;

type PaymentRecord = Prisma.PaymentGetPayload<{
  include: typeof paymentInclude;
}>;

type OrderOutcome =
  | { kind: "booking_not_found" }
  | { kind: "not_payable"; message: string }
  | { kind: "expired" }
  | { kind: "reservation_unavailable" }
  | { kind: "price_not_configured" }
  | { kind: "unsupported_currency" }
  | { kind: "initializing" }
  | { kind: "status_unknown" }
  | { kind: "reuse" | "create"; payment: PaymentRecord };

type WebhookPayload = {
  event?: string;
  id?: string;
  payload?: {
    payment?: { entity?: WebhookPaymentEntity };
    order?: { entity?: { id?: string } };
    refund?: { entity?: WebhookRefundEntity };
  };
};

type WebhookPaymentEntity = {
  id: string;
  order_id: string;
  amount: number | string;
  currency: string;
  status: "created" | "authorized" | "captured" | "refunded" | "failed";
  captured?: boolean;
  method?: string;
  created_at: number;
  error_description?: string | null;
};

type WebhookRefundEntity = {
  id: string;
  payment_id: string;
  amount?: number | string;
  currency: string;
  status?: string | null;
  created_at?: number;
};

@Injectable()
export class RazorpayPaymentsService {
  private readonly logger = new Logger(RazorpayPaymentsService.name);

  constructor(
    private readonly config: ConfigService,
    private readonly prisma: PrismaService,
    private readonly bookings: BookingsService,
    private readonly notifications: NotificationsService,
    @Inject(RAZORPAY_CLIENT) private readonly client: RazorpayClient,
  ) {}

  isEnabled(): boolean {
    // The webhook secret only guards the webhook endpoint; checkout and the
    // verify endpoint authenticate with the API key pair alone.
    return (
      Boolean(this.config.get<string>("RAZORPAY_KEY_ID")) &&
      Boolean(this.config.get<string>("RAZORPAY_KEY_SECRET"))
    );
  }

  /** Creates or reuses one Razorpay order for an eligible booking. */
  async createOrder(
    actor: PublicUser,
    bookingId: string,
    rawIdempotencyKey?: string,
  ) {
    this.assertEnabled();
    const idempotencyKey = readIdempotencyKey(rawIdempotencyKey);

    await this.bookings.expireOverdueBookings();

    const outcome = await this.prisma.$transaction(async (tx) => {
      await lockBooking(tx, bookingId);

      const booking = await tx.booking.findUnique({
        where: { id: bookingId },
        include: {
          reservation: { select: { id: true, status: true } },
          payments: { where: { status: "SUCCEEDED" }, select: { id: true } },
        },
      });

      if (!booking || booking.candidateUserId !== actor.id) {
        return { kind: "booking_not_found" } as const;
      }

      if (booking.payments.length > 0 || booking.status === "CONFIRMED") {
        return {
          kind: "not_payable",
          message: "This booking has already been paid.",
        } as const;
      }

      if (booking.status === "EXPIRED") {
        return { kind: "expired" } as const;
      }

      if (booking.status !== "APPROVED_PENDING_PAYMENT") {
        return {
          kind: "not_payable",
          message: "This booking is not awaiting payment.",
        } as const;
      }

      const now = new Date();

      if (!booking.paymentDeadline || booking.paymentDeadline <= now) {
        await expireBookingWithinTransaction(
          tx,
          booking,
          "The payment deadline passed.",
        );
        return { kind: "expired" } as const;
      }

      if (!booking.reservation || booking.reservation.status !== "HELD") {
        return { kind: "reservation_unavailable" } as const;
      }

      if (idempotencyKey) {
        const keyed = await tx.payment.findUnique({
          where: {
            bookingId_idempotencyKey: { bookingId, idempotencyKey },
          },
          include: paymentInclude,
        });

        if (keyed) {
          if (
            keyed.provider === RAZORPAY &&
            keyed.providerOrderId &&
            ["CREATED", "PENDING"].includes(keyed.status)
          ) {
            return { kind: "reuse", payment: keyed } as const;
          }

          if (
            keyed.status === "SUCCEEDED" ||
            keyed.status === "REFUNDED" ||
            keyed.status === "REFUND_PENDING"
          ) {
            return {
              kind: "not_payable",
              message: "This booking has already been paid.",
            } as const;
          }

          return { kind: "status_unknown" } as const;
        }
      }

      const open = await tx.payment.findFirst({
        where: {
          bookingId,
          provider: RAZORPAY,
          status: { in: ["CREATED", "PENDING"] },
        },
        orderBy: { createdAt: "desc" },
        include: paymentInclude,
      });

      if (open) {
        if (open.providerOrderId) {
          return { kind: "reuse", payment: open } as const;
        }

        if (open.needsReview) {
          return { kind: "status_unknown" } as const;
        }

        if (now.getTime() - open.createdAt.getTime() < STALE_PAYMENT_MS) {
          return { kind: "initializing" } as const;
        }

        await tx.payment.update({
          where: { id: open.id },
          data: {
            needsReview: true,
            lastErrorCategory: PROVIDER_UNKNOWN,
            reviewReason:
              "Order creation did not complete. Reconcile with Razorpay before retrying.",
          },
        });

        return { kind: "status_unknown" } as const;
      }

      let price = booking.priceAmount;
      let currency = booking.currency;

      // A booking created before an admin configured pricing stays unpriced.
      // Resolve the current rule so an approved booking can still be paid.
      if (!price || !currency) {
        const pricing = await findActivePricingRule(
          tx,
          booking.durationMinutes,
          now,
        );

        if (!pricing) {
          return { kind: "price_not_configured" } as const;
        }

        price = pricing.candidatePriceAmount;
        currency = pricing.currency;

        await tx.booking.update({
          where: { id: booking.id },
          data: {
            priceAmount: pricing.candidatePriceAmount,
            currency: pricing.currency,
            expertPayoutAmount: pricing.expertPayoutAmount,
            platformAmount: pricing.platformAmount,
          },
        });
      }

      if (price === null || !Number.isInteger(price) || price <= 0) {
        return { kind: "price_not_configured" } as const;
      }

      if (currency !== "INR") {
        return { kind: "unsupported_currency" } as const;
      }

      const amount = price * 100;

      if (
        !Number.isSafeInteger(amount) ||
        amount < 100 ||
        amount > MAX_ORDER_MINOR
      ) {
        return { kind: "price_not_configured" } as const;
      }

      const payment = await tx.payment.create({
        data: {
          bookingId,
          provider: RAZORPAY,
          amount: price,
          currency,
          status: "CREATED",
          idempotencyKey,
          attemptCount: 1,
        },
        include: paymentInclude,
      });

      return { kind: "create", payment } as const;
    });

    if (outcome.kind === "create") {
      return this.createProviderOrder(outcome.payment);
    }

    if (outcome.kind === "reuse") {
      return this.checkoutResponse(outcome.payment);
    }

    return this.throwOrderOutcome(outcome);
  }

  /** Verifies the Checkout signature and Razorpay's authoritative status. */
  async verifyCheckout(actor: PublicUser, input: RazorpayCheckoutInput) {
    this.assertEnabled();

    const payment = await this.prisma.payment.findUnique({
      where: { providerOrderId: input.razorpay_order_id },
      include: paymentInclude,
    });

    if (!payment || payment.booking.candidateUserId !== actor.id) {
      throw this.paymentNotFound();
    }

    const keySecret = this.requireKeySecret();

    if (
      !verifyCheckoutSignature(
        input.razorpay_order_id,
        input.razorpay_payment_id,
        input.razorpay_signature,
        keySecret,
      )
    ) {
      throw new AppException(
        "PAYMENT_SIGNATURE_INVALID",
        "The payment signature could not be verified.",
        HttpStatus.BAD_REQUEST,
      );
    }

    if (payment.status === "SUCCEEDED") {
      if (payment.providerPaymentId === input.razorpay_payment_id) {
        return this.statusResponse(payment);
      }

      throw new AppException(
        "PAYMENT_DUPLICATE",
        "This booking already has a successful payment.",
        HttpStatus.CONFLICT,
      );
    }

    if (
      payment.providerPaymentId &&
      payment.providerPaymentId !== input.razorpay_payment_id
    ) {
      throw new AppException(
        "PAYMENT_ID_CONFLICT",
        "This order is already associated with another payment.",
        HttpStatus.CONFLICT,
      );
    }

    let providerPayment: RazorpayPaymentEntity;

    try {
      providerPayment = await this.client.fetchPayment(
        input.razorpay_payment_id,
      );
    } catch (error) {
      this.classifyProviderError(error, payment.id);
      throw this.providerUnavailable();
    }

    const validated = this.validateProviderPayment(payment, providerPayment);

    if (validated.status === "authorized" && !validated.captured) {
      try {
        providerPayment = await this.client.capturePayment(
          validated.id,
          validated.amount,
          validated.currency,
        );
      } catch (error) {
        this.classifyProviderError(error, payment.id);
        throw this.providerUnavailable();
      }
    }

    if (!providerPayment.captured || providerPayment.status !== "captured") {
      if (providerPayment.status === "failed") {
        await this.markFailed(payment.id, providerPayment);
      }

      throw new AppException(
        "PAYMENT_NOT_CAPTURED",
        "Razorpay has not captured this payment yet. Check the status again shortly.",
        HttpStatus.CONFLICT,
      );
    }

    const result = await this.confirmCapturedPayment(
      payment.id,
      providerPayment,
    );

    if (result.kind === "payment_not_found") {
      throw this.paymentNotFound();
    }

    return this.statusResponse(
      await this.prisma.payment.findUniqueOrThrow({
        where: { id: payment.id },
        include: paymentInclude,
      }),
    );
  }

  /** GET /bookings/:bookingId/payment-status — authoritative status for the UI. */
  async getBookingPaymentStatus(actor: PublicUser, bookingId: string) {
    this.assertEnabled();
    await this.bookings.expireOverdueBookings();

    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        payments: {
          where: { provider: RAZORPAY },
          orderBy: { createdAt: "desc" },
          take: 1,
        },
      },
    });

    if (!booking || booking.candidateUserId !== actor.id) {
      throw new AppException(
        "BOOKING_NOT_FOUND",
        "The booking does not exist.",
        HttpStatus.NOT_FOUND,
      );
    }

    const latest = booking.payments[0] ?? null;

    if (latest && ["CREATED", "PENDING"].includes(latest.status)) {
      await this.reconcilePayment(latest.id);
    }

    const payment: PaymentRecord | null = latest
      ? await this.prisma.payment.findUnique({
          where: { id: latest.id },
          include: paymentInclude,
        })
      : null;

    const currentBooking = await this.prisma.booking.findUniqueOrThrow({
      where: { id: bookingId },
      select: {
        id: true,
        status: true,
        paymentDeadline: true,
        priceAmount: true,
        currency: true,
        confirmedAt: true,
      },
    });

    return {
      booking: {
        ...currentBooking,
        paymentDeadline: currentBooking.paymentDeadline?.toISOString() ?? null,
        confirmedAt: currentBooking.confirmedAt?.toISOString() ?? null,
      },
      payment: payment ? toPaymentResponse(payment) : null,
      checkout:
        payment && payment.providerOrderId && payment.status === "PENDING"
          ? this.checkout(payment)
          : null,
    };
  }

  /** Raw-body Razorpay webhook. Webhooks are the authoritative event source. */
  async handleWebhook(
    rawBody: Buffer | string,
    signature: string | undefined,
    eventIdHeader?: string,
  ) {
    this.assertEnabled();
    const webhookSecret = this.requireWebhookSecret();

    if (!verifyWebhookSignature(rawBody, signature, webhookSecret)) {
      throw new AppException(
        "WEBHOOK_SIGNATURE_INVALID",
        "The webhook signature could not be verified.",
        HttpStatus.BAD_REQUEST,
      );
    }

    let payload: WebhookPayload;

    try {
      payload = JSON.parse(rawBody.toString()) as WebhookPayload;
    } catch {
      throw new AppException(
        "WEBHOOK_INVALID_PAYLOAD",
        "The webhook payload is not valid JSON.",
        HttpStatus.BAD_REQUEST,
      );
    }

    const eventType = payload.event?.trim();

    if (!eventType) {
      throw new AppException(
        "WEBHOOK_INVALID_PAYLOAD",
        "The webhook payload has no event type.",
        HttpStatus.BAD_REQUEST,
      );
    }

    const paymentEntity = payload.payload?.payment?.entity;
    const refundEntity = payload.payload?.refund?.entity;
    const orderId =
      paymentEntity?.order_id ?? payload.payload?.order?.entity?.id ?? null;
    const paymentId = paymentEntity?.id ?? refundEntity?.payment_id ?? null;
    const eventId =
      eventIdHeader ||
      payload.id ||
      `${eventType}:${paymentId ?? orderId ?? createHash("sha256").update(rawBody.toString()).digest("hex")}`;

    const existing = await this.prisma.paymentWebhookEvent.findUnique({
      where: { provider_eventId: { provider: RAZORPAY, eventId } },
    });

    if (existing?.status === "PROCESSED") {
      return { received: true, duplicate: true };
    }

    if (existing?.status === "IGNORED") {
      return { received: true, ignored: true };
    }

    let event;

    try {
      event =
        existing ??
        (await this.prisma.paymentWebhookEvent.create({
          data: {
            provider: RAZORPAY,
            eventId,
            eventType,
            providerOrderId: orderId,
            providerPaymentId: paymentId,
            payload: toSafeWebhookPayload(
              eventType,
              paymentEntity,
              refundEntity,
            ),
            attempts: 1,
          },
        }));
    } catch (error) {
      if (isUniqueConstraintError(error)) {
        return { received: true, duplicate: true };
      }

      throw error;
    }

    try {
      const status = await this.processWebhookEvent(
        eventType,
        paymentEntity,
        refundEntity,
      );

      await this.prisma.paymentWebhookEvent.update({
        where: { id: event.id },
        data: {
          status,
          processedAt: new Date(),
          attempts: { increment: 1 },
        },
      });

      return { received: true, ignored: status === "IGNORED" };
    } catch (error) {
      await this.prisma.paymentWebhookEvent.update({
        where: { id: event.id },
        data: {
          status: "FAILED",
          attempts: { increment: 1 },
          error:
            error instanceof Error
              ? error.message.slice(0, 500)
              : "Webhook processing failed.",
        },
      });

      throw error;
    }
  }

  /** Bounded reconciliation for stale pending payments and missed webhooks. */
  async reconcileStalePayments(): Promise<number> {
    if (!this.isEnabled()) {
      return 0;
    }

    const now = new Date();
    const cutoff = new Date(now.getTime() - STALE_PAYMENT_MS);
    const stale = await this.prisma.payment.findMany({
      where: {
        provider: RAZORPAY,
        status: { in: ["CREATED", "PENDING"] },
        createdAt: { lte: cutoff },
        OR: [{ nextRetryAt: null }, { nextRetryAt: { lte: now } }],
      },
      select: { id: true },
      orderBy: { createdAt: "asc" },
      take: 20,
    });

    let recovered = 0;

    for (const item of stale) {
      const result = await this.reconcilePayment(item.id);

      if (result !== "unchanged") {
        recovered += 1;
      }
    }

    if (recovered > 0) {
      await this.notifications.dispatchSafely();
    }

    return recovered;
  }

  /** Creates an idempotent Razorpay refund and records the ledger row. */
  async createRefund(
    actor: PublicUser,
    paymentId: string,
    input: RazorpayRefundInput,
    rawIdempotencyKey?: string,
  ) {
    this.assertEnabled();
    const idempotencyKey = readIdempotencyKey(rawIdempotencyKey);

    const payment = await this.prisma.payment.findUnique({
      where: { id: paymentId },
      include: { refunds: true },
    });

    if (!payment) {
      throw this.paymentNotFound();
    }

    if (idempotencyKey) {
      const existing = await this.prisma.refund.findFirst({
        where: { paymentId, idempotencyKey },
      });

      if (existing) {
        return { refund: toRefundResponse(existing) };
      }
    }

    if (
      payment.provider !== RAZORPAY ||
      payment.status !== "SUCCEEDED" ||
      !payment.providerPaymentId ||
      !payment.amount
    ) {
      throw new AppException(
        "REFUND_NOT_ELIGIBLE",
        "Only captured Razorpay payments can be refunded.",
        HttpStatus.CONFLICT,
      );
    }

    const recorded = payment.refunds
      .filter((refund) => refund.status !== "FAILED")
      .reduce((total, refund) => total + refund.amount, 0);

    if (input.amount > payment.amount - recorded) {
      throw new AppException(
        "REFUND_AMOUNT_INVALID",
        "The refund amount exceeds the remaining refundable amount.",
        HttpStatus.BAD_REQUEST,
      );
    }

    let refund;
    try {
      refund = await this.prisma.refund.create({
        data: {
          bookingId: payment.bookingId,
          paymentId: payment.id,
          amount: input.amount,
          currency: payment.currency ?? "INR",
          reason: input.reason,
          status: "PENDING",
          idempotencyKey,
          recordedById: actor.id,
        },
      });
    } catch (error) {
      if (isUniqueConstraintError(error) && idempotencyKey) {
        const existing = await this.prisma.refund.findFirstOrThrow({
          where: { paymentId, idempotencyKey },
        });
        return { refund: toRefundResponse(existing) };
      }

      throw error;
    }

    let providerRefund: RazorpayRefundEntity;

    try {
      providerRefund = await this.client.createRefund(
        payment.providerPaymentId,
        input.amount * 100,
        { paymentId: payment.id, reason: input.reason.slice(0, 200) },
      );
    } catch (error) {
      await this.prisma.refund.update({
        where: { id: refund.id },
        data: { status: "FAILED" },
      });
      this.classifyProviderError(error, payment.id);
      throw this.providerUnavailable();
    }

    if (
      providerRefund.amount !== input.amount * 100 ||
      providerRefund.currency !== payment.currency
    ) {
      await this.prisma.refund.update({
        where: { id: refund.id },
        data: { status: "FAILED" },
      });
      throw new AppException(
        "REFUND_AMOUNT_MISMATCH",
        "The provider refund does not match the requested amount. Contact support.",
        HttpStatus.CONFLICT,
      );
    }

    const refundStatus = mapRefundStatus(providerRefund.status);
    const saved = await this.prisma.$transaction(async (tx) => {
      const updated = await tx.refund.update({
        where: { id: refund.id },
        data: {
          providerRefundId: providerRefund.id,
          status: refundStatus ?? "PENDING",
          processedAt:
            refundStatus === "PROCESSED" ? new Date() : refund.processedAt,
        },
      });

      await this.syncPaymentRefundState(tx, payment.id);
      return updated;
    });

    return { refund: toRefundResponse(saved) };
  }

  private async createProviderOrder(payment: PaymentRecord) {
    if (!payment.amount || payment.currency !== "INR") {
      throw new AppException(
        "PAYMENT_PRICE_NOT_CONFIGURED",
        "This booking does not have a valid price.",
        HttpStatus.CONFLICT,
      );
    }

    const amount = payment.amount * 100;

    try {
      const order = await withTimeout(
        this.client.createOrder({
          amount,
          currency: payment.currency,
          receipt: payment.id,
          notes: {
            bookingId: payment.bookingId,
            paymentId: payment.id,
          },
        }),
      );

      if (
        order.amount !== amount ||
        order.currency !== payment.currency ||
        order.status !== "created"
      ) {
        await this.markNeedsReview(
          payment.id,
          "Provider order does not match the server-created amount.",
        );
        throw this.providerUnavailable();
      }

      const updated = await this.prisma.payment.update({
        where: { id: payment.id },
        data: {
          providerOrderId: order.id,
          providerPaymentReference: order.id,
          providerStatus: order.status,
          status: "PENDING",
          nextRetryAt: new Date(Date.now() + STALE_PAYMENT_MS),
        },
        include: paymentInclude,
      });

      return this.checkoutResponse(updated);
    } catch (error) {
      if (error instanceof AppException) {
        throw error;
      }

      const category = this.classifyProviderError(error, payment.id);
      const uncertain = category === PROVIDER_UNKNOWN;

      await this.prisma.payment.update({
        where: { id: payment.id },
        data: {
          status: uncertain ? "PENDING" : "FAILED",
          needsReview: uncertain,
          lastErrorCategory: category,
          nextRetryAt: uncertain
            ? new Date(Date.now() + STALE_PAYMENT_MS)
            : null,
          reviewReason: uncertain
            ? "Order creation outcome unknown. Reconcile before creating another order."
            : null,
          failureReason: uncertain
            ? null
            : "Razorpay rejected the order creation request.",
        },
      });

      throw this.providerUnavailable();
    }
  }

  private async reconcilePayment(
    paymentId: string,
  ): Promise<"recovered" | "changed" | "unchanged"> {
    const payment = await this.prisma.payment.findUnique({
      where: { id: paymentId },
      include: paymentInclude,
    });

    if (!payment || !["CREATED", "PENDING"].includes(payment.status)) {
      return "unchanged";
    }

    try {
      let providerPayments: RazorpayPaymentEntity[] = [];

      if (payment.providerPaymentId) {
        providerPayments = [
          await this.client.fetchPayment(payment.providerPaymentId),
        ];
      } else if (payment.providerOrderId) {
        providerPayments = (
          await this.client.fetchOrderPayments(payment.providerOrderId)
        ).filter((item) => item.order_id === payment.providerOrderId);
      } else {
        if (Date.now() - payment.createdAt.getTime() > 10 * 60_000) {
          await this.markNeedsReview(
            payment.id,
            "Razorpay order creation never completed. Manual reconciliation required.",
          );
          return "changed";
        }

        return "unchanged";
      }

      const captured = providerPayments.find(
        (item) => item.captured && item.status === "captured",
      );

      if (captured) {
        const result = await this.confirmCapturedPayment(payment.id, captured);

        if (result.kind === "paid_not_confirmed") {
          await this.prisma.payment.update({
            where: { id: payment.id },
            data: { needsReview: true },
          });
        }

        return "recovered";
      }

      const failed = providerPayments.find((item) => item.status === "failed");

      if (failed) {
        await this.markFailed(payment.id, failed);
        return "changed";
      }

      await this.prisma.payment.update({
        where: { id: payment.id },
        data: {
          nextRetryAt: new Date(Date.now() + STALE_PAYMENT_MS),
          attemptCount: { increment: 1 },
        },
      });

      return "unchanged";
    } catch (error) {
      this.logger.warn(
        `Razorpay reconciliation failed for payment ${payment.id}.`,
      );
      await this.scheduleRetry(payment.id, payment.attemptCount, error);
      return "unchanged";
    }
  }

  private async confirmCapturedPayment(
    paymentId: string,
    providerPayment: RazorpayPaymentEntity,
  ): Promise<
    | { kind: "ok" | "already_confirmed" | "paid_not_confirmed" }
    | { kind: "payment_not_found" | "duplicate" | "amount_mismatch" }
  > {
    const initial = await this.prisma.payment.findUnique({
      where: { id: paymentId },
      select: { bookingId: true },
    });

    if (!initial) {
      return { kind: "payment_not_found" };
    }

    const outcome = await this.prisma.$transaction(async (tx) => {
      await lockBooking(tx, initial.bookingId);

      const payment = await tx.payment.findUnique({
        where: { id: paymentId },
        include: paymentInclude,
      });

      if (!payment) {
        return { kind: "payment_not_found" } as const;
      }

      if (payment.status === "SUCCEEDED") {
        return { kind: "already_confirmed" } as const;
      }

      if (
        payment.providerPaymentId &&
        payment.providerPaymentId !== providerPayment.id
      ) {
        return { kind: "duplicate" } as const;
      }

      const elsewhere = await tx.payment.findFirst({
        where: {
          providerPaymentId: providerPayment.id,
          id: { not: payment.id },
        },
        select: { id: true },
      });

      if (elsewhere) {
        return { kind: "duplicate" } as const;
      }

      const otherSuccess = await tx.payment.findFirst({
        where: {
          bookingId: payment.bookingId,
          status: "SUCCEEDED",
          id: { not: payment.id },
        },
        select: { id: true },
      });

      if (otherSuccess) {
        await tx.payment.update({
          where: { id: payment.id },
          data: {
            status: "SUCCEEDED",
            providerPaymentId: providerPayment.id,
            providerStatus: providerPayment.status,
            providerMethod: providerPayment.method ?? null,
            capturedAt: new Date(providerPayment.created_at * 1000),
            paidAt: new Date(providerPayment.created_at * 1000),
            needsReview: true,
            reviewReason: "Duplicate captured payment for the same booking.",
            lastErrorCategory: "DUPLICATE_PAYMENT",
          },
        });
        return { kind: "duplicate" } as const;
      }

      const booking = payment.booking;
      const amountMinor = (booking.priceAmount ?? 0) * 100;

      if (
        providerPayment.amount !== amountMinor ||
        providerPayment.currency !== booking.currency
      ) {
        await tx.payment.update({
          where: { id: payment.id },
          data: {
            status: "SUCCEEDED",
            providerPaymentId: providerPayment.id,
            providerStatus: providerPayment.status,
            providerMethod: providerPayment.method ?? null,
            capturedAt: new Date(providerPayment.created_at * 1000),
            paidAt: new Date(providerPayment.created_at * 1000),
            needsReview: true,
            reviewReason:
              "Captured amount or currency does not match the booking.",
            lastErrorCategory: "AMOUNT_MISMATCH",
          },
        });
        return { kind: "amount_mismatch" } as const;
      }

      const capturedAt = new Date(providerPayment.created_at * 1000);
      const deadlinePassed =
        !booking.paymentDeadline || capturedAt > booking.paymentDeadline;
      const payablyStatus =
        booking.status === "APPROVED_PENDING_PAYMENT" &&
        booking.reservation?.status === "HELD";

      if (deadlinePassed || !payablyStatus) {
        await tx.payment.update({
          where: { id: payment.id },
          data: {
            status: "SUCCEEDED",
            providerPaymentId: providerPayment.id,
            providerStatus: providerPayment.status,
            providerMethod: providerPayment.method ?? null,
            capturedAt,
            paidAt: capturedAt,
            needsReview: true,
            reviewReason: deadlinePassed
              ? "Payment captured after the payment deadline. Refund or manual review required."
              : "Payment captured after the booking stopped being payable. Refund or manual review required.",
            lastErrorCategory: "LATE_OR_INELIGIBLE_PAYMENT",
          },
        });

        if (
          booking.status === "APPROVED_PENDING_PAYMENT" &&
          (!booking.paymentDeadline || booking.paymentDeadline <= new Date())
        ) {
          await expireBookingWithinTransaction(
            tx,
            booking,
            "The payment deadline passed.",
          );
        }

        return { kind: "paid_not_confirmed" } as const;
      }

      const claimed = await tx.payment.updateMany({
        where: {
          id: payment.id,
          status: { notIn: ["SUCCEEDED", "REFUNDED"] },
        },
        data: {
          status: "SUCCEEDED",
          providerPaymentId: providerPayment.id,
          providerStatus: providerPayment.status,
          providerMethod: providerPayment.method ?? null,
          capturedAt,
          paidAt: capturedAt,
          failureReason: null,
          needsReview: false,
          reviewReason: null,
          lastErrorCategory: null,
          nextRetryAt: null,
        },
      });

      if (claimed.count === 0) {
        return { kind: "already_confirmed" } as const;
      }

      const confirmed = await tx.booking.updateMany({
        where: {
          id: booking.id,
          status: "APPROVED_PENDING_PAYMENT",
        },
        data: { status: "CONFIRMED", confirmedAt: capturedAt },
      });

      if (confirmed.count === 0) {
        await tx.payment.update({
          where: { id: payment.id },
          data: {
            needsReview: true,
            reviewReason:
              "Payment captured but the booking could not be confirmed.",
            lastErrorCategory: "BOOKING_CONFIRM_CONFLICT",
          },
        });
        return { kind: "paid_not_confirmed" } as const;
      }

      await tx.slotReservation.updateMany({
        where: { bookingId: booking.id, status: "HELD" },
        data: { status: "CONSUMED" },
      });

      await tx.bookingStatusHistory.create({
        data: {
          bookingId: booking.id,
          fromStatus: "APPROVED_PENDING_PAYMENT",
          toStatus: "CONFIRMED",
          reason: "Razorpay payment captured; booking confirmed.",
        },
      });

      await enqueueNotificationEvent(tx, {
        key: `booking-confirmed:${booking.id}`,
        type: "BOOKING_CONFIRMED",
        bookingId: booking.id,
      });

      return { kind: "ok" } as const;
    });

    if (outcome.kind === "ok") {
      setImmediate(() => void this.notifications.dispatchSafely());
    }

    return outcome;
  }

  private async processWebhookEvent(
    eventType: string,
    paymentEntity: WebhookPaymentEntity | undefined,
    refundEntity: WebhookRefundEntity | undefined,
  ): Promise<"PROCESSED" | "IGNORED"> {
    if (eventType.startsWith("refund.")) {
      return this.handleRefundWebhook(eventType, refundEntity);
    }

    if (!paymentEntity) {
      return "IGNORED";
    }

    const payment = await this.prisma.payment.findFirst({
      where: {
        provider: RAZORPAY,
        OR: [
          { providerPaymentId: paymentEntity.id },
          { providerOrderId: paymentEntity.order_id },
        ],
      },
      select: { id: true, status: true, providerPaymentId: true },
    });

    if (!payment) {
      return "IGNORED";
    }

    if (
      payment.providerPaymentId &&
      payment.providerPaymentId !== paymentEntity.id
    ) {
      await this.markNeedsReview(
        payment.id,
        "A webhook referenced a different payment for this order.",
      );
      return "PROCESSED";
    }

    const mapped = mapWebhookPayment(paymentEntity);

    if (
      (eventType === "payment.captured" || eventType === "order.paid") &&
      mapped.captured &&
      mapped.status === "captured"
    ) {
      await this.confirmCapturedPayment(payment.id, mapped);
      return "PROCESSED";
    }

    if (eventType === "payment.failed") {
      if (payment.status !== "SUCCEEDED" && payment.status !== "REFUNDED") {
        await this.markFailed(payment.id, mapped);
      }
      return "PROCESSED";
    }

    if (eventType === "payment.authorized") {
      if (payment.status !== "SUCCEEDED") {
        await this.prisma.payment.update({
          where: { id: payment.id },
          data: {
            providerStatus: "authorized",
            providerPaymentId: paymentEntity.id,
            providerMethod: paymentEntity.method ?? null,
          },
        });
      }
      return "PROCESSED";
    }

    return "IGNORED";
  }

  private async handleRefundWebhook(
    eventType: string,
    refundEntity: WebhookRefundEntity | undefined,
  ): Promise<"PROCESSED" | "IGNORED"> {
    if (!refundEntity) {
      return "IGNORED";
    }

    const status = mapRefundStatus(refundEntity.status);

    if (!status) {
      return "IGNORED";
    }

    const refund = await this.prisma.refund.findFirst({
      where: {
        OR: [
          { providerRefundId: refundEntity.id },
          ...(eventType === "refund.created"
            ? [
                {
                  payment: { providerPaymentId: refundEntity.payment_id },
                  providerRefundId: null,
                  amount: Math.round(Number(refundEntity.amount ?? 0) / 100),
                },
              ]
            : []),
        ],
      },
      select: { id: true, paymentId: true },
    });

    if (!refund) {
      return "IGNORED";
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.refund.update({
        where: { id: refund.id },
        data: {
          providerRefundId: refundEntity.id,
          status,
          processedAt: status === "PROCESSED" ? new Date() : undefined,
        },
      });

      if (refund.paymentId) {
        await this.syncPaymentRefundState(tx, refund.paymentId);
      }
    });

    return "PROCESSED";
  }

  private async syncPaymentRefundState(
    tx: Prisma.TransactionClient,
    paymentId: string,
  ) {
    const payment = await tx.payment.findUnique({
      where: { id: paymentId },
      select: { id: true, amount: true, bookingId: true },
    });

    if (!payment?.amount) {
      return;
    }

    const refunds = await tx.refund.findMany({
      where: { paymentId, status: { in: ["PENDING", "PROCESSED"] } },
      select: { amount: true },
    });
    const refunded = refunds.reduce((total, item) => total + item.amount, 0);
    const fullyRefunded = refunded >= payment.amount;

    await tx.payment.update({
      where: { id: payment.id },
      data: { status: fullyRefunded ? "REFUNDED" : "REFUND_PENDING" },
    });

    if (fullyRefunded) {
      await tx.payout.updateMany({
        where: {
          bookingId: payment.bookingId,
          status: { in: ["PENDING", "ELIGIBLE", "PROCESSING"] },
        },
        data: { status: "REVERSED" },
      });
    }
  }

  private async markFailed(paymentId: string, provider: RazorpayPaymentEntity) {
    await this.prisma.payment.updateMany({
      where: { id: paymentId, status: { in: ["CREATED", "PENDING"] } },
      data: {
        status: "FAILED",
        providerPaymentId: provider.id,
        providerStatus: provider.status,
        providerMethod: provider.method ?? null,
        failureReason:
          provider.error_description?.slice(0, 500) ??
          "Razorpay reported that the payment failed.",
        lastErrorCategory: "PAYMENT_FAILED",
        nextRetryAt: null,
      },
    });
  }

  private async markNeedsReview(paymentId: string, reason: string) {
    await this.prisma.payment.update({
      where: { id: paymentId },
      data: {
        needsReview: true,
        lastErrorCategory: "MANUAL_REVIEW",
        reviewReason: reason,
      },
    });
  }

  private async scheduleRetry(
    paymentId: string,
    attemptCount: number,
    error: unknown,
  ) {
    const delay =
      RETRY_DELAYS_SECONDS[
        Math.min(attemptCount, RETRY_DELAYS_SECONDS.length - 1)
      ];

    await this.prisma.payment.update({
      where: { id: paymentId },
      data: {
        attemptCount: { increment: 1 },
        lastErrorCategory: categoryForError(error),
        nextRetryAt: new Date(Date.now() + delay * 1000),
      },
    });
  }

  private classifyProviderError(error: unknown, paymentId: string): string {
    const category = categoryForError(error);
    const uncertain =
      category === PROVIDER_UNKNOWN ||
      category === "NETWORK" ||
      category === "TIMEOUT" ||
      category === "RATE_LIMITED";

    if (uncertain) {
      this.logger.warn(
        `Uncertain Razorpay outcome for payment ${paymentId}; reconciliation required.`,
      );
    }

    return category;
  }

  private async statusResponse(payment: PaymentRecord) {
    const booking = await this.prisma.booking.findUniqueOrThrow({
      where: { id: payment.bookingId },
      select: {
        id: true,
        status: true,
        paymentDeadline: true,
        priceAmount: true,
        currency: true,
        confirmedAt: true,
      },
    });

    return {
      booking: {
        ...booking,
        paymentDeadline: booking.paymentDeadline?.toISOString() ?? null,
        confirmedAt: booking.confirmedAt?.toISOString() ?? null,
      },
      payment: toPaymentResponse(payment),
      checkout:
        payment.providerOrderId && payment.status === "PENDING"
          ? this.checkout(payment)
          : null,
    };
  }

  private checkoutResponse(payment: PaymentRecord) {
    return {
      payment: toPaymentResponse(payment),
      checkout: this.checkout(payment),
    };
  }

  private checkout(payment: PaymentRecord) {
    return {
      provider: RAZORPAY,
      keyId: this.config.get<string>("RAZORPAY_KEY_ID") ?? "",
      orderId: payment.providerOrderId,
      amount: (payment.amount ?? 0) * 100,
      currency: payment.currency ?? "INR",
      name: "Mockoraa",
      description: `Mock interview booking ${payment.bookingId}`,
    };
  }

  private validateProviderPayment(
    payment: PaymentRecord,
    provider: RazorpayPaymentEntity,
  ) {
    if (
      provider.order_id !== payment.providerOrderId ||
      provider.amount !== (payment.amount ?? 0) * 100 ||
      provider.currency !== payment.currency
    ) {
      throw new AppException(
        "PAYMENT_AMOUNT_MISMATCH",
        "The captured payment does not match this booking.",
        HttpStatus.CONFLICT,
      );
    }

    return provider;
  }

  private throwOrderOutcome(
    outcome: Exclude<OrderOutcome, { kind: "create" | "reuse" }>,
  ) {
    switch (outcome.kind) {
      case "booking_not_found":
        throw new AppException(
          "BOOKING_NOT_FOUND",
          "The booking does not exist.",
          HttpStatus.NOT_FOUND,
        );
      case "not_payable":
        throw new AppException(
          "BOOKING_NOT_PAYABLE",
          outcome.message,
          HttpStatus.CONFLICT,
        );
      case "expired":
        throw new AppException(
          "BOOKING_EXPIRED",
          "Booking expired. The time limit to complete this step has passed. Please book another session.",
          HttpStatus.CONFLICT,
        );
      case "reservation_unavailable":
        throw new AppException(
          "SLOT_RESERVATION_UNAVAILABLE",
          "The slot reservation is no longer active. Payment cannot be started.",
          HttpStatus.CONFLICT,
        );
      case "price_not_configured":
        throw new AppException(
          "PAYMENT_PRICE_NOT_CONFIGURED",
          "This booking does not have a valid price. Contact support.",
          HttpStatus.CONFLICT,
        );
      case "unsupported_currency":
        throw new AppException(
          "PAYMENT_UNSUPPORTED_CURRENCY",
          "This booking's currency is not supported for online payment.",
          HttpStatus.CONFLICT,
        );
      case "initializing":
        throw new AppException(
          "PAYMENT_INITIALIZING",
          "A payment is already being prepared for this booking. Try again in a moment.",
          HttpStatus.CONFLICT,
        );
      case "status_unknown":
        throw new AppException(
          "PAYMENT_STATUS_UNKNOWN",
          "A previous payment attempt has an uncertain status. Check the payment status before retrying.",
          HttpStatus.CONFLICT,
        );
    }
  }

  private assertEnabled() {
    if (!this.isEnabled()) {
      throw new AppException(
        "PAYMENT_PROVIDER_UNAVAILABLE",
        "Online payments are not available in this environment.",
        HttpStatus.NOT_FOUND,
      );
    }
  }

  private requireKeySecret(): string {
    const secret = this.config.get<string>("RAZORPAY_KEY_SECRET");

    if (!secret) {
      throw this.providerUnavailable();
    }

    return secret;
  }

  private requireWebhookSecret(): string {
    const secret = this.config.get<string>("RAZORPAY_WEBHOOK_SECRET");

    if (!secret) {
      throw this.providerUnavailable();
    }

    return secret;
  }

  private providerUnavailable() {
    return new AppException(
      "PAYMENT_PROVIDER_ERROR",
      "The payment provider is temporarily unavailable. Try again shortly.",
      HttpStatus.BAD_GATEWAY,
    );
  }

  private paymentNotFound() {
    return new AppException(
      "PAYMENT_NOT_FOUND",
      "The payment does not exist.",
      HttpStatus.NOT_FOUND,
    );
  }
}

function mapWebhookPayment(
  entity: WebhookPaymentEntity,
): RazorpayPaymentEntity {
  return {
    id: entity.id,
    order_id: entity.order_id,
    amount: Number(entity.amount),
    currency: entity.currency,
    status: entity.status,
    captured: Boolean(entity.captured) || entity.status === "captured",
    method: entity.method ?? null,
    created_at: Number(entity.created_at),
    error_description: entity.error_description ?? null,
  };
}

function mapRefundStatus(
  status: string | null | undefined,
): RefundStatus | null {
  switch (status) {
    case "processed":
      return "PROCESSED";
    case "pending":
    case "created":
      return "PENDING";
    case "failed":
      return "FAILED";
    case "reversed":
      return "REVERSED";
    default:
      return null;
  }
}

function toPaymentResponse(payment: PaymentRecord) {
  return {
    id: payment.id,
    bookingId: payment.bookingId,
    provider: payment.provider,
    status: payment.status,
    amount: payment.amount,
    currency: payment.currency,
    providerReference:
      payment.providerOrderId ?? payment.providerPaymentReference,
    providerOrderId: payment.providerOrderId,
    providerPaymentId: payment.providerPaymentId,
    providerStatus: payment.providerStatus,
    providerMethod: payment.providerMethod,
    paidAt: payment.paidAt?.toISOString() ?? null,
    capturedAt: payment.capturedAt?.toISOString() ?? null,
    failureReason: payment.failureReason,
    needsReview: payment.needsReview,
    reviewReason: payment.reviewReason,
    createdAt: payment.createdAt.toISOString(),
    updatedAt: payment.updatedAt.toISOString(),
  };
}

function toRefundResponse(refund: {
  id: string;
  bookingId: string;
  paymentId: string | null;
  amount: number;
  currency: string;
  reason: string;
  status: RefundStatus;
  providerRefundId: string | null;
  processedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    id: refund.id,
    bookingId: refund.bookingId,
    paymentId: refund.paymentId,
    amount: refund.amount,
    currency: refund.currency,
    reason: refund.reason,
    status: refund.status,
    providerRefundId: refund.providerRefundId,
    processedAt: refund.processedAt?.toISOString() ?? null,
    createdAt: refund.createdAt.toISOString(),
    updatedAt: refund.updatedAt.toISOString(),
  };
}

function toSafeWebhookPayload(
  eventType: string,
  payment?: WebhookPaymentEntity,
  refund?: WebhookRefundEntity,
): Prisma.InputJsonObject {
  return {
    eventType,
    ...(payment
      ? {
          payment: {
            id: payment.id,
            orderId: payment.order_id,
            amount: Number(payment.amount),
            currency: payment.currency,
            status: payment.status,
            method: payment.method ?? null,
          },
        }
      : {}),
    ...(refund
      ? {
          refund: {
            id: refund.id,
            paymentId: refund.payment_id,
            amount: Number(refund.amount ?? 0),
            currency: refund.currency,
            status: refund.status ?? null,
          },
        }
      : {}),
  };
}

function categoryForError(error: unknown): string {
  const value = error as {
    code?: string | number;
    statusCode?: number;
    message?: string;
    error?: { code?: string; description?: string };
  };
  const code = String(value?.code ?? value?.error?.code ?? "");
  const message = `${value?.message ?? ""} ${value?.error?.description ?? ""}`;

  if (code === "ETIMEDOUT" || /timeout/i.test(message)) {
    return "TIMEOUT";
  }

  if (
    code === "ECONNRESET" ||
    code === "ENOTFOUND" ||
    code === "ECONNREFUSED"
  ) {
    return "NETWORK";
  }

  if (code === "429" || value?.statusCode === 429) {
    return "RATE_LIMITED";
  }

  if (code === "401" || code === "AUTHENTICATION_ERROR") {
    return "AUTHENTICATION";
  }

  if (code.startsWith("4")) {
    return "PROVIDER_REJECTED";
  }

  if (code.startsWith("5")) {
    return "PROVIDER_ERROR";
  }

  return PROVIDER_UNKNOWN;
}

function isUniqueConstraintError(error: unknown): boolean {
  return (
    error instanceof Error &&
    "code" in error &&
    (error as { code?: string }).code === "P2002"
  );
}

function withTimeout<T>(promise: Promise<T>): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) => {
      const timer = setTimeout(() => {
        reject(new Error("Payment provider request timed out."));
      }, REQUEST_TIMEOUT_MS);
      timer.unref?.();
    }),
  ]);
}
