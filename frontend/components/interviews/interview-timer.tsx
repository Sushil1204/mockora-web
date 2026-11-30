"use client";

import { useSyncExternalStore } from "react";
import { Timer } from "lucide-react";

import { cn } from "@/lib/cn";
import { elapsedSince, formatInterviewElapsed } from "@/lib/interview-room";

const TICK_MS = 1_000;

function subscribeToClock(onTick: () => void) {
  const timer = window.setInterval(onTick, TICK_MS);

  return () => window.clearInterval(timer);
}

function getClockTick() {
  return Math.floor(Date.now() / TICK_MS);
}

/**
 * Elapsed time for the live session. This is a display aid only: the server
 * owns the join window and session lifecycle, and the timer never enables or
 * disables a control. It renders statically on the server so hydration does not
 * depend on the machine clock.
 */
export function InterviewTimer({
  startedAt,
  scheduledStartsAt,
  className,
}: {
  startedAt: string | null;
  scheduledStartsAt: string;
  className?: string;
}) {
  const tick = useSyncExternalStore(subscribeToClock, getClockTick, () => null);
  const elapsed =
    tick === null
      ? null
      : elapsedSince(startedAt ?? scheduledStartsAt, tick * TICK_MS);

  return (
    <p
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-medium text-stone-300",
        className,
      )}
    >
      <Timer aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
      <span className="text-stone-400">Elapsed</span>
      <span
        aria-live="off"
        className="tabular-nums text-white"
        aria-label={
          elapsed === null
            ? undefined
            : `${formatInterviewElapsed(elapsed)} elapsed`
        }
      >
        {elapsed === null ? "--:--" : formatInterviewElapsed(elapsed)}
      </span>
    </p>
  );
}
