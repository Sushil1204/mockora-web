import { describe, expect, it } from "vitest";

import {
  activeExpertFilterChips,
  buildExpertQuery,
  expertsHref,
  readExpertFilterValues,
  withoutExpertFilter,
} from "@/lib/expert-discovery";
import type { ExpertFilters } from "@/lib/types";

const filters: ExpertFilters = {
  industries: [
    { id: "industry-1", name: "Fintech", slug: "fintech" },
    { id: "industry-2", name: "Healthcare", slug: "healthcare" },
  ],
  specializations: [
    { id: "spec-1", name: "Risk", slug: "risk", industryId: "industry-1" },
  ],
  interviewTypes: [
    { id: "type-1", name: "System design", slug: "system-design" },
  ],
  jobRoles: [
    {
      id: "role-1",
      name: "Backend engineer",
      slug: "backend-engineer",
      industryId: "industry-1",
    },
  ],
  experienceLevels: [{ id: "level-1", name: "Senior", sortOrder: 1 }],
  languages: [{ code: "en", name: "English" }],
};

describe("expert discovery filters", () => {
  it("reads shared filters, trims values, and caps the search term", () => {
    expect(
      readExpertFilterValues({
        q: `  ${"a".repeat(120)}  `,
        industryId: "industry-1",
        specializationId: ["spec-1", "spec-2"],
        language: "  ",
        page: "3",
      }),
    ).toEqual({
      q: "a".repeat(100),
      industryId: "industry-1",
      specializationId: "spec-1",
    });
  });

  it("serializes filters in a stable order and only adds later pages", () => {
    const values = {
      q: "fintech",
      language: "en",
      industryId: "industry-1",
    };

    expect(buildExpertQuery(values).toString()).toBe(
      "q=fintech&industryId=industry-1&language=en",
    );
    expect(buildExpertQuery(values, 1).toString()).toBe(
      "q=fintech&industryId=industry-1&language=en",
    );
    expect(buildExpertQuery(values, 4).toString()).toBe(
      "q=fintech&industryId=industry-1&language=en&page=4",
    );
    expect(expertsHref({})).toBe("/experts");
    expect(expertsHref({ q: "design" })).toBe("/experts?q=design");
  });

  it("removes a single filter without touching the others", () => {
    expect(
      withoutExpertFilter(
        { q: "design", industryId: "industry-1", language: "en" },
        "industryId",
      ),
    ).toEqual({ q: "design", language: "en" });
  });

  it("describes active filters as removable chips with readable values", () => {
    const chips = activeExpertFilterChips(
      {
        q: "backend",
        industryId: "industry-1",
        specializationId: "spec-1",
        interviewTypeId: "type-1",
        jobRoleId: "role-1",
        levelId: "level-1",
        language: "en",
      },
      filters,
    );

    expect(chips.map((chip) => [chip.label, chip.valueLabel])).toEqual([
      ["Search", "backend"],
      ["Industry", "Fintech"],
      ["Specialization", "Risk"],
      ["Interview type", "System design"],
      ["Role", "Backend engineer"],
      ["Candidate level", "Senior"],
      ["Language", "English"],
    ]);

    expect(chips[1].href).toBe(
      "/experts?q=backend&specializationId=spec-1&interviewTypeId=type-1&jobRoleId=role-1&levelId=level-1&language=en",
    );
  });

  it("falls back to the raw value when a filter is no longer available", () => {
    const chips = activeExpertFilterChips(
      { industryId: "removed-industry", language: "fr" },
      filters,
    );

    expect(chips.map((chip) => chip.valueLabel)).toEqual([
      "removed-industry",
      "fr",
    ]);
    expect(activeExpertFilterChips({}, null)).toEqual([]);
  });
});
