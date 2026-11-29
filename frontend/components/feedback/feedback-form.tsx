"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Alert, Button, Card, Field, Textarea } from "@/components/ui";
import { apiRequest } from "@/lib/api";
import { cn } from "@/lib/cn";
import { scoreOptionLabels } from "@/lib/feedback-report";
import { errorMessage, fieldErrors } from "@/lib/form-errors";
import type { FeedbackResponse, FeedbackTemplate } from "@/lib/types";

export function FeedbackForm({
  bookingId,
  template,
}: {
  bookingId: string;
  template: FeedbackTemplate;
}) {
  const router = useRouter();
  const [scores, setScores] = useState<Record<string, string>>({});
  const [evidence, setEvidence] = useState<Record<string, string>>({});
  const [overallSummary, setOverallSummary] = useState("");
  const [strengths, setStrengths] = useState("");
  const [improvementAreas, setImprovementAreas] = useState("");
  const [recommendations, setRecommendations] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const totalCriteria = template.criteria.length;
  const scoredCriteria = template.criteria.filter(
    (criterion) => scores[criterion.id],
  ).length;
  const progress = totalCriteria
    ? Math.round((scoredCriteria / totalCriteria) * 100)
    : 0;

  function validate() {
    const next: Record<string, string> = {};

    for (const criterion of template.criteria) {
      if (!scores[criterion.id]) {
        next[`criterion-${criterion.id}`] =
          `Choose a score for ${criterion.name}.`;
      }
    }

    if (overallSummary.trim().length < 20) {
      next.overallSummary =
        "Write an overall summary of at least 20 characters.";
    }

    if (strengths.trim().length < 10) {
      next.strengths = "List at least one specific strength.";
    }

    if (improvementAreas.trim().length < 10) {
      next.improvementAreas = "List at least one improvement area.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function reset() {
    setScores({});
    setEvidence({});
    setOverallSummary("");
    setStrengths("");
    setImprovementAreas("");
    setRecommendations("");
    setErrors({});
    setError(null);
    setMessage(null);
  }

  async function submit() {
    if (submitting || !validate()) {
      return;
    }

    setSubmitting(true);
    setError(null);
    setMessage(null);

    try {
      await apiRequest<FeedbackResponse>(`/bookings/${bookingId}/feedback`, {
        method: "POST",
        body: JSON.stringify({
          templateId: template.id,
          scores: template.criteria.map((criterion) => ({
            criterionId: criterion.id,
            score: Number(scores[criterion.id]),
            evidenceComment: evidence[criterion.id]?.trim() || undefined,
          })),
          overallSummary: overallSummary.trim(),
          strengths: strengths.trim(),
          improvementAreas: improvementAreas.trim(),
          recommendations: recommendations.trim() || undefined,
        }),
      });

      setMessage("Feedback submitted. The booking is now complete.");
      router.refresh();
    } catch (requestError) {
      setError(errorMessage(requestError));
      setErrors(fieldErrors(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="overflow-hidden">
      <div className="border-b border-border bg-surface-muted/60 p-5 sm:p-6">
        <p className="text-overline font-semibold uppercase text-terracotta-600">
          Expert evaluation
        </p>
        <h2 className="mt-2 text-section font-semibold tracking-tight text-foreground">
          Submit the feedback report
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Score every criterion from 1 to 5 and support each score with
          evidence. Submitting completes the booking and releases the report to
          the candidate.
        </p>

        <div className="mt-4 flex items-center gap-3">
          <div
            aria-hidden="true"
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-border"
          >
            <div
              className="h-full rounded-full bg-primary-500 transition-[width] duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="shrink-0 text-xs font-medium tabular-nums text-muted">
            {scoredCriteria} of {totalCriteria} scored
          </p>
        </div>
      </div>

      <div className="space-y-6 p-5 sm:p-6">
        <section aria-labelledby="criteria-heading" className="space-y-3">
          <div>
            <h3
              id="criteria-heading"
              className="text-sm font-semibold text-foreground"
            >
              Skill scores
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Every criterion is required. Use the evidence field to note what
              the candidate said or did.
            </p>
          </div>

          {template.criteria.map((criterion) => {
            const fieldError = errors[`criterion-${criterion.id}`];
            const errorId = fieldError
              ? `score-${criterion.id}-error`
              : undefined;

            return (
              <fieldset
                key={criterion.id}
                className={cn(
                  "rounded-panel border p-4",
                  fieldError ? "border-error/40" : "border-border",
                )}
              >
                <legend className="px-1 text-sm font-semibold text-foreground">
                  {criterion.name}
                  <span aria-hidden="true" className="ml-1 text-error">
                    *
                  </span>
                </legend>
                {criterion.description ? (
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {criterion.description}
                  </p>
                ) : null}

                <ScoreScale
                  name={`score-${criterion.id}`}
                  label={criterion.name}
                  value={scores[criterion.id] ?? ""}
                  describedBy={errorId}
                  invalid={Boolean(fieldError)}
                  onChange={(value) =>
                    setScores((current) => ({
                      ...current,
                      [criterion.id]: value,
                    }))
                  }
                />

                {fieldError ? (
                  <p
                    id={errorId}
                    className="mt-2 text-xs font-medium text-error"
                  >
                    {fieldError}
                  </p>
                ) : null}

                <Field
                  id={`evidence-${criterion.id}`}
                  label="Evidence (optional)"
                  className="mt-4"
                >
                  <Textarea
                    value={evidence[criterion.id] ?? ""}
                    onChange={(event) =>
                      setEvidence((current) => ({
                        ...current,
                        [criterion.id]: event.target.value,
                      }))
                    }
                    rows={2}
                    maxLength={1000}
                    placeholder="What did the candidate say or do that supports this score?"
                  />
                </Field>
              </fieldset>
            );
          })}
        </section>

        <section
          aria-labelledby="written-heading"
          className="space-y-4 border-t border-border pt-6"
        >
          <div>
            <h3
              id="written-heading"
              className="text-sm font-semibold text-foreground"
            >
              Written feedback
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              The candidate sees this alongside the scores. Be specific and
              actionable.
            </p>
          </div>

          <Field
            id="overall-summary"
            label="Overall summary"
            hint="At least 20 characters."
            error={errors.overallSummary}
            required
          >
            <Textarea
              value={overallSummary}
              onChange={(event) => setOverallSummary(event.target.value)}
              rows={4}
              maxLength={4000}
              placeholder="Summarize the candidate's overall performance and readiness."
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              id="strengths"
              label="Strengths"
              error={errors.strengths}
              required
            >
              <Textarea
                value={strengths}
                onChange={(event) => setStrengths(event.target.value)}
                rows={4}
                maxLength={4000}
                placeholder="What did the candidate do well?"
              />
            </Field>

            <Field
              id="improvement-areas"
              label="Improvement areas"
              error={errors.improvementAreas}
              required
            >
              <Textarea
                value={improvementAreas}
                onChange={(event) => setImprovementAreas(event.target.value)}
                rows={4}
                maxLength={4000}
                placeholder="What should the candidate work on next?"
              />
            </Field>
          </div>

          <Field id="recommendations" label="Recommendations (optional)">
            <Textarea
              value={recommendations}
              onChange={(event) => setRecommendations(event.target.value)}
              rows={3}
              maxLength={4000}
              placeholder="Suggest practice areas, resources, or next steps."
            />
          </Field>
        </section>

        <div className="border-t border-border pt-5">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              onClick={() => void submit()}
              disabled={submitting}
            >
              {submitting ? "Submitting…" : "Submit feedback"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={reset}
              disabled={submitting}
            >
              Discard changes
            </Button>
          </div>

          <div aria-live="polite">
            {error ? (
              <Alert variant="danger" className="mt-3">
                {error}
              </Alert>
            ) : null}
            {message ? (
              <Alert variant="success" className="mt-3">
                {message}
              </Alert>
            ) : null}
          </div>
        </div>
      </div>
    </Card>
  );
}

function ScoreScale({
  name,
  label,
  value,
  describedBy,
  invalid,
  onChange,
}: {
  name: string;
  label: string;
  value: string;
  describedBy?: string;
  invalid: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div className="mt-3">
      <div
        role="radiogroup"
        aria-label={`Score for ${label}`}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        className="grid grid-cols-5 gap-2"
      >
        {[1, 2, 3, 4, 5].map((score) => {
          const checked = value === String(score);

          return (
            <label
              key={score}
              className={cn(
                "flex min-h-11 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-control border px-1 py-2 text-center transition-colors focus-within:ring-2 focus-within:ring-primary-500 focus-within:ring-offset-1",
                checked
                  ? "border-primary-500 bg-primary-50 text-primary-700"
                  : "border-border bg-surface text-muted hover:bg-surface-muted",
              )}
            >
              <input
                type="radio"
                name={name}
                value={score}
                checked={checked}
                onChange={() => onChange(String(score))}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "text-base font-semibold tabular-nums leading-none",
                  checked ? "text-primary-700" : "text-foreground",
                )}
              >
                {score}
              </span>
              <span
                aria-hidden="true"
                className="hidden text-[10px] font-medium leading-tight sm:block"
              >
                {scoreOptionLabels[score]}
              </span>
              <span className="sr-only">
                {score} — {scoreOptionLabels[score]}
              </span>
            </label>
          );
        })}
      </div>

      <p className="mt-2 text-xs text-muted sm:hidden" aria-live="polite">
        {value
          ? `Selected: ${value} — ${scoreOptionLabels[Number(value)]}`
          : "No score selected yet."}
      </p>
    </div>
  );
}
