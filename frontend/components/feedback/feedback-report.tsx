import { Lightbulb, Sparkles, Target, TrendingUp } from "lucide-react";

import { Badge, Card } from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  criterionAverageLabel,
  formatScore,
  scoreBandLabel,
} from "@/lib/feedback-report";
import { formatDateTime } from "@/lib/labels";
import type { FeedbackReport } from "@/lib/types";

import { ScoreBar } from "./score-bar";

export function FeedbackReportView({
  report,
  title,
}: {
  report: FeedbackReport;
  title: string;
}) {
  const band = scoreBandLabel(report.averageScore);

  return (
    <section aria-labelledby="feedback-report-title" className="space-y-4">
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-6 border-b border-border bg-surface-muted/60 p-5 sm:p-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <p className="text-overline font-semibold uppercase text-terracotta-600">
              Interview feedback
            </p>
            <h2
              id="feedback-report-title"
              className="mt-2 text-section font-semibold tracking-tight text-foreground"
            >
              {title}
            </h2>
            <p className="mt-2 text-xs text-muted">
              {report.template.name} v{report.template.version} · Submitted{" "}
              {formatDateTime(report.submittedAt)}
            </p>
          </div>

          {report.averageScore !== null ? (
            <div className="flex shrink-0 items-center gap-4 rounded-panel border border-primary-200 bg-primary-50 px-5 py-4">
              <div>
                <p className="text-3xl font-semibold leading-none tracking-tight text-primary-700">
                  {formatScore(report.averageScore)}
                  <span className="ml-1 text-base font-medium text-primary-600">
                    / 5
                  </span>
                </p>
                <p className="mt-1 text-xs text-primary-700">
                  Weighted average of{" "}
                  {criterionAverageLabel(report.criteria.length)}
                </p>
              </div>
              {band ? (
                <Badge variant="success" className="shrink-0">
                  <TrendingUp aria-hidden="true" className="h-3.5 w-3.5" />
                  {band}
                </Badge>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="p-5 sm:p-6">
          <h3 className="text-sm font-semibold text-foreground">
            Overall summary
          </h3>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted">
            {report.overallSummary}
          </p>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="border-b border-border p-5 sm:p-6">
          <h3 className="text-lg font-semibold tracking-tight text-foreground">
            Skill-by-skill scores
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            Each criterion is scored from 1 to 5. Evidence notes show what the
            score is based on.
          </p>
        </div>

        <ul className="divide-y divide-border">
          {report.criteria.map((criterion) => {
            const criterionBand = scoreBandLabel(criterion.score);

            return (
              <li key={criterion.criterionId} className="p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-semibold text-foreground">
                        {criterion.name}
                      </h4>
                      {criterion.weight !== 1 ? (
                        <Badge variant="neutral">
                          Weight {criterion.weight}
                        </Badge>
                      ) : null}
                    </div>
                    {criterion.description ? (
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {criterion.description}
                      </p>
                    ) : null}
                  </div>

                  <div className="text-right">
                    <p className="text-lg font-semibold leading-none text-foreground">
                      {criterion.score}
                      <span className="ml-0.5 text-xs font-medium text-muted">
                        / 5
                      </span>
                    </p>
                    {criterionBand ? (
                      <p className="mt-1 text-xs text-muted">{criterionBand}</p>
                    ) : null}
                  </div>
                </div>

                <ScoreBar score={criterion.score} className="mt-3" />

                {criterion.evidenceComment ? (
                  <div
                    className={cn(
                      "mt-3 rounded-control border border-border",
                      "bg-surface-muted/70 px-3 py-2.5",
                    )}
                  >
                    <p className="text-overline font-semibold uppercase text-muted">
                      Evidence
                    </p>
                    <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-foreground">
                      {criterion.evidenceComment}
                    </p>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-success-soft text-success">
              <Sparkles aria-hidden="true" className="h-4 w-4" />
            </span>
            <h3 className="text-sm font-semibold text-foreground">Strengths</h3>
          </div>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted">
            {report.strengths}
          </p>
        </Card>

        <Card className="p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-warning-soft text-warning">
              <Target aria-hidden="true" className="h-4 w-4" />
            </span>
            <h3 className="text-sm font-semibold text-foreground">
              Improvement areas
            </h3>
          </div>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted">
            {report.improvementAreas}
          </p>
        </Card>
      </div>

      {report.recommendations ? (
        <Card className="p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-50 text-primary-700">
              <Lightbulb aria-hidden="true" className="h-4 w-4" />
            </span>
            <h3 className="text-sm font-semibold text-foreground">
              Suggested next steps
            </h3>
          </div>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted">
            {report.recommendations}
          </p>
        </Card>
      ) : null}
    </section>
  );
}
