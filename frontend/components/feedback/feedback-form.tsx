"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Alert, Button, Card, Field, Select, Textarea } from "@/components/ui";
import { apiRequest } from "@/lib/api";
import { errorMessage, fieldErrors } from "@/lib/form-errors";
import type { FeedbackResponse, FeedbackTemplate } from "@/lib/types";

const scoreLabels: Record<string, string> = {
  "1": "1 — Needs significant work",
  "2": "2 — Developing",
  "3": "3 — Meets expectations",
  "4": "4 — Strong",
  "5": "5 — Excellent",
};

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
    <Card className="mt-6 bg-surface-muted p-4 sm:p-5">
      <h2 className="text-lg font-semibold text-foreground">
        Submit the feedback report
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-muted">
        Score every criterion using the 1–5 scale and write evidence-based
        feedback. The booking completes when the report is submitted, and the
        candidate can then see it.
      </p>

      <div className="mt-5 space-y-5">
        {template.criteria.map((criterion) => (
          <Card key={criterion.id} className="p-4">
            <fieldset>
              <legend className="px-1 text-sm font-semibold text-foreground">
                {criterion.name}
              </legend>
              {criterion.description ? (
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {criterion.description}
                </p>
              ) : null}

              <Field
                id={`score-${criterion.id}`}
                label="Score"
                error={errors[`criterion-${criterion.id}`]}
                className="mt-3"
              >
                <Select
                  value={scores[criterion.id] ?? ""}
                  onChange={(event) =>
                    setScores((current) => ({
                      ...current,
                      [criterion.id]: event.target.value,
                    }))
                  }
                >
                  <option value="">Choose a score</option>
                  {[1, 2, 3, 4, 5].map((value) => (
                    <option key={value} value={String(value)}>
                      {scoreLabels[String(value)]}
                    </option>
                  ))}
                </Select>
              </Field>

              <Field
                id={`evidence-${criterion.id}`}
                label="Evidence (optional)"
                className="mt-3"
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
          </Card>
        ))}

        <Field
          id="overall-summary"
          label="Overall summary"
          error={errors.overallSummary}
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
          <Field id="strengths" label="Strengths" error={errors.strengths}>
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
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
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
    </Card>
  );
}
