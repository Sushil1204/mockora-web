"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Alert, Button, Card, Field, Textarea } from "@/components/ui";
import { apiRequest } from "@/lib/api";
import { cn } from "@/lib/cn";
import { errorMessage } from "@/lib/form-errors";
import type { ReviewResponse } from "@/lib/types";

const ratingLabels: Record<number, string> = {
  1: "Not helpful",
  2: "Below expectations",
  3: "Met expectations",
  4: "Very helpful",
  5: "Excellent",
};

export function ReviewForm({ bookingId }: { bookingId: string }) {
  const router = useRouter();
  const [rating, setRating] = useState<number | null>(null);
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function submit() {
    if (submitting) {
      return;
    }

    if (!rating) {
      setError("Choose a rating between 1 and 5.");
      return;
    }

    setSubmitting(true);
    setError(null);
    setMessage(null);

    try {
      await apiRequest<ReviewResponse>(`/bookings/${bookingId}/review`, {
        method: "POST",
        body: JSON.stringify({
          rating,
          comment: comment.trim() || undefined,
        }),
      });

      setMessage(
        "Thank you. Your review has been published on the expert's profile.",
      );
      router.refresh();
    } catch (requestError) {
      setError(errorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="overflow-hidden">
      <div className="border-b border-border bg-surface-muted/60 p-5 sm:p-6">
        <p className="text-overline font-semibold uppercase text-terracotta-600">
          Your rating
        </p>
        <h2 className="mt-2 text-section font-semibold tracking-tight text-foreground">
          Review your expert
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Your rating is separate from the expert&apos;s feedback about you. It
          appears on the expert&apos;s public profile without your name.
        </p>
      </div>

      <div className="p-5 sm:p-6">
        <fieldset>
          <legend className="text-sm font-semibold text-foreground">
            How helpful was this interview?
          </legend>

          <div className="mt-3 grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((value) => {
              const checked = rating === value;

              return (
                <label
                  key={value}
                  className={cn(
                    "flex min-h-11 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-control border px-1 py-2 text-center transition-colors focus-within:ring-2 focus-within:ring-primary-500 focus-within:ring-offset-1",
                    checked
                      ? "border-primary-500 bg-primary-50 text-primary-700"
                      : "border-border bg-surface text-muted hover:bg-surface-muted",
                  )}
                >
                  <input
                    type="radio"
                    name="rating"
                    value={value}
                    checked={checked}
                    onChange={() => setRating(value)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "text-base font-semibold tabular-nums leading-none",
                      checked ? "text-primary-700" : "text-foreground",
                    )}
                  >
                    {value}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden text-[10px] font-medium leading-tight sm:block"
                  >
                    {ratingLabels[value]}
                  </span>
                  <span className="sr-only">
                    {value} — {ratingLabels[value]}
                  </span>
                </label>
              );
            })}
          </div>

          <p className="mt-2 text-xs text-muted" aria-live="polite">
            {rating
              ? `Selected: ${rating} — ${ratingLabels[rating]}`
              : "Choose a rating from 1 to 5."}
          </p>
        </fieldset>

        <Field
          id="review-comment"
          label="Comment (optional)"
          hint={`${comment.length} of 1500 characters`}
          className="mt-5"
        >
          <Textarea
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            rows={3}
            maxLength={1500}
            placeholder="What was useful about this interview?"
          />
        </Field>

        <div className="mt-4">
          <Button
            type="button"
            onClick={() => void submit()}
            disabled={submitting}
          >
            {submitting ? "Publishing…" : "Publish review"}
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
    </Card>
  );
}
