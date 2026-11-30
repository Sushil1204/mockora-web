import type { Metadata } from "next";
import Link from "next/link";

import {
  AdminFilterForm,
  AdminPagination,
  AdminTabs,
} from "@/components/admin/admin-ui";
import { ExpertReviewActions } from "@/components/admin/expert-review-actions";
import { StatusBadge } from "@/components/status-badge";
import {
  Badge,
  Card,
  EmptyState,
  ErrorState,
  Field,
  Input,
  PageHeader,
  buttonClasses,
} from "@/components/ui";
import { fetchServerApi } from "@/lib/session";
import type {
  AdminApplicationsResponse,
  VerificationStatus,
} from "@/lib/types";

export const metadata: Metadata = {
  title: "Expert applications",
};

// Review content depends on the request session.
export const instant = false;

const tabs: Array<{ label: string; value: VerificationStatus | "ALL" }> = [
  { label: "Submitted", value: "SUBMITTED" },
  { label: "Under review", value: "UNDER_REVIEW" },
  { label: "Approved", value: "APPROVED" },
  { label: "Changes requested", value: "REJECTED" },
  { label: "Suspended", value: "SUSPENDED" },
  { label: "All", value: "ALL" },
];

function buildHref(
  status: VerificationStatus | "ALL",
  page: number,
  q = "",
): string {
  const params = new URLSearchParams();
  if (status !== "ALL") params.set("status", status);
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query
    ? `/workspace/admin/experts?${query}`
    : "/workspace/admin/experts";
}

export default async function AdminExpertApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const status = (tabs.find((tab) => tab.value === params.status)?.value ??
    "SUBMITTED") as VerificationStatus | "ALL";
  const q = params.q?.trim() ?? "";
  const page = Math.max(1, Number(params.page) || 1);
  const query = new URLSearchParams({ page: String(page), limit: "20" });
  if (status !== "ALL") query.set("status", status);
  if (q) query.set("q", q);

  const response = await fetchServerApi<AdminApplicationsResponse>(
    `/admin/experts/applications?${query.toString()}`,
  );

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="People"
        title="Expert applications"
        description="Approving an application verifies the expert and publishes their profile. Every decision is attributed to your administrator account."
        actions={
          <Link
            href="/workspace/admin"
            className={buttonClasses({ variant: "secondary" })}
          >
            Back to overview
          </Link>
        }
      />

      <AdminFilterForm hidden={{ status }}>
        <Field
          id="expert-q"
          label="Search by name, email, or headline"
          className="flex-1"
        >
          <Input name="q" defaultValue={q} />
        </Field>
      </AdminFilterForm>

      <AdminTabs
        label="Application status"
        tabs={tabs.map((tab) => ({
          label: tab.label,
          href: buildHref(tab.value, 1, q),
          active: tab.value === status,
          count:
            tab.value === status && response
              ? response.pagination.total
              : undefined,
        }))}
      />

      {!response ? (
        <ErrorState
          title="We could not load applications"
          description="Check that the API is running, then refresh this page."
        />
      ) : response.applications.length === 0 ? (
        <EmptyState
          title="Nothing here right now"
          description="No expert applications match this status. New submissions appear here automatically."
        />
      ) : (
        <div className="space-y-5">
          {response.applications.map((application) => (
            <Card key={application.id} className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-foreground">
                    {application.user.name}
                  </h2>
                  <p className="mt-0.5 break-all text-sm text-muted">
                    {application.user.email}
                  </p>
                </div>
                <StatusBadge status={application.verificationStatus} />
              </div>

              {application.professionalHeadline ? (
                <p className="mt-3 text-sm font-medium text-foreground">
                  {application.professionalHeadline}
                </p>
              ) : null}

              <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="text-overline font-semibold uppercase text-muted">
                    Current role
                  </dt>
                  <dd className="mt-1 text-foreground">
                    {application.currentDesignation ?? "Not provided"}
                    {application.currentCompany
                      ? ` at ${application.currentCompany}`
                      : ""}
                  </dd>
                </div>
                <div>
                  <dt className="text-overline font-semibold uppercase text-muted">
                    Experience
                  </dt>
                  <dd className="mt-1 text-foreground">
                    {application.yearsExperience ?? "Not provided"} years
                  </dd>
                </div>
                <div>
                  <dt className="text-overline font-semibold uppercase text-muted">
                    Location
                  </dt>
                  <dd className="mt-1 text-foreground">
                    {application.countryCode ?? "Not provided"} ·{" "}
                    {application.timezone ?? "No timezone"}
                  </dd>
                </div>
                <div>
                  <dt className="text-overline font-semibold uppercase text-muted">
                    Languages
                  </dt>
                  <dd className="mt-1 text-foreground">
                    {application.languages.join(", ") || "None listed"}
                  </dd>
                </div>
              </dl>

              {application.linkedinUrl ? (
                <p className="mt-4 text-sm">
                  <a
                    href={application.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center font-medium text-primary-700 hover:underline"
                  >
                    View LinkedIn profile
                  </a>
                </p>
              ) : null}

              {application.introduction ? (
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
                  {application.introduction}
                </p>
              ) : null}

              <div className="mt-4 flex flex-wrap gap-2">
                {application.industries.map((industry) => (
                  <Badge key={industry.id} variant="brand">
                    {industry.name}
                  </Badge>
                ))}
                {application.interviewTypes.map((type) => (
                  <Badge key={type.id} variant="neutral">
                    {type.name}
                  </Badge>
                ))}
              </div>

              <div className="mt-4 grid gap-4 border-t border-border pt-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-overline font-semibold uppercase text-muted">
                    Experience history
                  </p>
                  <ul className="mt-2 space-y-2">
                    {application.experiences.map((experience) => (
                      <li key={experience.id ?? experience.company}>
                        <p className="font-medium text-foreground">
                          {experience.designation} · {experience.company}
                        </p>
                        <p className="text-xs text-muted">
                          {experience.startDate} to{" "}
                          {experience.endDate ?? "present"}
                        </p>
                      </li>
                    ))}
                    {application.experiences.length === 0 ? (
                      <li className="text-muted">No experience listed.</li>
                    ) : null}
                  </ul>
                </div>
                <div>
                  <p className="text-overline font-semibold uppercase text-muted">
                    Capabilities
                  </p>
                  <p className="mt-2 text-foreground">
                    {application.specializations
                      .map((item) => item.name)
                      .join(", ") || "No specializations listed"}
                  </p>
                  <p className="mt-1 text-muted">
                    {application.candidateLevels
                      .map((level) => level.name)
                      .join(", ") || "No candidate levels listed"}
                  </p>
                </div>
              </div>

              {application.reviewNotes ? (
                <div className="mt-4 rounded-control border border-border bg-surface-muted px-4 py-3 text-sm">
                  <p className="text-overline font-semibold uppercase text-muted">
                    Latest review note
                  </p>
                  <p className="mt-1 text-foreground">
                    {application.reviewNotes}
                  </p>
                </div>
              ) : null}

              <ExpertReviewActions
                applicationId={application.id}
                status={application.verificationStatus}
              />
            </Card>
          ))}

          <AdminPagination
            page={response.pagination.page}
            totalPages={response.pagination.totalPages}
            label="applications"
            buildHref={(nextPage) => buildHref(status, nextPage, q)}
          />
        </div>
      )}
    </div>
  );
}
