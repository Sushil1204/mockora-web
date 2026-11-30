import { createHmac } from "node:crypto";

import type { INestApplication } from "@nestjs/common";
import request from "supertest";

import type {
  CreateRazorpayOrderInput,
  RazorpayClient,
  RazorpayOrderEntity,
  RazorpayPaymentEntity,
  RazorpayRefundEntity,
} from "../src/payments/providers/razorpay.client";

export const RAZORPAY_TEST_KEY_ID = "rzp_test_key";
export const RAZORPAY_TEST_KEY_SECRET = "rzp_test_secret";
export const RAZORPAY_TEST_WEBHOOK_SECRET = "rzp_test_webhook_secret";

/** In-memory Razorpay boundary used by e2e tests; never calls the network. */
export class FakeRazorpayClient implements RazorpayClient {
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
    options: {
      capturedAt?: number;
      paymentId?: string;
      amount?: number;
    } = {},
  ) {
    const order = this.orders.find((item) => item.id === orderId);
    const payment: RazorpayPaymentEntity = {
      id: options.paymentId ?? `pay_test_${this.payments.size + 1}`,
      order_id: orderId,
      amount: options.amount ?? order?.amount ?? 124_900,
      currency: order?.currency ?? "INR",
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
    const order = this.orders.find((item) => item.id === orderId);
    const payment: RazorpayPaymentEntity = {
      id: `pay_failed_${this.payments.size + 1}`,
      order_id: orderId,
      amount: order?.amount ?? 124_900,
      currency: order?.currency ?? "INR",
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

export function checkoutSignature(orderId: string, paymentId: string) {
  return createHmac("sha256", RAZORPAY_TEST_KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
}

export function webhookSignature(rawBody: string) {
  return createHmac("sha256", RAZORPAY_TEST_WEBHOOK_SECRET)
    .update(rawBody)
    .digest("hex");
}

/**
 * Creates a Razorpay order and completes it through the same verification
 * endpoint the browser uses. Returns the verification response.
 */
export async function payBookingWithRazorpay(
  app: INestApplication,
  razorpay: FakeRazorpayClient,
  candidateCookie: string,
  bookingId: string,
) {
  const order = await request(app.getHttpServer())
    .post(`/api/v1/bookings/${bookingId}/razorpay-order`)
    .set("Cookie", candidateCookie);

  if (order.status !== 201) {
    throw new Error(
      `Expected a Razorpay order but received ${order.status}: ${JSON.stringify(order.body)}`,
    );
  }

  const payment = razorpay.succeed(order.body.checkout.orderId as string);

  return request(app.getHttpServer())
    .post("/api/v1/payments/razorpay/verify")
    .set("Cookie", candidateCookie)
    .send({
      razorpay_order_id: order.body.checkout.orderId,
      razorpay_payment_id: payment.id,
      razorpay_signature: checkoutSignature(
        order.body.checkout.orderId,
        payment.id,
      ),
    });
}
