import type { ExpertFilters } from "@/lib/types";

export const expertFilterKeys = [
  "industryId",
  "specializationId",
  "interviewTypeId",
  "jobRoleId",
  "levelId",
  "language",
] as const;

export type ExpertFilterKey = (typeof expertFilterKeys)[number];

export type ExpertFilterValues = Partial<Record<ExpertFilterKey | "q", string>>;

export type ExpertSearchParams = Record<string, string | string[] | undefined>;

const filterLabels: Record<ExpertFilterKey | "q", string> = {
  q: "Search",
  industryId: "Industry",
  specializationId: "Specialization",
  interviewTypeId: "Interview type",
  jobRoleId: "Role",
  levelId: "Candidate level",
  language: "Language",
};

function single(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/**
 * Reads the marketplace filters from a Next.js search param object. Empty
 * values are dropped and the search term keeps the API's 100-character cap.
 */
export function readExpertFilterValues(
  searchParams: ExpertSearchParams,
): ExpertFilterValues {
  const values: ExpertFilterValues = {};

  const q = single(searchParams.q)?.trim();
  if (q) values.q = q.slice(0, 100);

  for (const key of expertFilterKeys) {
    const value = single(searchParams[key])?.trim();
    if (value) values[key] = value;
  }

  return values;
}

/** Serializes the active filters for `/experts`, omitting page one. */
export function buildExpertQuery(
  values: ExpertFilterValues,
  page?: number,
): URLSearchParams {
  const query = new URLSearchParams();

  if (values.q) query.set("q", values.q);

  for (const key of expertFilterKeys) {
    const value = values[key];
    if (value) query.set(key, value);
  }

  if (page && page > 1) query.set("page", String(page));

  return query;
}

export function expertsHref(values: ExpertFilterValues): string {
  const query = buildExpertQuery(values).toString();
  return query ? `/experts?${query}` : "/experts";
}

export function withoutExpertFilter(
  values: ExpertFilterValues,
  key: ExpertFilterKey | "q",
): ExpertFilterValues {
  const next: ExpertFilterValues = { ...values };
  delete next[key];
  return next;
}

export type ExpertFilterChip = {
  key: ExpertFilterKey | "q";
  label: string;
  valueLabel: string;
  href: string;
};

function filterValueLabel(
  key: ExpertFilterKey,
  value: string,
  filters: ExpertFilters | null,
): string {
  if (!filters) return value;

  switch (key) {
    case "industryId":
      return (
        filters.industries.find((item) => item.id === value)?.name ?? value
      );
    case "specializationId":
      return (
        filters.specializations.find((item) => item.id === value)?.name ?? value
      );
    case "interviewTypeId":
      return (
        filters.interviewTypes.find((item) => item.id === value)?.name ?? value
      );
    case "jobRoleId":
      return filters.jobRoles.find((item) => item.id === value)?.name ?? value;
    case "levelId":
      return (
        filters.experienceLevels.find((item) => item.id === value)?.name ??
        value
      );
    case "language":
      return (
        filters.languages.find((item) => item.code === value)?.name ?? value
      );
  }
}

/**
 * Describes each active filter as a removable chip. Removing a chip keeps the
 * other filters and returns to the first result page, matching the filter form.
 */
export function activeExpertFilterChips(
  values: ExpertFilterValues,
  filters: ExpertFilters | null,
): ExpertFilterChip[] {
  const chips: ExpertFilterChip[] = [];

  if (values.q) {
    chips.push({
      key: "q",
      label: filterLabels.q,
      valueLabel: values.q,
      href: expertsHref(withoutExpertFilter(values, "q")),
    });
  }

  for (const key of expertFilterKeys) {
    const value = values[key];
    if (!value) continue;

    chips.push({
      key,
      label: filterLabels[key],
      valueLabel: filterValueLabel(key, value, filters),
      href: expertsHref(withoutExpertFilter(values, key)),
    });
  }

  return chips;
}
