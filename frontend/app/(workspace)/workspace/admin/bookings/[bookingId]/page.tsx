import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BookingCancelForm } from "@/components/admin/booking-cancel-form";
import { Badge, Card, CardHeader, EmptyState } from "@/components/ui";
import {
  bookingStatusLabels,
  bookingStatusStyles,
  formatDateTime,
  formatMoney,
  paymentStatusLabels,
  paymentStatusStyles,
  payoutStatusLabels,
  payoutStatusStyles,
} from "@/lib/labels";
import { fetchServerApi } from "@/lib/session";
import type { AdminBookingResponse } from "@/lib/types";

export const metadata: Metadata = {
  title: "Booking detail",
};

export const instant = false;

const cancellable = new Set([
  "PENDING_EXPERT_APPROVAL",
  "APPROVED_PENDING_PAYMENT",
  "CONFIRMED",
]);

export default async function AdminBookingDetailPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const { bookingId } = await params;
  const response = await fetchServerApi<AdminBookingResponse>(
    `/admin/bookings/${bookingId}`,
  );

  if (!response) {
    notFound();
  }

  const booking = response.booking;
  const successfulPayment = booking.payments.find(
    (payment) => payment.status === "SUCCEEDED",
  );
  const refunded = booking.refunds.reduce(
    (sum, refund) => sum + refund.amount,
    0,
  );
  const maxRefund = Math.max(0, (successfulPayment?.amount ?? 0) - refunded);
  const currency = successfulPayment?.currency ?? booking.currency ?? "INR";

  const facts = [
    {
      label: "Candidate price",
      value:
        booking.priceAmount !== null && booking.currency
          ? formatMoney(booking.priceAmount, booking.currency)
          : "Not snapshotted",
    },
    {
      label: "Expert payout",
      value:
        booking.expertPayoutAmount !== null && booking.currency
          ? formatMoney(booking.expertPayoutAmount, booking.currency)
          : "—",
    },
    {
      label: "Platform share",
      value:
        booking.platformAmount !== null && booking.currency
          ? formatMoney(booking.platformAmount, booking.currency)
          : "—",
    },
    {
      label: "Manual refunds",
      value: formatMoney(refunded, currency),
    },
  ];

  return (
    <div className="space-y-5">
      <Link
        href="/workspace/admin/bookings"
        className="inline-flex min-h-11 items-center text-sm font-medium text-primary-700 hover:text-primary-800"
      >
        ← All bookings
      </Link>

      <section className="overflow-hidden rounded-panel border border-border bg-surface shadow-card">
        <div className="relative overflow-hidden bg-primary-900 px-5 py-7 text-white sm:px-8 sm:py-9">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/10 bg-white/5"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-28 right-24 h-52 w-52 rounded-full bg-terracotta-500/10 blur-2xl"
          />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <p className="text-overline font-semibold uppercase text-terracotta-300">
                Operations · Booking
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Booking {booking.id.slice(0, 8)}
                </h1>
                <Badge className={bookingStatusStyles[booking.status]}>
                  {bookingStatusLabels[booking.status]}
                </Badge>
              </div>
              <p className="mt-4 text-sm font-medium text-white">
                {formatDateTime(booking.startsAt)} · {booking.durationMinutes}{" "}
                min · IST
              </p>
              <p className="mt-1.5 text-sm text-primary-100">
                {booking.candidate.name} ({booking.candidate.email}) with{" "}
                {booking.expert.name} ({booking.expert.email})
              </p>
            </div>

            <Link
              href={`/workspace/admin/candidates/${booking.candidate.id}`}
              className="inline-flex min-h-11 items-center text-sm font-medium text-primary-100 hover:text-white hover:underline"
            >
              Candidate profile
            </Link>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-surface px-4 py-3">
              <dt className="text-overline font-semibold uppercase text-muted">
                {fact.label}
              </dt>
              <dd className="mt-1 text-sm font-medium text-foreground">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        {cancellable.has(booking.status) ? (
          <div className="border-t border-border p-4 sm:p-6">
            <BookingCancelForm
              bookingId={booking.id}
              maxRefund={maxRefund}
              currency={currency}
            />
          </div>
        ) : null}
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <Card className="p-6">
          <CardHeader title="Payments" />
          {booking.payments.length === 0 ? (
            <p className="mt-3 text-sm text-muted">No payment attempts.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {booking.payments.map((payment) => (
                <li
                  key={payment.id}
                  className="rounded-control border border-border p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge className={paymentStatusStyles[payment.status]}>
                      {paymentStatusLabels[payment.status]}
                    </Badge>
                    <span className="text-sm font-medium text-foreground">
                      {payment.amount !== null && payment.currency
                        ? formatMoney(payment.amount, payment.currency)
                        : "No amount"}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-muted">
                    {payment.provider} ·{" "}
                    {formatDateTime(payment.paidAt ?? payment.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-6">
          <CardHeader title="Refund records" />
          {booking.refunds.length === 0 ? (
            <p className="mt-3 text-sm text-muted">
              No manual refunds recorded.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {booking.refunds.map((refund) => (
                <li
                  key={refund.id}
                  className="rounded-control border border-border p-3"
                >
                  <p className="text-sm font-medium text-foreground">
                    {formatMoney(refund.amount, refund.currency)}
                  </p>
                  <p className="mt-1 text-xs text-muted">{refund.reason}</p>
                </li>
              ))}
            </ul>
          )}

          {booking.payout ? (
            <div className="mt-5 border-t border-border pt-4">
              <p className="text-overline font-semibold uppercase text-muted">
                Expert payout
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-foreground">
                  {formatMoney(booking.payout.amount, booking.payout.currency)}
                </p>
                <Badge className={payoutStatusStyles[booking.payout.status]}>
                  {payoutStatusLabels[booking.payout.status]}
                </Badge>
              </div>
            </div>
          ) : null}
        </Card>
      </section>

      <Card className="p-6">
        <CardHeader title="Status history" />
        {booking.history.length === 0 ? (
          <EmptyState
            className="mt-4"
            title="No status history yet"
            description="Changes to this booking will appear here."
          />
        ) : (
          <ol className="mt-4 space-y-3">
            {booking.history.map((entry) => (
              <li
                key={entry.id}
                className="border-l-2 border-border pl-4 text-sm"
              >
                <p className="font-medium text-foreground">
                  {entry.fromStatus
                    ? `${bookingStatusLabels[entry.fromStatus]} → `
                    : ""}
                  {bookingStatusLabels[entry.toStatus]}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {formatDateTime(entry.createdAt)}
                  {entry.changedBy ? ` · ${entry.changedBy.name}` : ""}
                </p>
                {entry.reason ? (
                  <p className="mt-1 text-xs text-muted">{entry.reason}</p>
                ) : null}
              </li>
            ))}
          </ol>
        )}
      </Card>

      {booking.feedback ? (
        <Card className="p-6">
          <CardHeader title="Feedback report" />
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {booking.feedback.overallSummary}
          </p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {booking.feedback.scores.map((score) => (
              <div
                key={score.name}
                className="rounded-control border border-border px-3 py-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-sm text-foreground">{score.name}</dt>
                  <dd className="text-sm font-semibold text-foreground">
                    {score.score}/5
                  </dd>
                </div>
                {score.evidenceComment ? (
                  <p className="mt-1 text-xs text-muted">
                    {score.evidenceComment}
                  </p>
                ) : null}
              </div>
            ))}
          </dl>
          <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <p className="text-overline font-semibold uppercase text-muted">
                Strengths
              </p>
              <p className="mt-1 text-muted">{booking.feedback.strengths}</p>
            </div>
            <div>
              <p className="text-overline font-semibold uppercase text-muted">
                Improvement areas
              </p>
              <p className="mt-1 text-muted">
                {booking.feedback.improvementAreas}
              </p>
            </div>
          </div>
          {booking.review ? (
            <p className="mt-4 border-t border-border pt-3 text-sm text-muted">
              Candidate review: {booking.review.rating}/5
              {booking.review.comment ? ` — ${booking.review.comment}` : ""}
            </p>
          ) : null}
        </Card>
      ) : null}
    </div>
  );
}
