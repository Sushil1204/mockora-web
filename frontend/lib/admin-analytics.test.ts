import { describe, expect, it } from "vitest";

import {
  completionRate,
  eligiblePayoutCount,
  feedbackReportCoverage,
  formatRate,
  payoutTotalsByStatus,
} from "./admin-analytics";

describe("completionRate", () => {
  it("returns a one-decimal percentage of completed bookings", () => {
    expect(completionRate(18, 24)).toBe(75);
    expect(completionRate(1, 3)).toBe(33.3);
  });

  it("returns null when there are no bookings to measure", () => {
    expect(completionRate(0, 0)).toBeNull();
  });
});

describe("feedbackReportCoverage", () => {
  it("reports the share of completed interviews with a feedback report", () => {
    expect(feedbackReportCoverage(9, 12)).toBe(75);
  });

  it("caps coverage at 100% and skips empty cohorts", () => {
    expect(feedbackReportCoverage(14, 12)).toBe(100);
    expect(feedbackReportCoverage(3, 0)).toBeNull();
  });
});

describe("formatRate", () => {
  it("keeps whole numbers tidy and labels missing data", () => {
    expect(formatRate(75)).toBe("75%");
    expect(formatRate(33.3)).toBe("33.3%");
    expect(formatRate(null)).toBe("—");
  });
});

describe("payoutTotalsByStatus", () => {
  it("groups counts by status and preserves per-currency amounts", () => {
    const totals = payoutTotalsByStatus([
      { status: "PAID", currency: "INR", amount: 5200, count: 2 },
      { status: "ELIGIBLE", currency: "INR", amount: 2600, count: 1 },
      { status: "ELIGIBLE", currency: "USD", amount: 40, count: 1 },
      { status: "FAILED", currency: "INR", amount: 900, count: 1 },
    ]);

    expect(totals.map((entry) => entry.status)).toEqual([
      "ELIGIBLE",
      "PAID",
      "FAILED",
    ]);
    expect(totals[0]).toEqual({
      status: "ELIGIBLE",
      count: 2,
      byCurrency: [
        { currency: "INR", amount: 2600, count: 1 },
        { currency: "USD", amount: 40, count: 1 },
      ],
    });
    expect(totals[1].count).toBe(2);
  });

  it("omits statuses with no ledger entries", () => {
    const totals = payoutTotalsByStatus([
      { status: "PENDING", currency: "INR", amount: 500, count: 1 },
    ]);

    expect(totals).toHaveLength(1);
    expect(totals[0].status).toBe("PENDING");
  });
});

describe("eligiblePayoutCount", () => {
  it("sums eligible entries across currencies", () => {
    expect(
      eligiblePayoutCount([
        { status: "ELIGIBLE", currency: "INR", amount: 2600, count: 1 },
        { status: "ELIGIBLE", currency: "USD", amount: 40, count: 2 },
        { status: "PAID", currency: "INR", amount: 900, count: 3 },
      ]),
    ).toBe(3);
  });
});
