import type { Metadata } from "next";
import Link from "next/link";

import {
  AdminFilterForm,
  AdminPagination,
  AdminTabs,
} from "@/components/admin/admin-ui";
import { CandidateActions } from "@/components/admin/candidate-actions";
import {
  Badge,
  Card,
  EmptyState,
  ErrorState,
  Field,
  Input,
  PageHeader,
} from "@/components/ui";
import { accountStatusLabels, accountStatusStyles } from "@/lib/labels";
import { fetchServerApi } from "@/lib/session";
import type { AccountStatus, AdminCandidatesResponse } from "@/lib/types";

export const metadata: Metadata = {
  title: "Candidates",
};

export const instant = false;

const tabs: Array<{ label: string; value: AccountStatus | "ALL" }> = [
  { label: "All", value: "ALL" },
  { label: "Active", value: "ACTIVE" },
  { label: "Suspended", value: "SUSPENDED" },
];

function buildHref(input: {
  status: AccountStatus | "ALL";
  q?: string;
  page?: number;
}) {
  const params = new URLSearchParams();
  if (input.status !== "ALL") params.set("status", input.status);
  if (input.q) params.set("q", input.q);
  if (input.page && input.page > 1) params.set("page", String(input.page));
  const query = params.toString();
  return query
    ? `/workspace/admin/candidates?${query}`
    : "/workspace/admin/candidates";
}

export default async function AdminCandidatesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const status = (tabs.find((tab) => tab.value === params.status)?.value ??
    "ALL") as AccountStatus | "ALL";
  const q = params.q?.trim() ?? "";
  const page = Math.max(1, Number(params.page) || 1);
  const query = new URLSearchParams({
    page: String(page),
    limit: "20",
  });
  if (status !== "ALL") query.set("status", status);
  if (q) query.set("q", q);

  const response = await fetchServerApi<AdminCandidatesResponse>(
    `/admin/candidates?${query.toString()}`,
  );

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="People"
        title="Candidates"
        description="Search accounts, review activity, and suspend access when needed."
      />

      <AdminFilterForm hidden={{ status }}>
        <Field
          id="candidate-q"
          label="Search by name or email"
          className="flex-1"
        >
          <Input
            name="q"
            defaultValue={q}
            placeholder="candidate@example.com"
          />
        </Field>
      </AdminFilterForm>

      <AdminTabs
        label="Candidate account status"
        tabs={tabs.map((tab) => ({
          label: tab.label,
          href: buildHref({ status: tab.value, q }),
          active: status === tab.value,
        }))}
      />

      {!response ? (
        <ErrorState
          title="Candidates could not be loaded"
          description="Refresh the page to try again."
        />
      ) : response.candidates.length === 0 ? (
        <EmptyState
          title="No candidates match these filters"
          description="Try a different search or account status."
        />
      ) : (
        <div className="space-y-3">
          {response.candidates.map((candidate) => (
            <Card key={candidate.id} className="p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link
                    href={`/workspace/admin/candidates/${candidate.id}`}
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-foreground hover:text-primary-700"
                  >
                    {candidate.name}
                  </Link>
                  <p className="-mt-1 truncate text-xs text-muted">
                    {candidate.email}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {candidate.profile
                      ? [
                          candidate.profile.currentRole,
                          candidate.profile.targetRole
                            ? `targeting ${candidate.profile.targetRole}`
                            : null,
                          candidate.profile.industry,
                        ]
                          .filter(Boolean)
                          .join(" · ")
                      : "Profile not started"}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge
                    className={accountStatusStyles[candidate.accountStatus]}
                  >
                    {accountStatusLabels[candidate.accountStatus]}
                  </Badge>
                  <CandidateActions
                    userId={candidate.id}
                    name={candidate.name}
                    accountStatus={candidate.accountStatus}
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {response ? (
        <AdminPagination
          page={response.pagination.page}
          totalPages={response.pagination.totalPages}
          total={response.pagination.total}
          label="candidates"
          buildHref={(nextPage) => buildHref({ status, q, page: nextPage })}
        />
      ) : null}
    </div>
  );
}
