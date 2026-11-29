import type { InterviewState } from "./types";

/**
 * The interview timer is presentation-only. It measures from the session start
 * recorded by the API, or from the scheduled start when the session has not
 * been marked as started yet. It never opens, closes, or extends a room.
 */
export function interviewElapsedMs(
  interview: Pick<InterviewState, "startedAt" | "booking">,
  nowMs: number,
): number {
  return elapsedSince(interview.startedAt ?? interview.booking.startsAt, nowMs);
}

export function elapsedSince(startIso: string, nowMs: number): number {
  const start = Date.parse(startIso);

  if (Number.isNaN(start)) {
    return 0;
  }

  return Math.max(0, nowMs - start);
}

export function formatInterviewElapsed(elapsedMs: number): string {
  const totalSeconds = Math.max(0, Math.floor(elapsedMs / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }

  return `${pad(minutes)}:${pad(seconds)}`;
}

export function interviewDurationMinutes(
  interview: Pick<InterviewState, "booking">,
): number {
  const startsAt = Date.parse(interview.booking.startsAt);
  const endsAt = Date.parse(interview.booking.endsAt);

  if (Number.isNaN(startsAt) || Number.isNaN(endsAt)) {
    return 0;
  }

  return Math.max(0, Math.round((endsAt - startsAt) / 60_000));
}

/** Why the server says the room cannot be entered, in plain language. */
export function interviewUnavailableMessage(
  interview: InterviewState,
  formatDateTime: (value: string) => string,
): string {
  switch (interview.unavailableReason) {
    case "NOT_CONFIGURED":
      return "Video interviews are not configured for this environment. Ask the administrator to set the Stream API key and secret.";
    case "NOT_CONFIRMED":
      return "This booking is not confirmed. The interview room becomes available after payment succeeds.";
    case "NOT_OPEN":
      return `The room opens at ${formatDateTime(
        interview.joinWindow.opensAt,
      )} and closes at ${formatDateTime(interview.joinWindow.closesAt)}.`;
    case "WINDOW_CLOSED":
      return `The join window closed at ${formatDateTime(
        interview.joinWindow.closesAt,
      )}.`;
    case "ENDED":
      return "This interview session has ended.";
    default:
      return "The interview room is not available right now.";
  }
}

function pad(value: number): string {
  return value.toString().padStart(2, "0");
}
