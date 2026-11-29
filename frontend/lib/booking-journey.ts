import type { Booking } from "./types";

export type BookingPerspective = "candidate" | "expert";

export type BookingDeadline = {
  kind: "expert-response" | "payment";
  at: string;
  label: string;
};

export type BookingStateSummary = {
  tone: "info" | "success" | "warning" | "danger";
  title: string;
  description: string;
  deadline: BookingDeadline | null;
};

/**
 * The single deadline that currently gates a booking, if any. Only the
 * statuses that wait on one party have a deadline; this is a read-only view of
 * the timestamps returned by the API.
 */
export function bookingDeadline(booking: Booking): BookingDeadline | null {
  if (
    booking.status === "PENDING_EXPERT_APPROVAL" &&
    booking.expertResponseDeadline
  ) {
    return {
      kind: "expert-response",
      at: booking.expertResponseDeadline,
      label: "Expert response deadline",
    };
  }

  if (
    booking.status === "APPROVED_PENDING_PAYMENT" &&
    booking.paymentDeadline
  ) {
    return {
      kind: "payment",
      at: booking.paymentDeadline,
      label: "Payment deadline",
    };
  }

  return null;
}

/**
 * Human-readable time remaining until an ISO deadline. Returns null once the
 * deadline has passed so callers can switch to their expired copy. Purely
 * display: it never extends, mutates, or bypasses the backend deadline.
 */
export function formatRemainingTime(
  deadline: string,
  now: Date | number = new Date(),
): string | null {
  const nowTime = typeof now === "number" ? now : now.getTime();
  const remainingMs = new Date(deadline).getTime() - nowTime;

  if (!Number.isFinite(remainingMs) || remainingMs <= 0) {
    return null;
  }

  const totalMinutes = Math.ceil(remainingMs / 60_000);

  if (totalMinutes < 1) {
    return "Less than a minute left";
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return `${minutes}m left`;
  }

  return minutes === 0 ? `${hours}h left` : `${hours}h ${minutes}m left`;
}

/**
 * Describes what the current booking status means for the person viewing it.
 * The copy restates the existing rules; it does not decide or change them.
 */
export function bookingStateSummary(
  booking: Booking,
  perspective: BookingPerspective,
): BookingStateSummary {
  const asExpert = perspective === "expert";
  const deadline = bookingDeadline(booking);

  switch (booking.status) {
    case "PENDING_EXPERT_APPROVAL":
      return {
        tone: "warning",
        title: asExpert
          ? "This request needs your response"
          : "Waiting for the expert to respond",
        description: asExpert
          ? "Approve to keep the slot reserved while the candidate pays, or decline to release it immediately. The response window is two hours."
          : "The expert has two hours to approve or decline. The slot is held while you wait, but the booking is not confirmed until the expert approves and payment succeeds.",
        deadline,
      };

    case "APPROVED_PENDING_PAYMENT":
      return {
        tone: "info",
        title: asExpert
          ? "Approved — waiting for payment"
          : "Approved — payment required",
        description: asExpert
          ? "The candidate has one hour from approval to complete payment. If payment is not completed in time, the booking expires and the slot is released."
          : "Complete the mock payment within one hour of approval. This booking is not confirmed until payment succeeds.",
        deadline,
      };

    case "CONFIRMED":
      return {
        tone: "success",
        title: "Interview confirmed",
        description: asExpert
          ? "Payment succeeded and the interview slot is secured. The candidate can join during the interview window."
          : "Mock payment succeeded, so no real payment was collected. The interview slot is secured and joining opens before the start time.",
        deadline: null,
      };

    case "IN_PROGRESS":
      return {
        tone: "info",
        title: "Interview in progress",
        description:
          "Rejoin from this page if you lose your connection before the join window closes.",
        deadline: null,
      };

    case "DECLINED":
      return {
        tone: "danger",
        title: "Request declined",
        description:
          booking.history.at(-1)?.reason ??
          "The expert declined this booking request. The slot has been released, so you can request another time.",
        deadline: null,
      };

    case "EXPIRED":
      return {
        tone: "warning",
        title: "Booking expired",
        description:
          "A required step was not completed before its deadline, so the booking expired and the slot was released. No interview was scheduled and no real payment was collected. You can request another session.",
        deadline: null,
      };

    case "CANCELLED":
      return {
        tone: "danger",
        title: "Booking cancelled",
        description:
          "This booking was cancelled and the slot has been released. It is no longer scheduled. You can request another session from the expert's profile.",
        deadline: null,
      };

    case "COMPLETED_PENDING_FEEDBACK":
      return {
        tone: "warning",
        title: asExpert
          ? "Feedback required"
          : "Interview complete — feedback pending",
        description: asExpert
          ? "The interview has ended. Submit the evaluation so the candidate receives their report."
          : "The interview has ended. Your feedback report appears here after the expert submits the evaluation.",
        deadline: null,
      };

    case "COMPLETED":
      return {
        tone: "success",
        title: "Interview complete",
        description: asExpert
          ? "The evaluation is submitted. The candidate's rating, when given, appears with the feedback report."
          : "The interview and feedback are complete. Your report is available on this page.",
        deadline: null,
      };
  }
}

export type CandidateBookingView =
  "all" | "awaiting" | "payment" | "upcoming" | "past";

const pastStatuses = new Set<Booking["status"]>([
  "DECLINED",
  "EXPIRED",
  "CANCELLED",
  "COMPLETED_PENDING_FEEDBACK",
  "COMPLETED",
]);

export function parseCandidateBookingView(
  value: string | undefined,
): CandidateBookingView {
  return value === "awaiting" ||
    value === "payment" ||
    value === "upcoming" ||
    value === "past"
    ? value
    : "all";
}

export function candidateBookingViewHref(view: CandidateBookingView) {
  return view === "all" ? "/bookings" : `/bookings?view=${view}`;
}

export function candidateBookingViewCounts(bookings: Booking[]) {
  return {
    all: bookings.length,
    awaiting: bookings.filter(
      (booking) => booking.status === "PENDING_EXPERT_APPROVAL",
    ).length,
    payment: bookings.filter(
      (booking) => booking.status === "APPROVED_PENDING_PAYMENT",
    ).length,
    upcoming: bookings.filter(
      (booking) =>
        booking.status === "CONFIRMED" || booking.status === "IN_PROGRESS",
    ).length,
    past: bookings.filter((booking) => pastStatuses.has(booking.status)).length,
  };
}

/**
 * Filters the candidate's booking history for one view. Awaiting and payment
 * views sort by the deadline that needs action; upcoming sessions sort soonest
 * first; history keeps the API's newest-first order.
 */
export function filterCandidateBookings(
  bookings: Booking[],
  view: CandidateBookingView,
) {
  const filtered = bookings.filter((booking) => {
    if (view === "awaiting") {
      return booking.status === "PENDING_EXPERT_APPROVAL";
    }

    if (view === "payment") {
      return booking.status === "APPROVED_PENDING_PAYMENT";
    }

    if (view === "upcoming") {
      return booking.status === "CONFIRMED" || booking.status === "IN_PROGRESS";
    }

    if (view === "past") {
      return pastStatuses.has(booking.status);
    }

    return true;
  });

  if (view === "awaiting") {
    return [...filtered].sort(
      (left, right) =>
        new Date(left.expertResponseDeadline).getTime() -
        new Date(right.expertResponseDeadline).getTime(),
    );
  }

  if (view === "payment") {
    return [...filtered].sort(
      (left, right) =>
        new Date(left.paymentDeadline ?? 0).getTime() -
        new Date(right.paymentDeadline ?? 0).getTime(),
    );
  }

  if (view === "upcoming") {
    return [...filtered].sort(
      (left, right) =>
        new Date(left.startsAt).getTime() - new Date(right.startsAt).getTime(),
    );
  }

  return filtered;
}
