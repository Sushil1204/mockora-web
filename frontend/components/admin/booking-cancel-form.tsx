"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Alert, Button, Field, Input, Textarea } from "@/components/ui";
import { apiRequest } from "@/lib/api";
import { errorMessage } from "@/lib/form-errors";
import { formatMoney } from "@/lib/labels";

export function BookingCancelForm({
  bookingId,
  maxRefund,
  currency,
}: {
  bookingId: string;
  maxRefund: number;
  currency: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [refundAmount, setRefundAmount] = useState(0);
  const [error, setError] = useState<unknown>(null);
  const [pending, setPending] = useState(false);

  async function submit() {
    setError(null);
    setPending(true);

    try {
      await apiRequest(`/admin/bookings/${bookingId}/cancel`, {
        method: "POST",
        body: JSON.stringify({ reason, refundAmount }),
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
        variant="danger"
        onClick={() => setOpen(true)}
        className="border border-error/30 bg-error-soft text-error hover:bg-error/10"
      >
        Cancel booking
      </Button>
    );
  }

  return (
    <div className="rounded-card border border-error/20 bg-error-soft/40 p-4">
      <h2 className="text-sm font-semibold text-foreground">
        Cancel this booking
      </h2>
      <p className="mt-1 text-xs leading-relaxed text-muted">
        This releases the slot and records the action in the audit log. A refund
        record is only a manual ledger entry; Mockoraa does not move money.
      </p>

      {error ? (
        <Alert variant="danger" className="mt-3">
          {errorMessage(error)}
        </Alert>
      ) : null}

      <div className="mt-4 space-y-3">
        <Field
          id="cancel-reason"
          label="Reason (recorded for the booking and audit log)"
        >
          <Textarea
            rows={3}
            maxLength={500}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            className="resize-y"
          />
        </Field>
        <Field
          id="refund-amount"
          label="Manual refund amount"
          hint={`Maximum refundable: ${formatMoney(maxRefund, currency)}.`}
        >
          <Input
            type="number"
            min={0}
            max={maxRefund}
            step={1}
            value={refundAmount}
            onChange={(event) => setRefundAmount(Number(event.target.value))}
          />
        </Field>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          type="button"
          variant="danger"
          disabled={
            pending ||
            reason.trim().length < 5 ||
            refundAmount < 0 ||
            refundAmount > maxRefund
          }
          onClick={() => void submit()}
        >
          {pending ? "Cancelling…" : "Confirm cancellation"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          disabled={pending}
          onClick={() => {
            setOpen(false);
            setReason("");
            setRefundAmount(0);
            setError(null);
          }}
        >
          Keep booking
        </Button>
      </div>
    </div>
  );
}
