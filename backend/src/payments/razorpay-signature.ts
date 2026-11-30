import { createHmac, timingSafeEqual } from "node:crypto";

const HEX_SIGNATURE_PATTERN = /^[a-f0-9]{64}$/i;

/** Razorpay Checkout signs `order_id|payment_id` with the API key secret. */
export function checkoutSignature(
  orderId: string,
  paymentId: string,
  keySecret: string,
): string {
  return createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
}

/** Webhooks sign the exact raw request body with the webhook secret. */
export function webhookSignature(
  rawBody: string | Buffer,
  webhookSecret: string,
): string {
  return createHmac("sha256", webhookSecret).update(rawBody).digest("hex");
}

export function matchesSignature(
  expected: string,
  received: string | undefined,
): boolean {
  if (
    !received ||
    !HEX_SIGNATURE_PATTERN.test(expected) ||
    !HEX_SIGNATURE_PATTERN.test(received)
  ) {
    return false;
  }

  const expectedBuffer = Buffer.from(expected, "hex");
  const receivedBuffer = Buffer.from(received, "hex");

  return (
    expectedBuffer.length === receivedBuffer.length &&
    timingSafeEqual(expectedBuffer, receivedBuffer)
  );
}

export function verifyCheckoutSignature(
  orderId: string,
  paymentId: string,
  signature: string | undefined,
  keySecret: string,
): boolean {
  return matchesSignature(
    checkoutSignature(orderId, paymentId, keySecret),
    signature,
  );
}

export function verifyWebhookSignature(
  rawBody: string | Buffer,
  signature: string | undefined,
  webhookSecret: string,
): boolean {
  return matchesSignature(webhookSignature(rawBody, webhookSecret), signature);
}
