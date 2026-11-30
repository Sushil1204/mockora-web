import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import Razorpay from "razorpay";

export const RAZORPAY_CLIENT = Symbol("RAZORPAY_CLIENT");

export type RazorpayOrderEntity = {
  id: string;
  amount: number;
  currency: string;
  status: string;
  receipt?: string | null;
};

export type RazorpayPaymentEntity = {
  id: string;
  order_id: string;
  amount: number;
  currency: string;
  status: "created" | "authorized" | "captured" | "refunded" | "failed";
  captured: boolean;
  method?: string | null;
  created_at: number;
  error_description?: string | null;
};

export type RazorpayRefundEntity = {
  id: string;
  payment_id: string;
  amount: number;
  currency: string;
  status: string | null;
  created_at: number;
};

export type CreateRazorpayOrderInput = {
  amount: number;
  currency: string;
  receipt: string;
  notes: Record<string, string>;
};

/**
 * Narrow provider boundary so tests can replace the network calls without
 * touching payment state transitions.
 */
export interface RazorpayClient {
  createOrder(input: CreateRazorpayOrderInput): Promise<RazorpayOrderEntity>;
  fetchPayment(paymentId: string): Promise<RazorpayPaymentEntity>;
  capturePayment(
    paymentId: string,
    amount: number,
    currency: string,
  ): Promise<RazorpayPaymentEntity>;
  fetchOrderPayments(orderId: string): Promise<RazorpayPaymentEntity[]>;
  createRefund(
    paymentId: string,
    amount: number,
    notes: Record<string, string>,
  ): Promise<RazorpayRefundEntity>;
  fetchRefund(refundId: string): Promise<RazorpayRefundEntity>;
}

@Injectable()
export class RazorpaySdkClient implements RazorpayClient {
  private readonly sdk: Razorpay | null;

  constructor(private readonly config: ConfigService) {
    const keyId = config.get<string>("RAZORPAY_KEY_ID");
    const keySecret = config.get<string>("RAZORPAY_KEY_SECRET");

    this.sdk =
      keyId && keySecret
        ? new Razorpay({ key_id: keyId, key_secret: keySecret })
        : null;
  }

  isConfigured(): boolean {
    return this.sdk !== null;
  }

  async createOrder(
    input: CreateRazorpayOrderInput,
  ): Promise<RazorpayOrderEntity> {
    const order = await this.requireSdk().orders.create({
      amount: input.amount,
      currency: input.currency,
      receipt: input.receipt,
      notes: input.notes,
    });

    return {
      id: order.id,
      amount: Number(order.amount),
      currency: order.currency,
      status: order.status,
      receipt: order.receipt,
    };
  }

  async fetchPayment(paymentId: string): Promise<RazorpayPaymentEntity> {
    const payment = await this.requireSdk().payments.fetch(paymentId);
    return toPaymentEntity(payment);
  }

  async capturePayment(
    paymentId: string,
    amount: number,
    currency: string,
  ): Promise<RazorpayPaymentEntity> {
    const payment = await this.requireSdk().payments.capture(
      paymentId,
      amount,
      currency,
    );
    return toPaymentEntity(payment);
  }

  async fetchOrderPayments(orderId: string): Promise<RazorpayPaymentEntity[]> {
    const result = await this.requireSdk().orders.fetchPayments(orderId);
    return result.items.map(toPaymentEntity);
  }

  async createRefund(
    paymentId: string,
    amount: number,
    notes: Record<string, string>,
  ): Promise<RazorpayRefundEntity> {
    const refund = await this.requireSdk().payments.refund(paymentId, {
      amount,
      notes,
    });

    return toRefundEntity(refund);
  }

  async fetchRefund(refundId: string): Promise<RazorpayRefundEntity> {
    const refund = await this.requireSdk().refunds.fetch(refundId);
    return toRefundEntity(refund);
  }

  private requireSdk(): Razorpay {
    if (!this.sdk) {
      throw new Error("Razorpay credentials are not configured.");
    }

    return this.sdk;
  }
}

function toPaymentEntity(payment: {
  id: string;
  order_id: string;
  amount: number | string;
  currency: string;
  status: "created" | "authorized" | "captured" | "refunded" | "failed";
  captured: boolean;
  method?: string | null;
  created_at: number;
  error_description?: string | null;
}): RazorpayPaymentEntity {
  return {
    id: payment.id,
    order_id: payment.order_id,
    amount: Number(payment.amount),
    currency: payment.currency,
    status: payment.status,
    captured: payment.captured,
    method: payment.method ?? null,
    created_at: Number(payment.created_at),
    error_description: payment.error_description ?? null,
  };
}

function toRefundEntity(refund: {
  id: string;
  payment_id: string;
  amount?: number | string;
  currency: string;
  status?: string | null;
  created_at: number;
}): RazorpayRefundEntity {
  return {
    id: refund.id,
    payment_id: refund.payment_id,
    amount: Number(refund.amount ?? 0),
    currency: refund.currency,
    status: refund.status ?? null,
    created_at: Number(refund.created_at),
  };
}
