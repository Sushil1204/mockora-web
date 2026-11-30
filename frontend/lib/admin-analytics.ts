import type { AdminAnalytics, AdminPayoutStatus } from "./types";

export type PayoutStatusTotal = {
  status: AdminPayoutStatus;
  count: number;
  byCurrency: Array<{ currency: string; amount: number; count: number }>;
};

const payoutStatusOrder: AdminPayoutStatus[] = [
  "ELIGIBLE",
  "PENDING",
  "PROCESSING",
  "PAID",
  "FAILED",
  "REVERSED",
];

function toRate(value: number): number {
  return Math.round(value * 1000) / 10;
}

/** Share of all bookings that reached the COMPLETED status. */
export function completionRate(
  completed: number,
  total: number,
): number | null {
  if (total <= 0) {
    return null;
  }

  return toRate(completed / total);
}

/**
 * Share of completed interviews that produced a feedback report. Reports can
 * never exceed completions, so the value is capped at 100%.
 */
export function feedbackReportCoverage(
  reports: number,
  completed: number,
): number | null {
  if (completed <= 0) {
    return null;
  }

  return Math.min(100, toRate(reports / completed));
}

export function formatRate(rate: number | null): string {
  if (rate === null) {
    return "—";
  }

  return `${Number.isInteger(rate) ? rate : rate.toFixed(1)}%`;
}

/**
 * Groups ledger totals by status so amounts are never summed across
 * currencies. Statuses without entries are omitted.
 */
export function payoutTotalsByStatus(
  payouts: AdminAnalytics["payouts"],
): PayoutStatusTotal[] {
  return payoutStatusOrder.flatMap((status) => {
    const entries = payouts.filter((payout) => payout.status === status);

    if (entries.length === 0) {
      return [];
    }

    return [
      {
        status,
        count: entries.reduce((sum, entry) => sum + entry.count, 0),
        byCurrency: entries.map((entry) => ({
          currency: entry.currency,
          amount: entry.amount,
          count: entry.count,
        })),
      },
    ];
  });
}

export function eligiblePayoutCount(
  payouts: AdminAnalytics["payouts"],
): number {
  return payouts
    .filter((payout) => payout.status === "ELIGIBLE")
    .reduce((sum, payout) => sum + payout.count, 0);
}
