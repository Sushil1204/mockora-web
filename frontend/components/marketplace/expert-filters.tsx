import Link from "next/link";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/field";
import {
  activeExpertFilterChips,
  type ExpertFilterValues,
} from "@/lib/expert-discovery";
import type { ExpertFilters } from "@/lib/types";

type SelectOption = { id: string; name: string; industryId?: string };

function FilterSelect({
  id,
  label,
  name,
  options,
  defaultValue,
  placeholder,
  groups,
}: {
  id: string;
  label: string;
  name: string;
  options?: SelectOption[];
  defaultValue?: string;
  placeholder: string;
  groups?: Array<{ label: string; options: SelectOption[] }>;
}) {
  return (
    <Field id={id} label={label}>
      <Select name={name} defaultValue={defaultValue ?? ""}>
        <option value="">{placeholder}</option>
        {groups
          ? groups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.options.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </optgroup>
            ))
          : options?.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))}
      </Select>
    </Field>
  );
}

export function ExpertFiltersForm({
  filters,
  values,
}: {
  filters: ExpertFilters;
  values: ExpertFilterValues;
}) {
  const specializationsByIndustry = filters.industries
    .map((industry) => ({
      label: industry.name,
      options: filters.specializations.filter(
        (specialization) => specialization.industryId === industry.id,
      ),
    }))
    .filter((group) => group.options.length > 0);

  const rolesByIndustry = filters.industries
    .map((industry) => ({
      label: industry.name,
      options: filters.jobRoles.filter(
        (role) => role.industryId === industry.id,
      ),
    }))
    .filter((group) => group.options.length > 0);

  const chips = activeExpertFilterChips(values, filters);
  const activeCount = chips.length;

  return (
    <Card className="p-5 sm:p-6">
      <details open className="group/filters">
        <summary className="flex cursor-pointer list-none flex-wrap items-start justify-between gap-3 [&::-webkit-details-marker]:hidden">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-control bg-primary-50 text-primary-700">
              <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-base font-semibold text-foreground">
                Filter experts
              </span>
              <span className="block text-xs text-muted">
                Narrow the marketplace by what matters for your interview.
              </span>
            </span>
          </div>
          <span className="flex items-center gap-2">
            {activeCount > 0 ? (
              <Badge variant="brand">
                {activeCount} {activeCount === 1 ? "filter" : "filters"} active
              </Badge>
            ) : null}
            <span className="inline-flex min-h-9 items-center gap-1 rounded-control border border-border px-2.5 text-xs font-semibold text-muted">
              <span className="group-open/filters:hidden">Show</span>
              <span className="hidden group-open/filters:inline">Hide</span>
              <ChevronDown
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform group-open/filters:rotate-180"
              />
            </span>
          </span>
        </summary>

        <form
          method="get"
          action="/experts"
          aria-label="Filter experts"
          className="mt-5"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-1.5 sm:col-span-2 lg:col-span-3">
              <label
                htmlFor="expert-search"
                className="block text-sm font-medium text-foreground"
              >
                Search
              </label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                />
                <Input
                  id="expert-search"
                  name="q"
                  type="search"
                  defaultValue={values.q ?? ""}
                  placeholder="Name, role, company, or headline"
                  className="pl-10"
                />
              </div>
            </div>

            <FilterSelect
              id="expert-industry"
              label="Industry"
              name="industryId"
              options={filters.industries}
              defaultValue={values.industryId}
              placeholder="All industries"
            />

            <FilterSelect
              id="expert-specialization"
              label="Specialization"
              name="specializationId"
              groups={specializationsByIndustry}
              defaultValue={values.specializationId}
              placeholder="All specializations"
            />

            <FilterSelect
              id="expert-interview-type"
              label="Interview type"
              name="interviewTypeId"
              options={filters.interviewTypes}
              defaultValue={values.interviewTypeId}
              placeholder="All interview types"
            />

            <FilterSelect
              id="expert-role"
              label="Role"
              name="jobRoleId"
              groups={rolesByIndustry}
              defaultValue={values.jobRoleId}
              placeholder="All roles"
            />

            <FilterSelect
              id="expert-level"
              label="Candidate level"
              name="levelId"
              options={filters.experienceLevels}
              defaultValue={values.levelId}
              placeholder="All levels"
            />

            <Field id="expert-language" label="Language">
              <Select name="language" defaultValue={values.language ?? ""}>
                <option value="">All languages</option>
                {filters.languages.map((language) => (
                  <option key={language.code} value={language.code}>
                    {language.name}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          {chips.length > 0 ? (
            <div className="mt-5 border-t border-border pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Active filters
                </h3>
                <Link
                  href="/experts"
                  className="text-xs font-semibold text-primary-700 underline-offset-4 hover:underline"
                >
                  Clear all
                </Link>
              </div>
              <ul className="mt-2 flex flex-wrap gap-2">
                {chips.map((chip) => (
                  <li key={chip.key}>
                    <Link
                      href={chip.href}
                      aria-label={`Remove ${chip.label} filter: ${chip.valueLabel}`}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-primary-200 bg-primary-50 py-1 pl-3 pr-2 text-xs font-semibold text-primary-700 transition-colors hover:border-primary-300 hover:bg-primary-100"
                    >
                      <span className="text-primary-600">{chip.label}:</span>
                      <span className="max-w-40 truncate">
                        {chip.valueLabel}
                      </span>
                      <X aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-5 flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/experts"
              className={buttonClasses({
                variant: "ghost",
                className: "sm:w-auto",
              })}
            >
              Clear filters
            </Link>
            <button
              type="submit"
              className={buttonClasses({
                className: "w-full sm:w-auto",
              })}
            >
              <Search aria-hidden="true" className="h-4 w-4" />
              Apply filters
            </button>
          </div>
        </form>
      </details>
    </Card>
  );
}
