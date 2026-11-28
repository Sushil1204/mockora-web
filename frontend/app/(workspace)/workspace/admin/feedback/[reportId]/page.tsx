import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Card, CardHeader } from "@/components/ui";
import { formatDateTime } from "@/lib/labels";
import { fetchServerApi } from "@/lib/session";
import type { AdminFeedbackDetailResponse } from "@/lib/types";

export const metadata: Metadata = {
  title: "Feedback report",
};

export const instant = false;

export default async function AdminFeedbackDetailPage({
  params,
}: {
  params: Promise<{ reportId: string }>;
}) {
  const { reportId } = await params;
  const response = await fetchServerApi<AdminFeedbackDetailResponse>(
    `/admin/feedback/${reportId}`,
  );

  if (!response) {
    notFound();
  }

  const report = response.report;

  return (
    <div className="space-y-5">
      <Link
        href="/workspace/admin/feedback"
        className="inline-flex min-h-11 items-center text-sm font-medium text-primary-700 hover:text-primary-800"
      >
        ← Feedback quality
      </Link>

      <section className="overflow-hidden rounded-panel border border-border bg-surface shadow-card">
        <div className="relative overflow-hidden bg-primary-900 px-5 py-7 text-white sm:px-8 sm:py-9">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/10 bg-white/5"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-28 right-24 h-52 w-52 rounded-full bg-terracotta-500/10 blur-2xl"
          />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <p className="text-overline font-semibold uppercase text-terracotta-300">
                Operations · Feedback report
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                {report.expert.name} → {report.candidate.name}
              </h1>
              <p className="mt-3 text-sm text-primary-100">
                {formatDateTime(report.booking.startsAt)} ·{" "}
                {report.booking.durationMinutes} min · {report.template.name} v
                {report.template.version}
              </p>
              <Link
                href={`/workspace/admin/bookings/${report.booking.id}`}
                className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-primary-100 hover:text-white hover:underline"
              >
                Open booking record
              </Link>
            </div>

            <div className="rounded-panel border border-white/15 bg-white/5 px-5 py-3 text-center">
              <p className="text-2xl font-semibold text-white">
                {report.averageScore?.toFixed(1) ?? "—"}
              </p>
              <p className="text-xs text-primary-200">weighted average / 5</p>
            </div>
          </div>
        </div>
      </section>

      <Card className="p-6 sm:p-8">
        <div className="space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              Overall summary
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              {report.overallSummary}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Strengths
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {report.strengths}
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Improvement areas
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {report.improvementAreas}
              </p>
            </div>
          </div>
          {report.recommendations ? (
            <div>
              <h2 className="text-sm font-semibold text-foreground">
                Recommendations
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {report.recommendations}
              </p>
            </div>
          ) : null}
        </div>
      </Card>

      <Card className="p-6">
        <CardHeader title="Criterion scores" />
        <ul className="mt-4 space-y-3">
          {report.scores.map((score) => (
            <li
              key={score.criterionId}
              className="rounded-control border border-border p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-foreground">
                  {score.name}
                </p>
                <p className="text-sm font-semibold text-foreground">
                  {score.score}/5
                  <span className="ml-2 text-xs font-normal text-muted">
                    weight {score.weight}
                  </span>
                </p>
              </div>
              {score.evidenceComment ? (
                <p className="mt-1 text-sm text-muted">
                  {score.evidenceComment}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-6">
        <CardHeader title="Candidate review of the expert" />
        {report.review ? (
          <div className="mt-3">
            <p className="text-lg font-semibold text-foreground">
              {report.review.rating}/5
            </p>
            {report.review.comment ? (
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {report.review.comment}
              </p>
            ) : null}
            <p className="mt-2 text-xs text-muted">
              {formatDateTime(report.review.createdAt)}
            </p>
          </div>
        ) : (
          <p className="mt-3 text-sm text-muted">
            The candidate has not reviewed this expert.
          </p>
        )}
      </Card>
    </div>
  );
}
