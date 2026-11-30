# Razorpay integration

## Purpose

Candidates pay Mockoraa for approved mock interviews through Razorpay Checkout.
Mockoraa records the candidate price, expert payable share, and platform share
on the booking snapshot. Expert payouts remain an offline ledger process and are
not part of checkout.

Razorpay is the only payment provider; there is no simulated checkout. Without
valid credentials the backend reports payments as unavailable instead of
falling back to a mock flow.

## Environment variables

Backend (`backend/.env.local` or `.env`, never committed):

```env
RAZORPAY_KEY_ID=your_test_key_id
RAZORPAY_KEY_SECRET=your_test_key_secret
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret
```

Only the Key ID is public, and the backend returns it with the order response.
The frontend does not need any Razorpay environment variable. The Key Secret and
webhook secret stay on the backend. Checkout needs the Key ID and Key Secret
pair; the webhook secret is required only to accept webhook deliveries. Without
a webhook secret, checkout verification and reconciliation still confirm
payments, but webhook requests are rejected. No secret is logged.

## Test mode setup

1. Create a Razorpay account and open **Dashboard → Account & Settings → API
   Keys** in Test Mode.
2. Generate a test Key ID and Key Secret.
3. Add a webhook at **Dashboard → Account & Settings → Webhooks** pointing to
   `https://your-api.example.com/api/v1/payments/razorpay/webhook`.
4. Subscribe to `payment.authorized`, `payment.captured`, `payment.failed`,
   `order.paid`, `refund.created`, `refund.processed`, and `refund.failed`.
5. Set the webhook secret from the dashboard in `RAZORPAY_WEBHOOK_SECRET`.
6. Enable auto-capture for test payments, or capture manually from Checkout
   verification. The integration captures an authorized payment during verify.
7. Use Razorpay test cards/UPI from the dashboard docs. Automated tests never
   call Razorpay; they inject a fake `RAZORPAY_CLIENT`.

## Price and commission

The 30-minute demo price is INR 1249. The demo seed writes:

- candidate price: INR 1249
- expert payout: INR 749
- platform share: INR 500

Bookings snapshot these values when the request is created, so changing the
pricing rule later does not change an existing booking. Razorpay amounts are
sent in paise (`rupees * 100 = 124900`), and the captured amount is compared
against the server snapshot before confirmation.

## Checkout flow

1. Candidate opens an `APPROVED_PENDING_PAYMENT` booking.
2. Frontend posts `/bookings/:bookingId/razorpay-order` with an
   `Idempotency-Key`. The request body is not trusted for money.
3. Backend locks the booking, rechecks ownership, status, deadline, reservation,
   and the absence of a successful payment, then creates or reuses one open
   Razorpay order.
4. Checkout opens with the returned order ID, amount, currency, and public Key
   ID.
5. On success, the frontend posts the Razorpay response to
   `/payments/razorpay/verify`.
6. The backend verifies the HMAC signature, fetches the payment from Razorpay,
   validates amount/currency/order, captures it if authorized, and applies the
   captured state transactionally.
7. The frontend polls `/bookings/:bookingId/payment-status` until it receives an
   authoritative terminal state. Webhooks confirm the payment even if the
   browser is closed.

A dismissed Checkout window and a frontend network error are not treated as
payment failure. Only the backend status is authoritative.

## Signature verification

Checkout:

```text
HMAC-SHA256(RAZORPAY_KEY_SECRET, `${order_id}|${payment_id}`)
```

Webhook:

```text
HMAC-SHA256(RAZORPAY_WEBHOOK_SECRET, raw_request_body)
```

Both comparisons are constant-time and reject malformed signatures. A valid
signature is not sufficient on its own: the backend also fetches the provider
payment and checks `order_id`, amount, currency, and captured state.

## Local webhook testing

Expose the backend with a tunnel and point the Razorpay test webhook at
`/api/v1/payments/razorpay/webhook`. Sign test requests with the configured
webhook secret. The endpoint stores the raw-body-verified event before
processing and returns `200` for duplicates.

## Operational notes

- The payment attempt table stores provider order/payment IDs and status.
- `payment_webhook_events` is the append-only duplicate guard.
- `Refund` rows store provider refund ID and status.
- Sensitive card data is never received or stored by Mockoraa.
- Reconciliation runs every two minutes when the provider is enabled.
- Before production, complete the checklist in
  `docs/payments/payment-lifecycle.md` and re-verify live-mode webhooks.
