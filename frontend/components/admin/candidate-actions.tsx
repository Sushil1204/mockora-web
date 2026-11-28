"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Alert, Button, Field, Textarea } from "@/components/ui";
import { apiRequest } from "@/lib/api";
import { errorMessage } from "@/lib/form-errors";
import type { AccountStatus } from "@/lib/types";

export function CandidateActions({
  userId,
  name,
  accountStatus,
}: {
  userId: string;
  name: string;
  accountStatus: AccountStatus;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [error, setError] = useState<unknown>(null);
  const [pending, setPending] = useState(false);

  const action = accountStatus === "SUSPENDED" ? "reactivate" : "suspend";

  async function submit() {
    setError(null);
    setPending(true);

    try {
      await apiRequest(`/admin/candidates/${userId}/${action}`, {
        method: "POST",
        body: JSON.stringify({ reason }),
      });
      setOpen(false);
      setReason("");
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
        className={
          action === "suspend"
            ? "border-error/30 bg-error-soft text-error hover:bg-error/10"
            : "border-success/30 bg-success-soft text-success hover:bg-success/10"
        }
      >
        {action === "suspend" ? "Suspend account" : "Reactivate account"}
      </Button>
    );
  }

  return (
    <div className="mt-3 w-full max-w-sm rounded-control border border-border bg-surface-muted p-3">
      {error ? (
        <Alert variant="danger" className="mb-2">
          {errorMessage(error)}
        </Alert>
      ) : null}
      <Field
        id={`reason-${userId}`}
        label={`Reason for ${
          action === "suspend" ? "suspension" : "reactivation"
        }`}
      >
        <Textarea
          rows={2}
          maxLength={500}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          className="resize-y text-xs"
          placeholder={`Explain why ${name}'s account is being ${
            action === "suspend" ? "suspended" : "reactivated"
          }.`}
        />
      </Field>
      <div className="mt-2 flex gap-2">
        <Button
          type="button"
          variant={action === "suspend" ? "danger" : "primary"}
          disabled={pending || reason.trim().length < 3}
          onClick={() => void submit()}
        >
          {pending ? "Saving…" : "Confirm"}
        </Button>
        <Button
          type="button"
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
