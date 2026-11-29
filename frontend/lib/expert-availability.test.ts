import { describe, expect, it } from "vitest";

import {
  availabilityDayKey,
  formatAvailabilityDay,
  formatAvailabilityTime,
  groupAvailabilitySlots,
  slotDurationMinutes,
  summarizeAvailability,
} from "@/lib/expert-availability";

// 03:30 UTC is 09:00 in the platform timezone (Asia/Kolkata).
const morning = {
  startsAt: "2026-12-01T03:30:00.000Z",
  endsAt: "2026-12-01T04:30:00.000Z",
};
const afternoon = {
  startsAt: "2026-12-01T08:30:00.000Z",
  endsAt: "2026-12-01T09:15:00.000Z",
};
const nextDay = {
  startsAt: "2026-12-02T03:30:00.000Z",
  endsAt: "2026-12-02T04:30:00.000Z",
};

describe("expert availability helpers", () => {
  it("buckets slots by the platform calendar day", () => {
    expect(availabilityDayKey(morning.startsAt)).toBe("2026-12-01");
    expect(availabilityDayKey(nextDay.startsAt)).toBe("2026-12-02");

    const groups = groupAvailabilitySlots([morning, nextDay, afternoon]);
    expect(groups.map((group) => group.key)).toEqual([
      "2026-12-01",
      "2026-12-02",
    ]);
    expect(groups[0].slots).toEqual([morning, afternoon]);
    expect(groups[1].slots).toEqual([nextDay]);
  });

  it("formats days and times for the platform timezone", () => {
    expect(formatAvailabilityDay("2026-12-01")).toBe("Tuesday, Dec 1");
    expect(formatAvailabilityTime(morning.startsAt)).toBe("9:00 AM");
  });

  it("measures slot length and summarizes open time", () => {
    expect(slotDurationMinutes(morning)).toBe(60);
    expect(slotDurationMinutes(afternoon)).toBe(45);

    expect(
      summarizeAvailability({ slots: [morning, afternoon, nextDay] }),
    ).toEqual({
      dayCount: 2,
      slotCount: 3,
      firstDayKey: "2026-12-01",
    });

    expect(summarizeAvailability({ slots: [] })).toEqual({
      dayCount: 0,
      slotCount: 0,
      firstDayKey: null,
    });
  });
});
