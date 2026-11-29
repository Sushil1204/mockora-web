import { describe, expect, it } from "vitest";

import {
  expertBookingViewHref,
  filterExpertBookings,
  nextExpertSession,
  parseExpertBookingView,
  summarizeExpertBookings,
} from "@/lib/expert-overview";
import type { Booking } from "@/lib/types";

const now = new Date("2026-12-01T10:00:00.000Z");

function makeBooking(overrides: Partial<Booking> & { id: string }): Booking {
  return {
    status: "CONFIRMED",
    startsAt: "2026-12-02T10:00:00.000Z",
    endsAt: "2026-12-02T11:00:00.000Z",
    timezone: "Asia/Kolkata",
    durationMinutes: 60,
    priceAmount: 2500,
    currency: "INR",
    expertPayoutAmount: 2000,
    platformAmount: 500,
    expertResponseDeadline: "2026-12-01T12:00:00.000Z",
    paymentDeadline: null,
    confirmedAt: "2026-12-01T09:00:00.000Z",
    cancelledAt: null,
    completedAt: null,
    createdAt: "2026-12-01T08:00:00.000Z",
    updatedAt: "2026-12-01T09:00:00.000Z",
    viewer: { isCandidate: false, isExpert: true },
    expert: {
      id: "expert-1",
      name: "Expert One",
      avatarUrl: null,
      professionalHeadline: "Staff engineer",
      timezone: "Asia/Kolkata",
    },
    candidate: {
      id: "candidate-1",
      name: "Candidate One",
      avatarUrl: null,
    },
    reservation: null,
    history: [],
    ...overrides,
    id: overrides.id,
  };
}

describe("expert booking views", () => {
  it("parses only the known views and builds filter-preserving hrefs", () => {
    expect(parseExpertBookingView("awaiting")).toBe("awaiting");
    expect(parseExpertBookingView("upcoming")).toBe("upcoming");
    expect(parseExpertBookingView("completed")).toBe("completed");
    expect(parseExpertBookingView("nonsense")).toBe("all");
    expect(parseExpertBookingView(undefined)).toBe("all");

    expect(expertBookingViewHref("all")).toBe("/workspace/expert/bookings");
    expect(expertBookingViewHref("completed")).toBe(
      "/workspace/expert/bookings?view=completed",
    );
  });

  it("orders awaiting requests by the response deadline", () => {
    const later = makeBooking({
      id: "later",
      status: "PENDING_EXPERT_APPROVAL",
      expertResponseDeadline: "2026-12-01T12:00:00.000Z",
    });
    const sooner = makeBooking({
      id: "sooner",
      status: "PENDING_EXPERT_APPROVAL",
      expertResponseDeadline: "2026-12-01T11:00:00.000Z",
    });
    const confirmed = makeBooking({ id: "confirmed" });

    expect(
      filterExpertBookings([later, confirmed, sooner], "awaiting").map(
        (booking) => booking.id,
      ),
    ).toEqual(["sooner", "later"]);
  });

  it("shows confirmed and in-progress sessions soonest first", () => {
    const later = makeBooking({
      id: "later",
      startsAt: "2026-12-04T10:00:00.000Z",
      endsAt: "2026-12-04T11:00:00.000Z",
    });
    const sooner = makeBooking({
      id: "sooner",
      startsAt: "2026-12-02T10:00:00.000Z",
      endsAt: "2026-12-02T11:00:00.000Z",
    });
    const inProgress = makeBooking({
      id: "in-progress",
      status: "IN_PROGRESS",
      startsAt: "2026-12-01T09:30:00.000Z",
      endsAt: "2026-12-01T10:30:00.000Z",
    });
    const pending = makeBooking({
      id: "pending",
      status: "PENDING_EXPERT_APPROVAL",
    });

    expect(
      filterExpertBookings(
        [later, pending, sooner, inProgress],
        "upcoming",
      ).map((booking) => booking.id),
    ).toEqual(["in-progress", "sooner", "later"]);
  });

  it("shows finished interviews most recent first", () => {
    const older = makeBooking({
      id: "older",
      status: "COMPLETED",
      startsAt: "2026-11-20T10:00:00.000Z",
    });
    const newer = makeBooking({
      id: "newer",
      status: "COMPLETED_PENDING_FEEDBACK",
      startsAt: "2026-11-25T10:00:00.000Z",
    });
    const upcoming = makeBooking({ id: "upcoming" });

    expect(
      filterExpertBookings([older, upcoming, newer], "completed").map(
        (booking) => booking.id,
      ),
    ).toEqual(["newer", "older"]);
  });

  it("counts real states and groups recorded payouts by currency", () => {
    const bookings = [
      makeBooking({
        id: "awaiting",
        status: "PENDING_EXPERT_APPROVAL",
        expertPayoutAmount: null,
      }),
      makeBooking({ id: "confirmed", expertPayoutAmount: 2000 }),
      makeBooking({
        id: "in-progress",
        status: "IN_PROGRESS",
        expertPayoutAmount: 1500,
      }),
      makeBooking({
        id: "feedback",
        status: "COMPLETED_PENDING_FEEDBACK",
        expertPayoutAmount: 1000,
      }),
      makeBooking({
        id: "completed",
        status: "COMPLETED",
        expertPayoutAmount: 800,
        currency: "USD",
      }),
      makeBooking({
        id: "declined",
        status: "DECLINED",
        expertPayoutAmount: null,
      }),
    ];

    const summary = summarizeExpertBookings(bookings);

    expect(summary.awaiting).toBe(1);
    expect(summary.upcoming).toBe(2);
    expect(summary.completed).toBe(2);
    expect(summary.feedbackPending).toBe(1);
    expect(summary.total).toBe(6);
    expect(summary.payouts).toEqual([
      { currency: "INR", amount: 4500 },
      { currency: "USD", amount: 800 },
    ]);
  });

  it("returns the next session that has not ended", () => {
    const ended = makeBooking({
      id: "ended",
      startsAt: "2026-12-01T08:00:00.000Z",
      endsAt: "2026-12-01T09:00:00.000Z",
    });
    const next = makeBooking({
      id: "next",
      startsAt: "2026-12-01T12:00:00.000Z",
      endsAt: "2026-12-01T13:00:00.000Z",
    });

    expect(nextExpertSession([ended, next], now)?.id).toBe("next");
    expect(
      nextExpertSession(
        [
          ended,
          makeBooking({ id: "pending", status: "PENDING_EXPERT_APPROVAL" }),
        ],
        now,
      ),
    ).toBeNull();
  });
});
