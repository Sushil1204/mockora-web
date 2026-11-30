import type { Booking } from "./types";

export type ExpertBookingView = "all" | "awaiting" | "upcoming" | "completed";

/** Statuses whose payment has succeeded, so an expert payout is recorded. */
const PAID_STATUSES = new Set<Booking["status"]>([
  "CONFIRMED",
  "IN_PROGRESS",
  "COMPLETED_PENDING_FEEDBACK",
  "COMPLETED",
]);

export function isAwaitingExpertApproval(booking: Booking) {
  return booking.status === "PENDING_EXPERT_APPROVAL";
}

export function isUpcomingInterview(booking: Booking) {
  return booking.status === "CONFIRMED" || booking.status === "IN_PROGRESS";
}

export function isCompletedInterview(booking: Booking) {
  return (
    booking.status === "COMPLETED" ||
    booking.status === "COMPLETED_PENDING_FEEDBACK"
  );
}

export function parseExpertBookingView(
  value: string | undefined,
): ExpertBookingView {
  return value === "awaiting" || value === "upcoming" || value === "completed"
    ? value
    : "all";
}

export function expertBookingViewHref(view: ExpertBookingView) {
  return view === "all"
    ? "/workspace/expert/bookings"
    : `/workspace/expert/bookings?view=${view}`;
}

/**
 * Filters the expert's booking list for one of the tabbed views. The API
 * returns newest records first; each view applies the order that makes the
 * next action or latest session easiest to find.
 */
export function filterExpertBookings(
  bookings: Booking[],
  view: ExpertBookingView,
) {
  const filtered = bookings.filter((booking) => {
    if (view === "awaiting") {
      return isAwaitingExpertApproval(booking);
    }

    if (view === "upcoming") {
      return isUpcomingInterview(booking);
    }

    if (view === "completed") {
      return isCompletedInterview(booking);
    }

    return true;
  });

  if (view === "awaiting") {
    return [...filtered].sort(
      (a, b) =>
        new Date(a.expertResponseDeadline).getTime() -
        new Date(b.expertResponseDeadline).getTime(),
    );
  }

  if (view === "upcoming") {
    return [...filtered].sort(
      (a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime(),
    );
  }

  if (view === "completed") {
    return [...filtered].sort(
      (a, b) => new Date(b.startsAt).getTime() - new Date(a.startsAt).getTime(),
    );
  }

  return filtered;
}

export type RecordedPayout = {
  currency: string;
  amount: number;
};

/**
 * Counts the real booking states exposed by `GET /bookings?as=expert` and
 * sums the expert payout already recorded on paid bookings. Payouts are
 * grouped by currency so mixed-currency records are never added together.
 */
export function summarizeExpertBookings(bookings: Booking[]) {
  const payouts = new Map<string, number>();

  for (const booking of bookings) {
    if (
      PAID_STATUSES.has(booking.status) &&
      booking.expertPayoutAmount !== null &&
      booking.currency
    ) {
      payouts.set(
        booking.currency,
        (payouts.get(booking.currency) ?? 0) + booking.expertPayoutAmount,
      );
    }
  }

  return {
    awaiting: bookings.filter(isAwaitingExpertApproval).length,
    upcoming: bookings.filter(isUpcomingInterview).length,
    completed: bookings.filter(isCompletedInterview).length,
    feedbackPending: bookings.filter(
      (booking) => booking.status === "COMPLETED_PENDING_FEEDBACK",
    ).length,
    total: bookings.length,
    payouts: Array.from(payouts, ([currency, amount]) => ({
      currency,
      amount,
    })).sort((a, b) => a.currency.localeCompare(b.currency)),
  };
}

/** The next confirmed or in-progress session that has not ended yet. */
export function nextExpertSession(bookings: Booking[], now = new Date()) {
  return (
    filterExpertBookings(bookings, "upcoming").find(
      (booking) => new Date(booking.endsAt).getTime() > now.getTime(),
    ) ?? null
  );
}
