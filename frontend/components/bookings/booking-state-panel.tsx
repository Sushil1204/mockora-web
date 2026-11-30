import { Alert } from "@/components/ui/feedback";
import {
  bookingStateSummary,
  type BookingPerspective,
} from "@/lib/booking-journey";
import { formatBookingDateTime } from "@/lib/labels";
import type { Booking } from "@/lib/types";

import { BookingCountdown } from "./booking-countdown";

/**
 * One consistent status panel for every booking state, including the states
 * that need no action. Copy comes from `bookingStateSummary` so the list, the
 * detail page, and notifications describe the same rules.
 */
export function BookingStatePanel({
  booking,
  perspective,
}: {
  booking: Booking;
  perspective: BookingPerspective;
}) {
  const summary = bookingStateSummary(booking, perspective);

  return (
    <Alert variant={summary.tone} title={summary.title}>
      <p className="text-sm leading-relaxed">{summary.description}</p>
      {summary.deadline ? (
        <BookingCountdown
          deadline={summary.deadline.at}
          label={summary.deadline.label}
          className="mt-2"
        />
      ) : null}
      {booking.status === "CANCELLED" && booking.cancelledAt ? (
        <p className="mt-2 text-xs leading-relaxed">
          Cancelled {formatBookingDateTime(booking.cancelledAt)}.
        </p>
      ) : null}
      {booking.status === "CONFIRMED" && booking.confirmedAt ? (
        <p className="mt-2 text-xs leading-relaxed">
          Confirmed {formatBookingDateTime(booking.confirmedAt)}.
        </p>
      ) : null}
    </Alert>
  );
}
