import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  CreditCard,
  Globe2,
  Timer,
} from "lucide-react";

import { BookingActions } from "@/components/bookings/booking-actions";
import { BookingStatePanel } from "@/components/bookings/booking-state-panel";
import { BookingStatusBadge } from "@/components/bookings/booking-status-badge";
import { MockPaymentPanel } from "@/components/bookings/mock-payment-panel";
import { RazorpayPaymentPanel } from "@/components/bookings/razorpay-payment-panel";
import { FeedbackForm } from "@/components/feedback/feedback-form";
import { FeedbackReportView } from "@/components/feedback/feedback-report";
import { ReviewForm } from "@/components/feedback/review-form";
import { InterviewEntry } from "@/components/interviews/interview-entry";
import { Avatar } from "@/components/ui/avatar";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Alert } from "@/components/ui/feedback";
import {
  APP_TIME_ZONE_LABEL,
  bookingStatusLabels,
  formatBookingDateTime,
  formatMoney,
} from "@/lib/labels";
import { fetchServerApi, getCurrentUser } from "@/lib/session";
import type {
  BookingResponse,
  FeedbackStateResponse,
  InterviewStateResponse,
} from "@/lib/types";

export const metadata: Metadata = {
  title: "Booking details",
};

// Booking details depend on the request session.
export const instant = false;

export default async function BookingDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ bookingId: string }>;
  searchParams: Promise<{ created?: string }>;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const { bookingId } = await params;
  const { created } = await searchParams;
  const response = await fetchServerApi<BookingResponse>(
    `/bookings/${bookingId}`,
  );

  if (!response) {
    notFound();
  }

  const booking = response.booking;
  const interview =
    booking.status === "CONFIRMED" || booking.status === "IN_PROGRESS"
      ? await fetchServerApi<InterviewStateResponse>(
          `/bookings/${booking.id}/interview-session`,
        )
      : null;
  const feedbackState =
    booking.status === "COMPLETED_PENDING_FEEDBACK" ||
    booking.status === "COMPLETED"
      ? await fetchServerApi<FeedbackStateResponse>(
          `/bookings/${booking.id}/feedback`,
        )
      : null;
  const asExpert = booking.viewer.isExpert;
  const backHref = asExpert ? "/workspace/expert/bookings" : "/bookings";
  const counterpart = asExpert ? booking.candidate : booking.expert;

  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12"
      tabIndex={-1}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={backHref}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary-700 hover:underline"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to {asExpert ? "booking requests" : "your bookings"}
        </Link>
        <BookingStatusBadge status={booking.status} />
      </div>

      {created === "1" ? (
        <Alert variant="success" className="mt-5">
          <p className="font-semibold">
            Your request has been sent to {booking.expert.name}. This booking is
            not confirmed yet.
          </p>
          <ol className="mt-2 grid gap-2 text-xs sm:grid-cols-3 sm:gap-4">
            <li>
              <span className="font-semibold">1. Expert responds</span>
              <br />
              By {formatBookingDateTime(booking.expertResponseDeadline)}.
            </li>
            <li>
              <span className="font-semibold">2. Payment</span>
              <br />
              If approved, you have one hour to pay.
            </li>
            <li>
              <span className="font-semibold">3. Confirmed</span>
              <br />
              The interview slot is secured after payment.
            </li>
          </ol>
        </Alert>
      ) : null}

      <section className="mt-4 overflow-hidden rounded-panel border border-border bg-surface shadow-card">
        <div className="relative overflow-hidden bg-primary-900 px-5 py-7 text-white sm:px-8 sm:py-9">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/10 bg-white/5"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-28 right-20 h-52 w-52 rounded-full bg-terracotta-500/10 blur-2xl"
          />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <p className="text-overline font-semibold uppercase text-terracotta-300">
                {asExpert ? "Incoming request" : "Interview request"}
              </p>
              <h1 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
                Session with{" "}
                <span className="text-primary-100">{counterpart.name}</span>
              </h1>
              <p className="mt-4 flex items-start gap-2 text-sm font-medium text-white">
                <CalendarDays
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary-300"
                />
                {formatBookingDateTime(booking.startsAt)}
              </p>
              <p className="mt-1.5 flex items-start gap-2 text-sm text-primary-100">
                <Clock3
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary-300"
                />
                {booking.durationMinutes} minutes · {APP_TIME_ZONE_LABEL}
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-panel border border-white/15 bg-white/5 p-3 pr-4">
              <Avatar
                name={counterpart.name}
                size="lg"
                className="border-2 border-white/20"
              />
              <div className="min-w-0">
                <p className="text-overline font-semibold uppercase text-primary-200">
                  {asExpert ? "Candidate" : "Expert"}
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-white">
                  {counterpart.name}
                </p>
              </div>
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
          <Fact
            icon={<Clock3 aria-hidden="true" className="h-4 w-4" />}
            label="Duration"
            value={`${booking.durationMinutes} minutes`}
          />
          <Fact
            icon={<Globe2 aria-hidden="true" className="h-4 w-4" />}
            label="Timezone"
            value={APP_TIME_ZONE_LABEL}
          />
          <Fact
            icon={<Timer aria-hidden="true" className="h-4 w-4" />}
            label="Requested"
            value={formatBookingDateTime(booking.createdAt)}
          />
          <Fact
            icon={<CreditCard aria-hidden="true" className="h-4 w-4" />}
            label={asExpert ? "Expert payout" : "Session price"}
            value={
              booking.priceAmount !== null && booking.currency
                ? formatMoney(
                    asExpert
                      ? (booking.expertPayoutAmount ?? 0)
                      : booking.priceAmount,
                    booking.currency,
                  )
                : "Not configured"
            }
          />
        </dl>
      </section>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="min-w-0 space-y-4">
          <BookingStatePanel
            booking={booking}
            perspective={asExpert ? "expert" : "candidate"}
          />

          {booking.status === "APPROVED_PENDING_PAYMENT" && !asExpert ? (
            process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ? (
              <RazorpayPaymentPanel
                bookingId={booking.id}
                amount={booking.priceAmount}
                currency={booking.currency}
                candidateName={user.name}
                candidateEmail={user.email}
              />
            ) : (
              <MockPaymentPanel bookingId={booking.id} />
            )
          ) : null}

          {booking.status === "CONFIRMED" ||
          booking.status === "IN_PROGRESS" ? (
            <InterviewEntry
              bookingId={booking.id}
              interview={interview?.interview ?? null}
            />
          ) : null}

          {asExpert && booking.status === "PENDING_EXPERT_APPROVAL" ? (
            <BookingActions bookingId={booking.id} />
          ) : null}

          {booking.status === "COMPLETED_PENDING_FEEDBACK" ? (
            asExpert ? (
              feedbackState?.canSubmit && feedbackState.template ? (
                <FeedbackForm
                  bookingId={booking.id}
                  template={feedbackState.template}
                />
              ) : (
                <Alert variant="warning">
                  Feedback is pending, but no evaluation template is currently
                  available. Try again after an administrator configures one.
                </Alert>
              )
            ) : (
              <Alert
                variant="info"
                title="Feedback is pending"
                className="mt-6"
              >
                The interview has ended. The expert completes the evaluation
                next, and the full report will appear here once it is submitted.
                Your review of the expert opens at the same time.
              </Alert>
            )
          ) : null}

          {booking.status === "COMPLETED" && feedbackState?.feedback ? (
            <FeedbackReportView
              report={feedbackState.feedback}
              title={
                asExpert ? "Feedback you submitted" : "Your feedback report"
              }
            />
          ) : null}

          {booking.status === "COMPLETED" && !asExpert && feedbackState ? (
            feedbackState.canReview ? (
              <ReviewForm bookingId={booking.id} />
            ) : feedbackState.review ? (
              <Card className="p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-overline font-semibold uppercase text-terracotta-600">
                      Your review
                    </p>
                    <h2 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                      You reviewed this expert
                    </h2>
                  </div>
                  <p className="rounded-control border border-success/20 bg-success-soft px-3 py-1.5 text-sm font-semibold text-success">
                    {feedbackState.review.rating} / 5
                  </p>
                </div>
                {feedbackState.review.comment ? (
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted">
                    {feedbackState.review.comment}
                  </p>
                ) : null}
                <p className="mt-3 text-xs text-muted">
                  Published{" "}
                  {formatBookingDateTime(feedbackState.review.createdAt)}
                </p>
              </Card>
            ) : null
          ) : null}

          {booking.status === "COMPLETED" &&
          asExpert &&
          feedbackState?.feedback?.review ? (
            <Card className="p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-overline font-semibold uppercase text-terracotta-600">
                    Candidate review
                  </p>
                  <h2 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                    How the candidate rated this interview
                  </h2>
                </div>
                <p className="rounded-control border border-success/20 bg-success-soft px-3 py-1.5 text-sm font-semibold text-success">
                  {feedbackState.feedback.review.rating} / 5
                </p>
              </div>
              {feedbackState.feedback.review.comment ? (
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted">
                  {feedbackState.feedback.review.comment}
                </p>
              ) : null}
              <p className="mt-3 text-xs text-muted">
                Published{" "}
                {formatBookingDateTime(feedbackState.feedback.review.createdAt)}
              </p>
            </Card>
          ) : null}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Card className="overflow-hidden">
            <div className="border-b border-border bg-surface-muted/60 px-5 py-4">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                Status history
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Every change to this booking, from request to current state.
              </p>
            </div>
            <ol className="px-5 py-5">
              {booking.history.map((entry, index) => (
                <li
                  key={entry.id}
                  className="relative flex gap-3 pb-5 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="relative flex w-3 shrink-0 justify-center"
                  >
                    <span className="absolute bottom-0 top-3 w-px bg-border" />
                    <span className="relative mt-1 h-2.5 w-2.5 rounded-full border-2 border-primary-200 bg-primary-500" />
                  </span>
                  <div className="min-w-0 pb-1 text-sm">
                    <p className="font-medium leading-snug text-foreground">
                      {entry.fromStatus
                        ? `${bookingStatusLabels[entry.fromStatus]} → ${
                            bookingStatusLabels[entry.toStatus]
                          }`
                        : bookingStatusLabels[entry.toStatus]}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      {formatBookingDateTime(entry.createdAt)}
                    </p>
                    {entry.reason ? (
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {entry.reason}
                      </p>
                    ) : null}
                  </div>
                  <span className="sr-only">
                    {index === 0 ? "Latest status" : "Earlier status"}
                  </span>
                </li>
              ))}
            </ol>
          </Card>

          <Card className="p-5">
            <h2 className="text-sm font-semibold text-foreground">
              Booking reference
            </h2>
            <p className="mt-2 break-all rounded-control border border-border bg-surface-muted px-3 py-2 font-mono text-xs text-muted">
              {booking.id}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Share this reference if you contact support about this session.
            </p>
          </Card>
        </aside>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={backHref}
          className={buttonClasses({ variant: "secondary" })}
        >
          {asExpert ? "All booking requests" : "All your bookings"}
        </Link>
        {!asExpert ? (
          <Link
            href={`/experts/${booking.expert.id}`}
            className={buttonClasses({ variant: "secondary" })}
          >
            View expert profile
          </Link>
        ) : null}
      </div>
    </main>
  );
}

function Fact({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-surface px-4 py-4 sm:px-5">
      <dt className="flex items-center gap-2 text-xs font-medium text-muted">
        <span className="text-primary-600">{icon}</span>
        {label}
      </dt>
      <dd className="mt-1.5 pl-6 text-sm font-semibold text-foreground">
        {value}
      </dd>
    </div>
  );
}
