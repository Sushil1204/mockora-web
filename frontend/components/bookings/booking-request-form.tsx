"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { CalendarClock } from "lucide-react";

import { Alert } from "@/components/ui/feedback";
import { Button, buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ApiError, apiRequest } from "@/lib/api";
import {
  availabilityDayKey,
  formatAvailabilityDay,
  formatAvailabilityTime,
  groupAvailabilitySlots,
  slotDurationMinutes,
  summarizeAvailability,
} from "@/lib/expert-availability";
import { APP_TIME_ZONE_LABEL } from "@/lib/labels";
import type { BookingResponse, PublicAvailability } from "@/lib/types";

export function BookingRequestForm({
  expertProfileId,
  expertName,
  availability,
}: {
  expertProfileId: string;
  expertName: string;
  availability: PublicAvailability;
}) {
  const router = useRouter();
  const idempotencyKey = useRef<string | null>(null);
  const [selectedStartsAt, setSelectedStartsAt] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const groups = groupAvailabilitySlots(availability.slots);
  const summary = summarizeAvailability(availability);

  const selectedSlot = availability.slots.find(
    (slot) => slot.startsAt === selectedStartsAt,
  );
  const selectedDuration = selectedSlot
    ? slotDurationMinutes(selectedSlot)
    : null;

  async function requestBooking() {
    if (!selectedStartsAt || submitting) {
      return;
    }

    setSubmitting(true);
    setError(null);

    if (!idempotencyKey.current) {
      idempotencyKey.current = crypto.randomUUID();
    }

    try {
      const response = await apiRequest<BookingResponse>("/bookings", {
        method: "POST",
        headers: { "Idempotency-Key": idempotencyKey.current },
        body: JSON.stringify({ expertProfileId, startsAt: selectedStartsAt }),
      });

      router.push(`/bookings/${response.booking.id}?created=1`);
    } catch (requestError) {
      if (
        requestError instanceof ApiError &&
        requestError.code === "SLOT_UNAVAILABLE"
      ) {
        idempotencyKey.current = null;
        setSelectedStartsAt(null);
        setError(
          "That time was just taken. Refresh the page to see the latest availability.",
        );
      } else if (
        requestError instanceof ApiError &&
        requestError.code === "SELF_BOOKING_NOT_ALLOWED"
      ) {
        idempotencyKey.current = null;
        setSelectedStartsAt(null);
        setError("You cannot request a mock interview with yourself.");
      } else {
        setError(
          requestError instanceof ApiError
            ? requestError.message
            : "We could not send your request. Check your connection and try again.",
        );
      }

      setSubmitting(false);
    }
  }

  return (
    <Card id="request-booking" className="p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-primary-50 text-primary-700">
          <CalendarClock aria-hidden="true" className="h-4 w-4" />
        </span>
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Request a mock interview
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            Choose an open time with {expertName}. Your request is not confirmed
            until the expert approves it and payment succeeds.
          </p>
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted">
        {summary.slotCount > 0
          ? `${summary.slotCount} open ${
              summary.slotCount === 1 ? "time" : "times"
            } across ${summary.dayCount} ${
              summary.dayCount === 1 ? "day" : "days"
            }. `
          : ""}
        Times are shown in Indian Standard Time ({APP_TIME_ZONE_LABEL}) and
        require at least {availability.minimumNoticeMinutes / 60} hours&apos;
        notice. No payment is taken when you send the request.
      </p>

      {groups.length === 0 ? (
        <p className="mt-4 rounded-control border border-dashed border-border px-4 py-3 text-sm text-muted">
          No open times in the next two weeks. Check back soon, or view another
          expert.
        </p>
      ) : (
        <div className="mt-5 max-h-[28rem] space-y-4 overflow-y-auto overscroll-contain pr-1">
          {groups.map(({ key, slots }) => (
            <fieldset key={key}>
              <legend className="text-xs font-semibold text-muted">
                {formatAvailabilityDay(key)}
              </legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {slots.map((slot) => {
                  const selected = selectedStartsAt === slot.startsAt;

                  return (
                    <button
                      key={slot.startsAt}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setSelectedStartsAt(slot.startsAt);
                        setError(null);
                      }}
                      className={buttonClasses({
                        variant: selected ? "primary" : "subtle",
                        size: "sm",
                        className:
                          "h-11 min-w-16 border-primary-200 px-3 text-xs",
                      })}
                    >
                      {formatAvailabilityTime(slot.startsAt)}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
      )}

      {selectedSlot ? (
        <div className="mt-5 rounded-control border border-primary-200 bg-primary-50 px-4 py-3 text-sm">
          <p className="font-semibold text-foreground">
            {formatAvailabilityDay(availabilityDayKey(selectedSlot.startsAt))}{" "}
            at {formatAvailabilityTime(selectedSlot.startsAt)}
          </p>
          <p className="mt-0.5 text-xs text-muted">
            {selectedDuration} minutes · {APP_TIME_ZONE_LABEL}
          </p>
          <p className="mt-1 text-xs text-muted">
            Sending the request holds this time while the expert responds.
          </p>
        </div>
      ) : null}

      <div aria-live="polite">
        {error ? (
          <Alert variant="danger" className="mt-4">
            {error}
          </Alert>
        ) : null}
      </div>

      <Button
        type="button"
        onClick={requestBooking}
        disabled={!selectedStartsAt}
        loading={submitting}
        className="mt-5 w-full"
      >
        {submitting ? "Sending request…" : "Request booking"}
      </Button>

      <Link
        href="/experts"
        className={buttonClasses({
          variant: "secondary",
          className: "mt-3 w-full",
        })}
      >
        Browse other experts
      </Link>
    </Card>
  );
}
