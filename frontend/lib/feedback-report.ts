export const SCORE_MAX = 5;

export const scoreOptionLabels: Record<number, string> = {
  1: "Needs significant work",
  2: "Developing",
  3: "Meets expectations",
  4: "Strong",
  5: "Excellent",
};

const scoreBands: Array<{ min: number; label: string }> = [
  { min: 4.5, label: "Excellent" },
  { min: 3.5, label: "Strong" },
  { min: 2.5, label: "Meets expectations" },
  { min: 1.5, label: "Developing" },
  { min: 0, label: "Needs significant work" },
];

/**
 * Turns a numeric score into plain-language context, so no score is shown on
 * its own. Returns null when the report has no average to describe.
 */
export function scoreBandLabel(
  score: number | null | undefined,
): string | null {
  if (score === null || score === undefined || Number.isNaN(score)) {
    return null;
  }

  const band = scoreBands.find((entry) => score >= entry.min);
  return band?.label ?? null;
}

export function scorePercent(score: number): number {
  if (Number.isNaN(score)) {
    return 0;
  }

  return Math.min(100, Math.max(0, Math.round((score / SCORE_MAX) * 100)));
}

export function formatScore(score: number | null): string {
  return score === null ? "—" : score.toFixed(1);
}

export function criterionAverageLabel(count: number): string {
  return count === 1 ? "1 criterion" : `${count} criteria`;
}
