import { z } from "zod";

export const razorpayCheckoutSchema = z.object({
  razorpay_order_id: z.string().trim().min(4).max(160),
  razorpay_payment_id: z.string().trim().min(4).max(160),
  razorpay_signature: z.string().trim().min(16).max(256),
});

export type RazorpayCheckoutInput = z.infer<typeof razorpayCheckoutSchema>;

export const razorpayRefundSchema = z.object({
  amount: z.coerce.number().int().positive().max(10_000_000),
  reason: z.string().trim().min(3).max(500),
});

export type RazorpayRefundInput = z.infer<typeof razorpayRefundSchema>;
