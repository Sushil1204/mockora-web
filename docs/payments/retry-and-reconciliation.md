# Retry and reconciliation

Webhooks are the primary payment event source. Polling and scheduled
reconciliation are the recovery path when a webhook is missed or a provider call
has an uncertain outcome.

## Retryable failures

- network errors, timeouts, and connection resets
- HTTP 429 rate limits
- provider 5xx responses
- temporary database or worker failures

## Non-retryable failures

- invalid request data or credentials
- invalid signatures
- ownership/authorization failures
- unsupported currency or invalid amount
- booking no longer eligible for payment

Permanent failures are surfaced to the user and are not retried indefinitely.

## Order creation

A local `CREATED` payment row is written before the Razorpay order call. This row
acts as the concurrency guard: another request for the same booking reuses it
instead of creating a second order.

- If Razorpay rejects the request, the attempt becomes `FAILED` and a fresh
  attempt may start.
- If the outcome is uncertain (timeout/network), the attempt stays `PENDING`
  with `needsReview = true` and a review reason. A new order is not created
  blindly; the uncertain attempt must be reconciled first.
- The returned order ID, amount, and currency are validated against the local
  attempt before Checkout data is returned.

## Status endpoint recovery

`GET /api/v1/bookings/:bookingId/payment-status` is candidate-scoped. For an
open payment it queries Razorpay using the stored payment ID, or fetches the
order's payments when only the order ID is known, then applies the same
idempotent capture logic as the webhook. It always returns local authoritative
state, never raw browser input.

## Scheduled reconciliation

`PaymentJobsService` runs every two minutes when Razorpay is enabled and
`NODE_ENV` is not `test`.

It scans payments in `CREATED`/`PENDING` that are older than two minutes and:

- recovers captured payments missed by webhooks
- marks provider-declared failures
- leaves genuinely pending payments alone and schedules the next check
- flags attempts whose order creation never completed for manual review
- never creates a second order for an uncertain attempt

Backoff for transient reconciliation errors follows 2, 5, 15, 30 seconds with
an attempt counter and `nextRetryAt`. Attempts are bounded; ambiguous cases are
escalated through `needsReview` rather than guessed.

## Manual review signals

Operations should alert on:

- `payments.needs_review = true`
- `payments.review_reason` containing `deadline`, `duplicate`, `amount`, or
  `uncertain`
- webhook events with status `FAILED`
- refunds stuck in `PENDING`

Redacted diagnostics: payment IDs, booking IDs, provider order/payment/refund
IDs, amounts, currencies, and error categories. Never log secrets or full
provider payloads.
