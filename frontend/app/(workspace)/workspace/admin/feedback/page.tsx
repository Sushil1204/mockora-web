import type { Metadata } from "next";
import Link from "next/link";

import { AdminFilterForm, AdminPagination } from "@/components/admin/admin-ui";
import {
  Card,
  EmptyState,
  ErrorState,
  Field,
  Input,
  PageHeader,
} from "@/components/ui";
import { formatDateTime } from "@/lib/labels";
import { fetchServerApi } from "@/lib/session";
import type { AdminFeedbackResponse } from "@/lib/types";

export const metadata: Metadata = {
  title: "Feedback quality",
};

export const instant = false;

export default async function AdminFeedbackPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const page = Math.max(1, Number(params.page) || 1);
  const query = new URLSearchParams({ page: String(page), limit: "20" });
  if (q) query.set("q", q);

  const response = await fetchServerApi<AdminFeedbackResponse>(
    `/admin/feedback?${query.toString()}`,
  );

  function buildHref(nextPage: number) {
    const next = new URLSearchParams({
      ...(q ? { q } : {}),
      page: String(nextPage),
    });
    return `/workspace/admin/feedback?${next.toString()}`;
  }

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Operations"
        title="Feedback quality"
        description="Read-only inspection of expert reports and candidate reviews. No moderation state is applied in this sprint."
      />

      <AdminFilterForm>
        <Field
          id="feedback-q"
          label="Search report text, expert, or candidate"
          className="flex-1"
        >
          <Input name="q" defaultValue={q} />
        </Field>
      </AdminFilterForm>

      {!response ? (
        <ErrorState
          title="Feedback reports could not be loaded"
          description="Refresh the page to try again."
        />
      ) : response.reports.length === 0 ? (
        <EmptyState
          title="No feedback reports match these filters"
          description="Try a different search term."
        />
      ) : (
        <div className="space-y-3">
          {response.reports.map((report) => (
            <Card key={report.id} className="p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Link
                    href={`/workspace/admin/feedback/${report.id}`}
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-foreground hover:text-primary-700"
                  >
                    {report.expert.name} → {report.candidate.name}
                  </Link>
                  <p className="-mt-1 text-xs text-muted">
                    {formatDateTime(report.submittedAt)} ·{" "}
                    {report.booking.durationMinutes} min ·{" "}
                    {report.template.name} v{report.template.version}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-foreground">
                    {report.averageScore?.toFixed(1) ?? "—"}/5
                  </p>
                  {report.review ? (
                    <p className="text-xs text-muted">
                      Candidate review {report.review.rating}/5
                    </p>
                  ) : null}
                </div>
              </div>
              <p className="mt-3 line-clamp-2 text-sm text-muted">
                {report.overallSummary}
              </p>
            </Card>
          ))}
        </div>
      )}

      {response ? (
        <AdminPagination
          page={response.pagination.page}
          totalPages={response.pagination.totalPages}
          total={response.pagination.total}
          label="reports"
          buildHref={buildHref}
        />
      ) : null}
    </div>
  );
}
