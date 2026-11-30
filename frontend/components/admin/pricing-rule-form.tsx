"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Alert, Button, Card, Field, Input } from "@/components/ui";
import { apiRequest } from "@/lib/api";
import { errorMessage } from "@/lib/form-errors";
import type { AdminPricingRule } from "@/lib/types";

export function PricingRuleForm() {
  const router = useRouter();
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [candidatePriceAmount, setCandidatePriceAmount] = useState(1249);
  const [expertPayoutAmount, setExpertPayoutAmount] = useState(749);
  const [currency, setCurrency] = useState("INR");
  const [effectiveFrom, setEffectiveFrom] = useState("");
  const [effectiveUntil, setEffectiveUntil] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [error, setError] = useState<unknown>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    try {
      await apiRequest("/admin/pricing-rules", {
        method: "POST",
        body: JSON.stringify({
          durationMinutes,
          candidatePriceAmount,
          expertPayoutAmount,
          currency,
          isActive,
          ...(effectiveFrom
            ? { effectiveFrom: new Date(effectiveFrom).toISOString() }
            : {}),
          ...(effectiveUntil
            ? { effectiveUntil: new Date(effectiveUntil).toISOString() }
            : {}),
        }),
      });
      router.refresh();
    } catch (caught) {
      setError(caught);
    } finally {
      setPending(false);
    }
  }

  return (
    <Card className="p-4">
      <details>
        <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold text-foreground">
          Add a pricing rule
        </summary>
        <form onSubmit={submit} className="mt-4 space-y-4">
          {error ? <Alert variant="danger">{errorMessage(error)}</Alert> : null}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Field id="pricing-duration" label="Duration (minutes)">
              <Input
                type="number"
                min={15}
                max={240}
                value={durationMinutes}
                onChange={(event) =>
                  setDurationMinutes(Number(event.target.value))
                }
              />
            </Field>
            <Field id="pricing-price" label="Candidate price">
              <Input
                type="number"
                min={1}
                value={candidatePriceAmount}
                onChange={(event) =>
                  setCandidatePriceAmount(Number(event.target.value))
                }
              />
            </Field>
            <Field id="pricing-payout" label="Expert payout">
              <Input
                type="number"
                min={0}
                value={expertPayoutAmount}
                onChange={(event) =>
                  setExpertPayoutAmount(Number(event.target.value))
                }
              />
            </Field>
            <Field id="pricing-currency" label="Currency">
              <Input
                value={currency}
                maxLength={3}
                onChange={(event) =>
                  setCurrency(event.target.value.toUpperCase())
                }
              />
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="pricing-from" label="Effective from (optional)">
              <Input
                type="datetime-local"
                value={effectiveFrom}
                onChange={(event) => setEffectiveFrom(event.target.value)}
              />
            </Field>
            <Field id="pricing-until" label="Effective until (optional)">
              <Input
                type="datetime-local"
                value={effectiveUntil}
                onChange={(event) => setEffectiveUntil(event.target.value)}
              />
            </Field>
          </div>

          <div className="rounded-control bg-surface-muted px-3 py-2 text-sm text-muted">
            Platform share:{" "}
            <span className="font-semibold text-foreground">
              {Math.max(0, candidatePriceAmount - expertPayoutAmount)}{" "}
              {currency}
            </span>{" "}
            (
            {candidatePriceAmount > 0
              ? Math.round(
                  ((candidatePriceAmount - expertPayoutAmount) /
                    candidatePriceAmount) *
                    1000,
                ) / 10
              : 0}
            %)
          </div>

          <label className="flex min-h-11 items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(event) => setIsActive(event.target.checked)}
              className="h-4 w-4 rounded border-border"
            />
            Active
          </label>

          <Button
            type="submit"
            disabled={
              pending ||
              expertPayoutAmount >= candidatePriceAmount ||
              candidatePriceAmount < 1
            }
          >
            {pending ? "Saving…" : "Create pricing rule"}
          </Button>
        </form>
      </details>
    </Card>
  );
}

export function PricingRuleEditor({ rule }: { rule: AdminPricingRule }) {
  const router = useRouter();
  const [candidatePriceAmount, setCandidatePriceAmount] = useState(
    rule.candidatePriceAmount,
  );
  const [expertPayoutAmount, setExpertPayoutAmount] = useState(
    rule.expertPayoutAmount,
  );
  const [isActive, setIsActive] = useState(rule.isActive);
  const [error, setError] = useState<unknown>(null);
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);

    try {
      await apiRequest(`/admin/pricing-rules/${rule.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          candidatePriceAmount,
          expertPayoutAmount,
          isActive,
        }),
      });
      router.refresh();
    } catch (caught) {
      setError(caught);
    } finally {
      setPending(false);
    }
  }

  return (
    <details className="mt-3 border-t border-border pt-3">
      <summary className="flex min-h-11 cursor-pointer items-center text-xs font-semibold text-primary-700">
        Edit rule
      </summary>
      <form onSubmit={submit} className="mt-3 space-y-3">
        {error ? <Alert variant="danger">{errorMessage(error)}</Alert> : null}
        <div className="grid gap-3 sm:grid-cols-2">
          <Field id={`price-${rule.id}`} label="Candidate price">
            <Input
              type="number"
              min={1}
              value={candidatePriceAmount}
              onChange={(event) =>
                setCandidatePriceAmount(Number(event.target.value))
              }
            />
          </Field>
          <Field id={`payout-${rule.id}`} label="Expert payout">
            <Input
              type="number"
              min={0}
              value={expertPayoutAmount}
              onChange={(event) =>
                setExpertPayoutAmount(Number(event.target.value))
              }
            />
          </Field>
        </div>
        <label className="flex min-h-11 items-center gap-2 text-sm text-foreground">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(event) => setIsActive(event.target.checked)}
            className="h-4 w-4 rounded border-border"
          />
          Active
        </label>
        <Button
          type="submit"
          size="sm"
          disabled={pending || expertPayoutAmount >= candidatePriceAmount}
        >
          {pending ? "Saving…" : "Save changes"}
        </Button>
        <p className="text-xs text-muted">
          Existing bookings keep their original price snapshot.
        </p>
      </form>
    </details>
  );
}
