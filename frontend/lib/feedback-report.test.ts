import { describe, expect, it } from "vitest";

import {
  criterionAverageLabel,
  formatScore,
  scoreBandLabel,
  scorePercent,
} from "./feedback-report";

describe("scoreBandLabel", () => {
  it("describes whole and decimal scores with the same bands as the form", () => {
    expect(scoreBandLabel(5)).toBe("Excellent");
    expect(scoreBandLabel(4.5)).toBe("Excellent");
    expect(scoreBandLabel(4)).toBe("Strong");
    expect(scoreBandLabel(2.6)).toBe("Meets expectations");
    expect(scoreBandLabel(1.5)).toBe("Developing");
    expect(scoreBandLabel(1)).toBe("Needs significant work");
  });

  it("returns no label when there is no score", () => {
    expect(scoreBandLabel(null)).toBeNull();
    expect(scoreBandLabel(undefined)).toBeNull();
    expect(scoreBandLabel(Number.NaN)).toBeNull();
  });
});

describe("scorePercent", () => {
  it("scales a five-point score to a bar width and clamps out-of-range input", () => {
    expect(scorePercent(5)).toBe(100);
    expect(scorePercent(3)).toBe(60);
    expect(scorePercent(0)).toBe(0);
    expect(scorePercent(-2)).toBe(0);
    expect(scorePercent(8)).toBe(100);
  });
});

describe("formatScore", () => {
  it("shows one decimal place and a dash for a missing average", () => {
    expect(formatScore(4.5)).toBe("4.5");
    expect(formatScore(5)).toBe("5.0");
    expect(formatScore(null)).toBe("—");
  });
});

describe("criterionAverageLabel", () => {
  it("pluralises the criterion count", () => {
    expect(criterionAverageLabel(1)).toBe("1 criterion");
    expect(criterionAverageLabel(4)).toBe("4 criteria");
  });
});
