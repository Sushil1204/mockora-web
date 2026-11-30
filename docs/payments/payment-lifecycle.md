# Payment lifecycle

## Booking states around payment

```text
PENDING_EXPERT_APPROVAL
  └─ expert approves → APPROVED_PENDING_PAYMENT (1 hour deadline, slot HELD)
       ├─ captured before deadline → CONFIRMED (slot CONSUMED)
       ├─ deadline passes → EXPIRED (slot EXPIRED, open attempts CANCELLED)
       ├─ expert/user cancels → CANCELLED
       └─ captured after deadline → EXPIRED + payment SUCCEEDED needsReview
```

`paymentDeadline` is set when the expert approves and is never extended by a
checkout attempt. Opening Checkout does not extend it.

## Payment states

| Local status     | Meaning                                                      |
| ---------------- | ------------------------------------------------------------ |
| `CREATED`        | Local attempt exists; provider order not yet recorded        |
| `PENDING`        | Provider order exists and checkout may be opened             |
| `SUCCEEDED`      | Provider captured the payment (may need manual review)       |
| `FAILED`         | Provider reported failure, or the order request was rejected |
| `CANCELLED`      | Booking expired before payment completed                     |
| `REFUND_PENDING` | A refund exists but is not fully processed                   |
| `REFUNDED`       | Refunded amount covers the payment                           |

`SUCCEEDED` does not automatically mean the booking is confirmed. Confirmation
requires all of the following:

- a verified signature or signed webhook
- captured provider status
- matching amount and currency
- booking still `APPROVED_PENDING_PAYMENT`
- capture timestamp at or before `paymentDeadline`
- an active `HELD` reservation

## Atomic confirmation

The confirmation transaction takes the booking advisory lock and then:

1. Claims the payment with a status-guarded update.
2. Confirms the booking with a `status = APPROVED_PENDING_PAYMENT` guard.
3. Consumes the `HELD` reservation.
4. Appends booking status history.
5. Writes the `BOOKING_CONFIRMED` notification outbox event.

Duplicate calls, duplicate webhooks, and concurrent checkout verification
return the existing success without creating a second confirmation. The expert
payout ledger row is still created only after the interview is completed and
feedback is submitted; checkout records the payable snapshot, not a payout.

## Deadline and late-payment policy

- Captured before the deadline, webhook delivered later: the provider capture
  timestamp is checked against the deadline. If the slot can still be honoured,
  the booking is confirmed. If it was already expired or the reservation was
  released, the payment is recorded as `SUCCEEDED` with `needsReview` and a safe
  review reason; it is not silently kept without an audit trail.
- Captured after the deadline: payment `SUCCEEDED`, booking `EXPIRED`, slot
  released, `needsReview = true`. Operations must refund or review manually.
- Duplicate captured payments for one booking: the second payment is recorded
  with `needsReview` and never creates extra commission or expert payable.
- Payment captured for a cancelled/declined booking: recorded for review, not
  confirmed.

## Refunds

Admins use `POST /api/v1/admin/payments/:paymentId/refund` with an
`Idempotency-Key`, `amount` in rupees, and `reason`.

- Only captured Razorpay payments are refundable.
- The remaining refundable amount is checked server-side.
- The local refund row is created before the provider call, so concurrent
  retries cannot create duplicate ledger rows.
- Provider refund status (`pending`, `processed`, `failed`, `reversed`) is
  stored; a refund is not considered complete merely because the API accepted
  it.
- A fully refunded payment becomes `REFUNDED`; a partial refund becomes
  `REFUND_PENDING`. Payout ledger rows that are not yet paid are set to
  `REVERSED` when the payment is fully refunded.
- Booking status is not changed automatically by a refund.

## Production go-live checklist

- [ ] Live-mode Key ID, Key Secret, and webhook secret configured on the backend.
- [ ] Checkout receives the matching Key ID from the backend order response;
      no Razorpay key is configured in the frontend.
- [ ] Webhook endpoint is public HTTPS and subscribed to payment/refund events.
- [ ] Auto-capture decision documented (dashboard or verify-time capture).
- [ ] A real low-value live payment is confirmed and reconciled.
- [ ] A real refund completes and its webhook is observed.
- [ ] Reconciliation job runs and logs redacted result counts.
- [ ] Alerting exists for `needsReview = true` payments.
- [ ] Rate limiting is in place for order/status endpoints at the edge or proxy.
- [ ] No secrets appear in frontend bundles, logs, or documentation.
