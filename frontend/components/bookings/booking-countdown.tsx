"use client";

import { useSyncExternalStore } from "react";
import { Clock3 } from "lucide-react";

import { cn } from "@/lib/cn";
import { formatRemainingTime } from "@/lib/booking-journey";
import { formatBookingDateTime } from "@/lib/labels";

const TICK_MS = 30_000;

function subscribeToClock(onTick: () => void) {
  const timer = window.setInterval(onTick, TICK_MS);

  return () => window.clearInterval(timer);
}

function getClockTick() {
  return Math.floor(Date.now() / TICK_MS);
}

/**
 * Live display of the time left before a server-provided deadline. It ticks
 * every 30 seconds for display only: actions still go to the API, which owns
 * the real deadline, and the server snapshot stays static so hydration does not
 * depend on the machine clock.
 */
export function BookingCountdown({
  deadline,
  label,
  className,
}: {
  deadline: string;
  label: string;
  className?: string;
}) {
  const tick = useSyncExternalStore(subscribeToClock, getClockTick, () => null);
  const remaining =
    tick === null ? null : formatRemainingTime(deadline, tick * TICK_MS);

  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-medium",
        className,
      )}
    >
      <Clock3 aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
      <span>{label}:</span>
      <time dateTime={deadline}>{formatBookingDateTime(deadline)}</time>
      {remaining !== null ? (
        <span
          aria-live="off"
          className="rounded-full bg-white/70 px-2 py-0.5 font-semibold tabular-nums"
        >
          {remaining}
        </span>
      ) : tick !== null ? (
        <span className="rounded-full bg-white/70 px-2 py-0.5 font-semibold">
          Deadline passed
        </span>
      ) : null}
    </p>
  );
}
