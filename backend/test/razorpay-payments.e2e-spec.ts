import "./razorpay-env";

import { createHmac } from "node:crypto";

import type { INestApplication } from "@nestjs/common";
import { ExpressAdapter } from "@nestjs/platform-express";
import { Test } from "@nestjs/testing";
import request from "supertest";

import { AppModule } from "../src/app.module";
import { configureApp } from "../src/app.setup";
import {
  addDays,
  formatIsoDate,
  isoWeekday,
} from "../src/availability/timezone";
import type {
  CreateRazorpayOrderInput,
  RazorpayClient,
  RazorpayOrderEntity,
  RazorpayPaymentEntity,
  RazorpayRefundEntity,
} from "../src/payments/providers/razorpay.client";
import { RAZORPAY_CLIENT } from "../src/payments/providers/razorpay.client";
import { PrismaService } from "../src/prisma/prisma.service";
import { DEFAULT_PASSWORD, getCookieHeader, resetDatabase } from "./test-utils";

const KEY_ID = "rzp_test_key";
const KEY_SECRET = "rzp_test_secret";
const WEBHOOK_SECRET = "rzp_test_webhook_secret";
const PRICE_RUPEES = 1249;
const PRICE_MINOR = 124_900;

class FakeRazorpayClient implements RazorpayClient {
  orders: RazorpayOrderEntity[] = [];
  payments = new Map<string, RazorpayPaymentEntity>();
  refunds = new Map<string, RazorpayRefundEntity>();

  reset() {
    this.orders = [];
    this.payments.clear();
    this.refunds.clear();
  }

  async createOrder(
    input: CreateRazorpayOrderInput,
  ): Promise<RazorpayOrderEntity> {
    const order = {
      id: `order_test_${this.orders.length + 1}`,
      amount: input.amount,
      currency: input.currency,
      status: "created",
      receipt: input.receipt,
    };

    this.orders.push(order);
    return order;
  }

  async fetchPayment(paymentId: string): Promise<RazorpayPaymentEntity> {
    const payment = this.payments.get(paymentId);

    if (!payment) {
      throw new Error("Payment not found.");
    }

    return payment;
  }

  async capturePayment(paymentId: string): Promise<RazorpayPaymentEntity> {
    const payment = await this.fetchPayment(paymentId);
    const captured = {
      ...payment,
      status: "captured" as const,
      captured: true,
    };

    this.payments.set(paymentId, captured);
    return captured;
  }

  async fetchOrderPayments(orderId: string): Promise<RazorpayPaymentEntity[]> {
    return Array.from(this.payments.values()).filter(
      (payment) => payment.order_id === orderId,
    );
  }

  async createRefund(
    paymentId: string,
    amount: number,
  ): Promise<RazorpayRefundEntity> {
    const refund = {
      id: `rfnd_test_${this.refunds.size + 1}`,
      payment_id: paymentId,
      amount,
      currency: "INR",
      status: "processed",
      created_at: Math.floor(Date.now() / 1000),
    };

    this.refunds.set(refund.id, refund);
    return refund;
  }

  async fetchRefund(refundId: string): Promise<RazorpayRefundEntity> {
    const refund = this.refunds.get(refundId);

    if (!refund) {
      throw new Error("Refund not found.");
    }

    return refund;
  }

  succeed(
    orderId: string,
    options: { capturedAt?: number; paymentId?: string } = {},
  ) {
    const payment: RazorpayPaymentEntity = {
      id: options.paymentId ?? `pay_test_${this.payments.size + 1}`,
      order_id: orderId,
      amount: PRICE_MINOR,
      currency: "INR",
      status: "captured",
      captured: true,
      method: "upi",
      created_at: options.capturedAt ?? Math.floor(Date.now() / 1000),
      error_description: null,
    };

    this.payments.set(payment.id, payment);
    return payment;
  }

  fail(orderId: string) {
    const payment: RazorpayPaymentEntity = {
      id: `pay_failed_${this.payments.size + 1}`,
      order_id: orderId,
      amount: PRICE_MINOR,
      currency: "INR",
      status: "failed",
      captured: false,
      method: "card",
      created_at: Math.floor(Date.now() / 1000),
      error_description: "Card declined by issuer.",
    };

    this.payments.set(payment.id, payment);
    return payment;
  }
}

function checkoutSignature(orderId: string, paymentId: string) {
  return createHmac("sha256", KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
}

function webhookSignature(rawBody: string) {
  return createHmac("sha256", WEBHOOK_SECRET).update(rawBody).digest("hex");
}

function webhookEvent(event: string, payment: RazorpayPaymentEntity) {
  return {
    event,
    payload: {
      payment: { entity: payment },
    },
  };
}

describe("Razorpay payments (e2e)", () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let razorpay: FakeRazorpayClient;

  beforeAll(async () => {
    razorpay = new FakeRazorpayClient();

    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(RAZORPAY_CLIENT)
      .useValue(razorpay)
      .compile();

    app = moduleRef.createNestApplication(new ExpressAdapter(), {
      rawBody: true,
    });
    configureApp(app);
    await app.init();

    prisma = app.get(PrismaService);
  });

  afterAll(async () => {
    await app.close();
    delete process.env.PAYMENT_PROVIDER;
    delete process.env.RAZORPAY_KEY_ID;
    delete process.env.RAZORPAY_KEY_SECRET;
    delete process.env.RAZORPAY_WEBHOOK_SECRET;
  });

  beforeEach(async () => {
    await resetDatabase(prisma);
    razorpay.reset();
  });

  async function register(email: string, name = "Razorpay Tester") {
    const response = await request(app.getHttpServer())
      .post("/api/v1/auth/register")
      .send({ email, password: DEFAULT_PASSWORD, name });

    return {
      userId: response.body.user.id as string,
      cookie: getCookieHeader(response.headers["set-cookie"]),
    };
  }

  async function createExpert(email: string) {
    const account = await register(email, "Razorpay Expert");

    await prisma.userRole.create({
      data: { userId: account.userId, role: "EXPERT", status: "ACTIVE" },
    });

    const profile = await prisma.expertProfile.create({
      data: {
        userId: account.userId,
        professionalHeadline: "Interview coach",
        currentDesignation: "Staff Engineer",
        currentCompany: "Acme",
        countryCode: "IN",
        timezone: "UTC",
        introduction: "Experienced interviewer and coach.",
        yearsExperience: 8,
        verificationStatus: "APPROVED",
        publicationStatus: "PUBLISHED",
      },
    });

    return { ...account, profile };
  }

  async function createApprovedBooking() {
    await prisma.pricingRule.create({
      data: {
        durationMinutes: 30,
        candidatePriceAmount: PRICE_RUPEES,
        expertPayoutAmount: 749,
        platformAmount: 500,
        currency: "INR",
        effectiveFrom: new Date(Date.now() - 60_000),
        isActive: true,
      },
    });

    const expert = await createExpert("expert@example.com");
    const candidate = await register("candidate@example.com", "Candidate");
    const date = addDays(formatIsoDate(new Date()), 2);
    const startsAt = `${date}T09:00:00.000Z`;

    const availability = await request(app.getHttpServer())
      .put("/api/v1/expert/availability/rules")
      .set("Cookie", expert.cookie)
      .send({
        rules: [
          {
            weekday: isoWeekday(date),
            startLocalTime: "09:00",
            endLocalTime: "11:00",
            timezone: "UTC",
            slotDurationMinutes: 30,
            effectiveFrom: date,
            effectiveUntil: null,
            isActive: true,
          },
        ],
      });
    expect(availability.status).toBe(200);

    const created = await request(app.getHttpServer())
      .post("/api/v1/bookings")
      .set("Cookie", candidate.cookie)
      .send({ expertProfileId: expert.profile.id, startsAt });
    expect(created.status).toBe(201);

    const bookingId = created.body.booking.id as string;
    const approved = await request(app.getHttpServer())
      .post(`/api/v1/bookings/${bookingId}/approve`)
      .set("Cookie", expert.cookie);
    expect(approved.status).toBe(200);

    return { candidate, expert, bookingId };
  }

  function createOrder(
    cookie: string,
    bookingId: string,
    idempotencyKey?: string,
  ) {
    const call = request(app.getHttpServer())
      .post(`/api/v1/bookings/${bookingId}/razorpay-order`)
      .set("Cookie", cookie);

    if (idempotencyKey) {
      call.set("Idempotency-Key", idempotencyKey);
    }

    return call;
  }

  function sendWebhook(eventId: string, body: unknown, signature?: string) {
    const raw = JSON.stringify(body);

    return request(app.getHttpServer())
      .post("/api/v1/payments/razorpay/webhook")
      .set("Content-Type", "application/json")
      .set("x-razorpay-event-id", eventId)
      .set("x-razorpay-signature", signature ?? webhookSignature(raw))
      .send(raw);
  }

  it("creates a 1249 INR order and reuses the open attempt", async () => {
    const { candidate, bookingId, expert } = await createApprovedBooking();

    const created = await createOrder(candidate.cookie, bookingId);
    expect(created.status).toBe(201);
    expect(created.body.checkout).toMatchObject({
      provider: "RAZORPAY",
      keyId: KEY_ID,
      orderId: "order_test_1",
      amount: PRICE_MINOR,
      currency: "INR",
    });
    expect(created.body.payment).toMatchObject({
      provider: "RAZORPAY",
      status: "PENDING",
      amount: PRICE_RUPEES,
      currency: "INR",
      isSimulated: false,
    });

    const repeated = await createOrder(candidate.cookie, bookingId);
    expect(repeated.status).toBe(201);
    expect(repeated.body.payment.id).toBe(created.body.payment.id);
    expect(repeated.body.checkout.orderId).toBe("order_test_1");
    expect(razorpay.orders).toHaveLength(1);
    expect(await prisma.payment.count()).toBe(1);

    const foreign = await register("other@example.com", "Other");
    const hidden = await createOrder(foreign.cookie, bookingId);
    expect(hidden.status).toBe(404);
    expect(hidden.body.error.code).toBe("BOOKING_NOT_FOUND");

    const expertCall = await createOrder(expert.cookie, bookingId);
    expect(expertCall.status).toBe(404);
  });

  it("confirms exactly once and ignores duplicate or stale webhooks", async () => {
    const { candidate, bookingId } = await createApprovedBooking();
    const created = await createOrder(candidate.cookie, bookingId);
    const orderId = created.body.checkout.orderId as string;
    const payment = razorpay.succeed(orderId);

    const verified = await request(app.getHttpServer())
      .post("/api/v1/payments/razorpay/verify")
      .set("Cookie", candidate.cookie)
      .send({
        razorpay_order_id: orderId,
        razorpay_payment_id: payment.id,
        razorpay_signature: checkoutSignature(orderId, payment.id),
      });

    expect(verified.status).toBe(200);
    expect(verified.body.payment.status).toBe("SUCCEEDED");
    expect(verified.body.payment.capturedAt).not.toBeNull();
    expect(verified.body.booking.status).toBe("CONFIRMED");

    const stored = await prisma.booking.findUniqueOrThrow({
      where: { id: bookingId },
      include: { reservation: true, history: true },
    });
    expect(stored.status).toBe("CONFIRMED");
    expect(stored.reservation?.status).toBe("CONSUMED");
    expect(stored.history).toHaveLength(3);
    expect(
      await prisma.notificationEvent.count({
        where: { bookingId, type: "BOOKING_CONFIRMED" },
      }),
    ).toBe(1);

    const duplicateVerify = await request(app.getHttpServer())
      .post("/api/v1/payments/razorpay/verify")
      .set("Cookie", candidate.cookie)
      .send({
        razorpay_order_id: orderId,
        razorpay_payment_id: payment.id,
        razorpay_signature: checkoutSignature(orderId, payment.id),
      });
    expect(duplicateVerify.status).toBe(200);

    const body = webhookEvent("payment.captured", payment);
    const first = await sendWebhook("evt_captured_1", body);
    expect(first.status).toBe(200);
    const duplicate = await sendWebhook("evt_captured_1", body);
    expect(duplicate.status).toBe(200);
    expect(duplicate.body.duplicate).toBe(true);

    const failedAfterCapture = await sendWebhook(
      "evt_failed_after_capture",
      webhookEvent("payment.failed", {
        ...payment,
        status: "failed" as const,
      }),
    );
    expect(failedAfterCapture.status).toBe(200);

    const finalPayment = await prisma.payment.findFirstOrThrow({
      where: { bookingId },
    });
    expect(finalPayment.status).toBe("SUCCEEDED");
    expect(
      await prisma.bookingStatusHistory.count({
        where: { bookingId, toStatus: "CONFIRMED" },
      }),
    ).toBe(1);
  });

  it("confirms from a webhook before the browser callback", async () => {
    const { candidate, bookingId } = await createApprovedBooking();
    const created = await createOrder(candidate.cookie, bookingId);
    const orderId = created.body.checkout.orderId as string;
    const payment = razorpay.succeed(orderId);

    const webhook = await sendWebhook(
      "evt_captured_early",
      webhookEvent("payment.captured", payment),
    );
    expect(webhook.status).toBe(200);

    const confirmed = await prisma.booking.findUniqueOrThrow({
      where: { id: bookingId },
    });
    expect(confirmed.status).toBe("CONFIRMED");

    const verified = await request(app.getHttpServer())
      .post("/api/v1/payments/razorpay/verify")
      .set("Cookie", candidate.cookie)
      .send({
        razorpay_order_id: orderId,
        razorpay_payment_id: payment.id,
        razorpay_signature: checkoutSignature(orderId, payment.id),
      });
    expect(verified.status).toBe(200);
    expect(verified.body.booking.status).toBe("CONFIRMED");
  });

  it("rejects invalid signatures and foreign candidates", async () => {
    const { candidate, bookingId } = await createApprovedBooking();
    const created = await createOrder(candidate.cookie, bookingId);
    const orderId = created.body.checkout.orderId as string;
    const payment = razorpay.succeed(orderId);
    const stranger = await register("stranger@example.com", "Stranger");

    const invalid = await request(app.getHttpServer())
      .post("/api/v1/payments/razorpay/verify")
      .set("Cookie", candidate.cookie)
      .send({
        razorpay_order_id: orderId,
        razorpay_payment_id: payment.id,
        razorpay_signature: "a".repeat(64),
      });
    expect(invalid.status).toBe(400);
    expect(invalid.body.error.code).toBe("PAYMENT_SIGNATURE_INVALID");

    const foreign = await request(app.getHttpServer())
      .post("/api/v1/payments/razorpay/verify")
      .set("Cookie", stranger.cookie)
      .send({
        razorpay_order_id: orderId,
        razorpay_payment_id: payment.id,
        razorpay_signature: checkoutSignature(orderId, payment.id),
      });
    expect(foreign.status).toBe(404);

    const badWebhook = await sendWebhook(
      "evt_bad_signature",
      webhookEvent("payment.captured", payment),
      "b".repeat(64),
    );
    expect(badWebhook.status).toBe(400);
    expect(
      await prisma.paymentWebhookEvent.count({
        where: { eventId: "evt_bad_signature" },
      }),
    ).toBe(0);

    const anonymous = await request(app.getHttpServer())
      .post("/api/v1/payments/razorpay/verify")
      .send({
        razorpay_order_id: orderId,
        razorpay_payment_id: payment.id,
        razorpay_signature: checkoutSignature(orderId, payment.id),
      });
    expect(anonymous.status).toBe(401);
  });

  it("records a failed attempt and allows a fresh order", async () => {
    const { candidate, bookingId } = await createApprovedBooking();
    const created = await createOrder(candidate.cookie, bookingId);
    const orderId = created.body.checkout.orderId as string;
    const failedPayment = razorpay.fail(orderId);

    const verified = await request(app.getHttpServer())
      .post("/api/v1/payments/razorpay/verify")
      .set("Cookie", candidate.cookie)
      .send({
        razorpay_order_id: orderId,
        razorpay_payment_id: failedPayment.id,
        razorpay_signature: checkoutSignature(orderId, failedPayment.id),
      });
    expect(verified.status).toBe(409);
    expect(verified.body.error.code).toBe("PAYMENT_NOT_CAPTURED");

    const local = await prisma.payment.findFirstOrThrow({
      where: { bookingId },
    });
    expect(local.status).toBe("FAILED");
    expect(local.failureReason).toBe("Card declined by issuer.");

    const retry = await createOrder(candidate.cookie, bookingId);
    expect(retry.status).toBe(201);
    expect(retry.body.checkout.orderId).toBe("order_test_2");
    expect(retry.body.payment.id).not.toBe(created.body.payment.id);
  });

  it("does not confirm a payment captured after the deadline", async () => {
    const { candidate, bookingId } = await createApprovedBooking();
    const created = await createOrder(candidate.cookie, bookingId);
    const orderId = created.body.checkout.orderId as string;
    const payment = razorpay.succeed(orderId);

    await prisma.booking.update({
      where: { id: bookingId },
      data: { paymentDeadline: new Date(Date.now() - 60_000) },
    });

    const webhook = await sendWebhook(
      "evt_late_capture",
      webhookEvent("payment.captured", payment),
    );
    expect(webhook.status).toBe(200);

    const booking = await prisma.booking.findUniqueOrThrow({
      where: { id: bookingId },
      include: { reservation: true },
    });
    expect(booking.status).toBe("EXPIRED");
    expect(booking.reservation?.status).toBe("EXPIRED");

    const stored = await prisma.payment.findUniqueOrThrow({
      where: { id: created.body.payment.id },
    });
    expect(stored.status).toBe("SUCCEEDED");
    expect(stored.needsReview).toBe(true);
    expect(stored.reviewReason).toContain("after the payment deadline");
  });

  it("returns authoritative status instead of trusting the browser", async () => {
    const { candidate, bookingId } = await createApprovedBooking();
    const created = await createOrder(candidate.cookie, bookingId);
    const orderId = created.body.checkout.orderId as string;

    const pending = await request(app.getHttpServer())
      .get(`/api/v1/bookings/${bookingId}/payment-status`)
      .set("Cookie", candidate.cookie);
    expect(pending.status).toBe(200);
    expect(pending.body.booking.status).toBe("APPROVED_PENDING_PAYMENT");
    expect(pending.body.payment.status).toBe("PENDING");

    const payment = razorpay.succeed(orderId);

    const recovered = await request(app.getHttpServer())
      .get(`/api/v1/bookings/${bookingId}/payment-status`)
      .set("Cookie", candidate.cookie);
    expect(recovered.status).toBe(200);
    expect(recovered.body.booking.status).toBe("CONFIRMED");
    expect(recovered.body.payment.status).toBe("SUCCEEDED");
    expect(recovered.body.payment.providerPaymentId).toBe(payment.id);
  });

  it("refunds a captured payment once and reverses the payout ledger", async () => {
    const { candidate, expert, bookingId } = await createApprovedBooking();
    const created = await createOrder(candidate.cookie, bookingId);
    const orderId = created.body.checkout.orderId as string;
    const payment = razorpay.succeed(orderId);

    await sendWebhook(
      "evt_refund_source",
      webhookEvent("payment.captured", payment),
    );

    await prisma.payout.create({
      data: {
        expertProfileId: expert.profile.id,
        bookingId,
        amount: 749,
        currency: "INR",
        status: "ELIGIBLE",
        eligibleAt: new Date(),
      },
    });

    const admin = await register("admin@example.com", "Admin");
    await prisma.userRole.create({
      data: { userId: admin.userId, role: "ADMIN", status: "ACTIVE" },
    });

    const refunded = await request(app.getHttpServer())
      .post(`/api/v1/admin/payments/${created.body.payment.id}/refund`)
      .set("Cookie", admin.cookie)
      .set("Idempotency-Key", "refund-attempt-0001")
      .send({ amount: PRICE_RUPEES, reason: "Late payment reconciliation." });

    expect(refunded.status).toBe(201);
    expect(refunded.body.refund).toMatchObject({
      status: "PROCESSED",
      amount: PRICE_RUPEES,
    });
    expect(refunded.body.refund.providerRefundId).toBe("rfnd_test_1");

    const repeated = await request(app.getHttpServer())
      .post(`/api/v1/admin/payments/${created.body.payment.id}/refund`)
      .set("Cookie", admin.cookie)
      .set("Idempotency-Key", "refund-attempt-0001")
      .send({ amount: PRICE_RUPEES, reason: "Late payment reconciliation." });
    expect(repeated.status).toBe(201);
    expect(repeated.body.refund.id).toBe(refunded.body.refund.id);

    expect(await prisma.refund.count()).toBe(1);
    expect(
      (
        await prisma.payment.findUniqueOrThrow({
          where: { id: created.body.payment.id },
        })
      ).status,
    ).toBe("REFUNDED");
    expect(
      (await prisma.payout.findUniqueOrThrow({ where: { bookingId } })).status,
    ).toBe("REVERSED");
  });
});
