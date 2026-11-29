import { describe, expect, it } from "vitest";

import type { InterviewState } from "./types";
import {
  formatInterviewElapsed,
  interviewDurationMinutes,
  interviewElapsedMs,
  interviewUnavailableMessage,
} from "./interview-room";

const interview: InterviewState = {
  provider: "STREAM_VIDEO",
  sessionName: "booking-1",
  status: "READY",
  startedAt: "2026-12-01T10:00:00.000Z",
  endedAt: null,
  configured: true,
  canJoin: true,
  unavailableReason: null,
  joinWindow: {
    opensAt: "2026-12-01T09:55:00.000Z",
    closesAt: "2026-12-01T10:15:00.000Z",
  },
  booking: {
    id: "booking-1",
    status: "CONFIRMED",
    startsAt: "2026-12-01T10:00:00.000Z",
    endsAt: "2026-12-01T10:45:00.000Z",
    timezone: "UTC",
  },
};

const format = (value: string) => `at ${value}`;

describe("interviewElapsedMs", () => {
  it("measures from the recorded session start", () => {
    expect(
      interviewElapsedMs(interview, Date.parse("2026-12-01T10:01:30.000Z")),
    ).toBe(90_000);
  });

  it("falls back to the scheduled start before the session starts", () => {
    expect(
      interviewElapsedMs(
        { ...interview, startedAt: null },
        Date.parse("2026-12-01T10:02:00.000Z"),
      ),
    ).toBe(120_000);
  });

  it("never reports negative time before the scheduled start", () => {
    expect(
      interviewElapsedMs(
        { ...interview, startedAt: null },
        Date.parse("2026-12-01T09:58:00.000Z"),
      ),
    ).toBe(0);
  });

  it("returns zero for an unparseable start", () => {
    expect(
      interviewElapsedMs(
        { ...interview, startedAt: "not-a-date" },
        Date.parse("2026-12-01T10:00:00.000Z"),
      ),
    ).toBe(0);
  });
});

describe("formatInterviewElapsed", () => {
  it("formats minutes and seconds", () => {
    expect(formatInterviewElapsed(0)).toBe("00:00");
    expect(formatInterviewElapsed(65_000)).toBe("01:05");
    expect(formatInterviewElapsed(59 * 60_000 + 59_000)).toBe("59:59");
  });

  it("adds hours for long sessions", () => {
    expect(formatInterviewElapsed(3_600_000)).toBe("1:00:00");
    expect(formatInterviewElapsed(3_725_000)).toBe("1:02:05");
  });

  it("clamps negative values", () => {
    expect(formatInterviewElapsed(-5_000)).toBe("00:00");
  });
});

describe("interviewDurationMinutes", () => {
  it("derives the scheduled duration from the booking window", () => {
    expect(interviewDurationMinutes(interview)).toBe(45);
  });
});

describe("interviewUnavailableMessage", () => {
  it("explains each server reason in plain language", () => {
    expect(
      interviewUnavailableMessage(
        { ...interview, canJoin: false, unavailableReason: "NOT_CONFIGURED" },
        format,
      ),
    ).toContain("not configured");

    expect(
      interviewUnavailableMessage(
        { ...interview, canJoin: false, unavailableReason: "NOT_CONFIRMED" },
        format,
      ),
    ).toContain("not confirmed");

    expect(
      interviewUnavailableMessage(
        { ...interview, canJoin: false, unavailableReason: "NOT_OPEN" },
        format,
      ),
    ).toBe(
      "The room opens at at 2026-12-01T09:55:00.000Z and closes at at 2026-12-01T10:15:00.000Z.",
    );

    expect(
      interviewUnavailableMessage(
        { ...interview, canJoin: false, unavailableReason: "WINDOW_CLOSED" },
        format,
      ),
    ).toContain("join window closed");

    expect(
      interviewUnavailableMessage(
        { ...interview, canJoin: false, unavailableReason: "ENDED" },
        format,
      ),
    ).toContain("has ended");
  });

  it("falls back to a neutral message without a reason", () => {
    expect(interviewUnavailableMessage(interview, format)).toContain(
      "not available right now",
    );
  });
});
