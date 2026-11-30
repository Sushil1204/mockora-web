"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Alert, Button, Field, Input } from "@/components/ui";
import { apiRequest } from "@/lib/api";
import { errorMessage } from "@/lib/form-errors";

export function PayoutMarkPaid({
  payoutId,
  amountLabel,
}: {
  payoutId: string;
  amountLabel: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [error, setError] = useState<unknown>(null);
  const [pending, setPending] = useState(false);

  async function submit() {
    setError(null);
    setPending(true);

    try {
      await apiRequest(`/admin/payouts/${payoutId}/mark-paid`, {
        method: "POST",
        body: JSON.stringify({ reason: reason.trim() || undefined }),
      });
      setOpen(false);
      router.refresh();
    } catch (caught) {
      setError(caught);
    } finally {
      setPending(false);
    }
  }

  if (!open) {
    return (
      <Button
        type="button"
        variant="secondary"
        onClick={() => setOpen(true)}
        className="border-success/30 bg-success-soft text-success hover:bg-success/10"
      >
        Mark paid
      </Button>
    );
  }

  return (
    <div className="mt-3 rounded-control border border-border bg-surface-muted p-3">
      <p className="text-xs leading-relaxed text-muted">
        Record that {amountLabel} was paid to the expert outside Mockoraa. This
        does not transfer money.
      </p>
      {error ? (
        <Alert variant="danger" className="mt-2">
          {errorMessage(error)}
        </Alert>
      ) : null}
      <Field
        id={`payout-note-${payoutId}`}
        label="Payment note (optional)"
        className="mt-3"
      >
        <Input
          value={reason}
          maxLength={500}
          onChange={(event) => setReason(event.target.value)}
          placeholder="Bank transfer reference"
          className="text-xs"
        />
      </Field>
      <div className="mt-2 flex gap-2">
        <Button
          type="button"
          size="sm"
          className="bg-success hover:bg-success/90"
          disabled={pending}
          onClick={() => void submit()}
        >
          {pending ? "Saving…" : "Confirm paid"}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={pending}
          onClick={() => {
            setOpen(false);
            setReason("");
            setError(null);
          }}
        >
          Cancel
        </Button>
      </div>
    </div>
  );
}
