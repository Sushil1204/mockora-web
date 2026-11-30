# Webhook events

Endpoint:

```text
POST /api/v1/payments/razorpay/webhook
```

The endpoint is public and reads the exact raw request body. It verifies
`X-Razorpay-Signature` against `RAZORPAY_WEBHOOK_SECRET` using HMAC-SHA256 and a
constant-time comparison before parsing JSON. Invalid signatures return `400`
and are not stored as events.

## Idempotency

Every delivery is stored in `payment_webhook_events` with a unique
`(provider, event_id)` pair. The event ID comes from `X-Razorpay-Event-ID`, then
the payload `id`, then a hash of the raw body. A processed duplicate returns
`200` with `{ "received": true, "duplicate": true }`. A failed event can be
retried and increments its attempt count.

Only safe identifiers and amounts are copied into the stored payload. Card
data, secrets, and full provider payloads are not logged or persisted.

## Handled events

| Event                | Action                                                        |
| -------------------- | ------------------------------------------------------------- |
| `payment.authorized` | Records provider status; does not confirm the booking         |
| `payment.captured`   | Applies captured state and may confirm the booking atomically |
| `order.paid`         | Treated like a captured payment when the entity is captured   |
| `payment.failed`     | Fails the local attempt only if it is not already succeeded   |
| `refund.created`     | Links/marks a refund pending                                  |
| `refund.processed`   | Marks the refund processed and updates payment/refund state   |
| `refund.failed`      | Marks the refund failed                                       |
| Refund `reversed`    | Marks the refund reversed                                     |

Unknown events are stored with status `IGNORED` and do not change payment state.

## State rules

- Authorization alone never confirms a booking.
- Only a captured payment can confirm a booking.
- Failure events never downgrade a captured/successful payment.
- Out-of-order delivery is safe because state transitions are status-guarded.
- A duplicate delivery never creates a second confirmation, commission, or
  expert payable entry.
- If a payment cannot be matched to a local attempt, the event is ignored and
  retained for investigation.
- If the captured amount/currency does not match the booking, the payment is
  marked for manual review instead of confirming.

## Response codes

| Status | Meaning                                                 |
| ------ | ------------------------------------------------------- |
| `200`  | Verified and processed, duplicate, or safely ignored    |
| `400`  | Missing/invalid signature or invalid JSON payload       |
| `404`  | Online payments are not enabled in this environment     |
| `500`  | Processing failed after persistence; Razorpay may retry |

Acknowledge and reconcile rather than guessing: the stored event plus the
payment's `needsReview`/`reviewReason` fields are the audit path for ambiguous
cases.
