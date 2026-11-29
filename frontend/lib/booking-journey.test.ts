import { describe, expect, it } from "vitest";

import type { Booking } from "./types";

import {
  bookingDeadline,
  bookingStateSummary,
  candidateBookingViewCounts,
  filterCandidateBookings,
  formatRemainingTime,
  parseCandidateBookingView,
} from "./booking-journey";

const baseBooking: Booking = {
  id: "booking-1",
  status: "PENDING_EXPERT_APPROVAL",
  startsAt: "2026-12-01T10:00:00.000Z",
  endsAt: "2026-12-01T10:45:00.000Z",
  timezone: "UTC",
  durationMinutes: 45,
  priceAmount: 100,
  currency: "USD",
  expertPayoutAmount: 80,
  platformAmount: 20,
  expertResponseDeadline: "2026-12-01T09:00:00.000Z",
  paymentDeadline: null,
  confirmedAt: null,
  cancelledAt: null,
  completedAt: null,
  createdAt: "2026-11-23T10:00:00.000Z",
  updatedAt: "2026-11-23T10:00:00.000Z",
  viewer: { isCandidate: true, isExpert: false },
  expert: {
    id: "expert-1",
    name: "Chen Wei",
    avatarUrl: null,
    professionalHeadline: null,
    timezone: "UTC",
  },
  candidate: {
    id: "candidate-1",
    name: "Demo Candidate",
    avatarUrl: null,
  },
  reservation: null,
  history: [],
};

describe("bookingDeadline", () => {
  it("returns the expert response deadline while approval is pending", () => {
    expect(bookingDeadline(baseBooking)).toEqual({
      kind: "expert-response",
      at: "2026-12-01T09:00:00.000Z",
      label: "Expert response deadline",
    });
  });

  it("returns the payment deadline after approval", () => {
    expect(
      bookingDeadline({
        ...baseBooking,
        status: "APPROVED_PENDING_PAYMENT",
        paymentDeadline: "2026-12-01T10:30:00.000Z",
      }),
    ).toEqual({
      kind: "payment",
      at: "2026-12-01T10:30:00.000Z",
      label: "Payment deadline",
    });
  });

  it("returns null for statuses that are not waiting on a deadline", () => {
    expect(bookingDeadline({ ...baseBooking, status: "CONFIRMED" })).toBeNull();
    expect(bookingDeadline({ ...baseBooking, status: "CANCELLED" })).toBeNull();
  });
});

describe("formatRemainingTime", () => {
  it("formats hours and minutes remaining", () => {
    expect(
      formatRemainingTime(
        "2026-12-01T12:00:00.000Z",
        new Date("2026-12-01T10:00:00.000Z"),
      ),
    ).toBe("2h left");
    expect(
      formatRemainingTime(
        "2026-12-01T12:00:00.000Z",
        new Date("2026-12-01T10:30:00.000Z"),
      ),
    ).toBe("1h 30m left");
    expect(
      formatRemainingTime(
        "2026-12-01T12:00:00.000Z",
        new Date("2026-12-01T11:30:00.000Z"),
      ),
    ).toBe("30m left");
  });

  it("rounds up partial minutes and reports a passed deadline as null", () => {
    expect(
      formatRemainingTime(
        "2026-12-01T12:00:00.000Z",
        new Date("2026-12-01T11:59:01.000Z"),
      ),
    ).toBe("1m left");
    expect(
      formatRemainingTime(
        "2026-12-01T12:00:00.000Z",
        new Date("2026-12-01T12:00:00.000Z"),
      ),
    ).toBeNull();
  });
});

describe("bookingStateSummary", () => {
  it("explains the pending state from each perspective with its deadline", () => {
    const candidate = bookingStateSummary(baseBooking, "candidate");
    expect(candidate.title).toMatch(/waiting for the expert/i);
    expect(candidate.tone).toBe("warning");
    expect(candidate.deadline?.kind).toBe("expert-response");

    const expert = bookingStateSummary(baseBooking, "expert");
    expect(expert.title).toMatch(/needs your response/i);
  });

  it("uses the recorded reason when a request was declined", () => {
    const summary = bookingStateSummary(
      {
        ...baseBooking,
        status: "DECLINED",
        history: [
          {
            id: "history-1",
            fromStatus: "PENDING_EXPERT_APPROVAL",
            toStatus: "DECLINED",
            reason: "That time no longer works for me.",
            createdAt: "2026-11-23T11:00:00.000Z",
          },
        ],
      },
      "candidate",
    );

    expect(summary.title).toBe("Request declined");
    expect(summary.description).toBe("That time no longer works for me.");
    expect(summary.tone).toBe("danger");
  });

  it("explains expired and cancelled bookings without offering a next step the API lacks", () => {
    const expired = bookingStateSummary(
      { ...baseBooking, status: "EXPIRED" },
      "candidate",
    );
    expect(expired.title).toBe("Booking expired");
    expect(expired.description).toMatch(/slot was released/i);

    const cancelled = bookingStateSummary(
      {
        ...baseBooking,
        status: "CANCELLED",
        cancelledAt: "2026-11-24T10:00:00.000Z",
      },
      "candidate",
    );
    expect(cancelled.title).toBe("Booking cancelled");
    expect(cancelled.description).toMatch(/no longer scheduled/i);
    expect(cancelled.tone).toBe("danger");
  });
});

describe("candidate booking views", () => {
  const bookings: Booking[] = [
    {
      ...baseBooking,
      id: "pending-2",
      expertResponseDeadline: "2026-12-02T09:00:00.000Z",
    },
    baseBooking,
    {
      ...baseBooking,
      id: "payment",
      status: "APPROVED_PENDING_PAYMENT",
      paymentDeadline: "2026-12-01T10:30:00.000Z",
    },
    { ...baseBooking, id: "confirmed", status: "CONFIRMED" },
    { ...baseBooking, id: "declined", status: "DECLINED" },
    { ...baseBooking, id: "completed", status: "COMPLETED" },
  ];

  it("parses known views and falls back to all", () => {
    expect(parseCandidateBookingView("payment")).toBe("payment");
    expect(parseCandidateBookingView("unknown")).toBe("all");
    expect(parseCandidateBookingView(undefined)).toBe("all");
  });

  it("counts each view from the loaded records", () => {
    expect(candidateBookingViewCounts(bookings)).toEqual({
      all: 6,
      awaiting: 2,
      payment: 1,
      upcoming: 1,
      past: 2,
    });
  });

  it("filters by view and sorts the deadline-driven views first", () => {
    expect(
      filterCandidateBookings(bookings, "awaiting").map((b) => b.id),
    ).toEqual(["booking-1", "pending-2"]);
    expect(
      filterCandidateBookings(bookings, "payment").map((b) => b.id),
    ).toEqual(["payment"]);
    expect(
      filterCandidateBookings(bookings, "upcoming").map((b) => b.id),
    ).toEqual(["confirmed"]);
    expect(filterCandidateBookings(bookings, "past").map((b) => b.id)).toEqual([
      "declined",
      "completed",
    ]);
    expect(filterCandidateBookings(bookings, "all")).toHaveLength(6);
  });
});
