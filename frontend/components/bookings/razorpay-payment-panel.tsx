"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import { Alert, Badge, Button, Card } from "@/components/ui";
import { ApiError, apiRequest } from "@/lib/api";
import { formatMoney } from "@/lib/labels";
import type {
  BookingPaymentStatusResponse,
  Payment,
  RazorpayCheckout,
  RazorpayOrderResponse,
} from "@/lib/types";

type Stage =
  | "ready"
  | "creating"
  | "checkout"
  | "verifying"
  | "success"
  | "failed"
  | "unknown"
  | "expired"
  | "unavailable";

type RazorpayResponse = {
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
};

type RazorpayInstance = {
  open: () => void;
  on: (event: string, handler: (payload: unknown) => void) => void;
};

type RazorpayConstructor = new (
  options: Record<string, unknown>,
) => RazorpayInstance;

const CHECKOUT_SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";
const POLL_ATTEMPTS = 10;
const POLL_DELAY_MS = 2_000;

let scriptPromise: Promise<boolean> | null = null;

function loadCheckoutScript(): Promise<boolean> {
  if (typeof window === "undefined") {
    return Promise.resolve(false);
  }

  const existing = (window as unknown as { Razorpay?: RazorpayConstructor })
    .Razorpay;

  if (existing) {
    return Promise.resolve(true);
  }

  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise<boolean>((resolve) => {
    const script = document.createElement("script");
    script.src = CHECKOUT_SCRIPT;
    script.async = true;
    script.onload = () => {
      const loaded = Boolean(
        (window as unknown as { Razorpay?: RazorpayConstructor }).Razorpay,
      );
      resolve(loaded);
    };
    script.onerror = () => {
      scriptPromise = null;
      resolve(false);
    };
    document.body.appendChild(script);
  });

  return scriptPromise;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function RazorpayPaymentPanel({
  bookingId,
  amount,
  currency,
  candidateName,
  candidateEmail,
}: {
  bookingId: string;
  amount: number | null;
  currency: string | null;
  candidateName?: string;
  candidateEmail?: string;
}) {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>("ready");
  const [payment, setPayment] = useState<Payment | null>(null);
  const [checkout, setCheckout] = useState<RazorpayCheckout | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const busy = stage === "creating" || stage === "verifying";
  const checkoutRef = useRef<RazorpayInstance | null>(null);

  async function startPayment() {
    if (busy) {
      return;
    }

    setStage("creating");
    setError(null);
    setNotice(null);

    try {
      const response = await apiRequest<RazorpayOrderResponse>(
        `/bookings/${bookingId}/razorpay-order`,
        {
          method: "POST",
          headers: {
            "Idempotency-Key": `razorpay_${crypto.randomUUID()}`,
          },
        },
      );

      setPayment(response.payment);
      setCheckout(response.checkout);

      const loaded = await loadCheckoutScript();

      if (!loaded) {
        setStage("failed");
        setError(
          "The secure checkout could not load. Check your connection and try again.",
        );
        return;
      }

      openCheckout(response.checkout);
    } catch (requestError) {
      handleRequestError(requestError);
    }
  }

  function openCheckout(data: RazorpayCheckout) {
    const Razorpay = (window as unknown as { Razorpay?: RazorpayConstructor })
      .Razorpay;

    if (!Razorpay) {
      setStage("failed");
      setError(
        "The secure checkout is unavailable. Refresh the page and try again.",
      );
      return;
    }

    const instance = new Razorpay({
      key: data.keyId,
      order_id: data.orderId,
      amount: data.amount,
      currency: data.currency,
      name: data.name,
      description: data.description,
      prefill: {
        ...(candidateName ? { name: candidateName } : {}),
        ...(candidateEmail ? { email: candidateEmail } : {}),
      },
      handler: (response: RazorpayResponse) => {
        void verifyCheckout(response);
      },
      modal: {
        ondismiss: () => {
          void handleDismissed();
        },
      },
    });

    instance.on("payment.failed", () => {
      setNotice(
        "Razorpay reported that the attempt failed. We are checking the authoritative status.",
      );
      void pollStatus();
    });

    checkoutRef.current = instance;
    setStage("checkout");
    instance.open();
  }

  async function verifyCheckout(response: RazorpayResponse) {
    if (
      !response.razorpay_order_id ||
      !response.razorpay_payment_id ||
      !response.razorpay_signature
    ) {
      setStage("unknown");
      setError(
        "Checkout completed but the response was incomplete. We are checking your payment status — do not pay again.",
      );
      await pollStatus();
      return;
    }

    setStage("verifying");
    setError(null);

    try {
      await apiRequest<BookingPaymentStatusResponse>(
        "/payments/razorpay/verify",
        {
          method: "POST",
          body: JSON.stringify({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          }),
        },
      );

      await pollStatus();
    } catch (requestError) {
      const apiError = requestError instanceof ApiError ? requestError : null;

      if (apiError?.code === "PAYMENT_NOT_CAPTURED") {
        setNotice("Payment is still being captured. Checking status…");
        await pollStatus();
        return;
      }

      if (apiError?.code === "PAYMENT_SIGNATURE_INVALID") {
        setStage("unknown");
        setError(
          "We could not verify this payment. Do not pay again — contact support with your payment reference.",
        );
        return;
      }

      setNotice(
        "We could not reach the server after checkout. Checking payment status…",
      );
      await pollStatus();
    }
  }

  async function handleDismissed() {
    setStage("checkout");
    setNotice(
      "Checkout was closed. Closing checkout does not mean the payment failed — checking status.",
    );
    await pollStatus();
  }

  async function pollStatus() {
    setStage("verifying");

    for (let attempt = 0; attempt < POLL_ATTEMPTS; attempt += 1) {
      const status = await fetchStatus();

      if (status) {
        const finished = applyStatus(status);

        if (finished) {
          return;
        }
      }

      await sleep(POLL_DELAY_MS);
    }

    setStage("unknown");
    setError(
      "We have not received a final payment confirmation yet. Do not pay again; check the status again in a moment.",
    );
  }

  async function checkStatus() {
    setStage("verifying");
    setError(null);
    setNotice(null);

    const status = await fetchStatus();

    if (!status) {
      setStage("unknown");
      setError(
        "We could not check the payment status. Check your connection and try again.",
      );
      return;
    }

    if (!applyStatus(status)) {
      setStage("unknown");
      setError(
        "Your payment is still being confirmed. Do not pay again; check the status again shortly.",
      );
    }
  }

  async function fetchStatus() {
    try {
      return await apiRequest<BookingPaymentStatusResponse>(
        `/bookings/${bookingId}/payment-status`,
      );
    } catch {
      return null;
    }
  }

  function applyStatus(status: BookingPaymentStatusResponse): boolean {
    setPayment(status.payment);
    setCheckout(status.checkout);

    if (status.booking.status === "CONFIRMED") {
      setStage("success");
      router.refresh();
      return true;
    }

    if (status.booking.status === "EXPIRED") {
      setStage("expired");
      setError(
        "This booking expired because payment was not completed in time. The slot has been released.",
      );
      return true;
    }

    if (status.payment?.status === "SUCCEEDED") {
      setStage("unknown");
      setError(
        status.payment.reviewReason ??
          "Your payment was captured but the booking needs a manual review. Contact support with your payment reference.",
      );
      return true;
    }

    if (status.payment?.status === "FAILED") {
      setStage("failed");
      setError(
        status.payment.failureReason ??
          "The payment failed. No charge was completed.",
      );
      return true;
    }

    if (["CREATED", "PENDING"].includes(status.payment?.status ?? "")) {
      setStage("verifying");
      return false;
    }

    return false;
  }

  function handleRequestError(requestError: unknown) {
    const apiError = requestError instanceof ApiError ? requestError : null;

    setError(
      apiError?.message ??
        "We could not start the payment. Check your connection and try again.",
    );

    if (apiError?.code === "BOOKING_EXPIRED") {
      setStage("expired");
      router.refresh();
      return;
    }

    if (apiError?.code === "PAYMENT_PROVIDER_UNAVAILABLE") {
      setStage("unavailable");
      return;
    }

    if (
      apiError?.code === "PAYMENT_STATUS_UNKNOWN" ||
      apiError?.code === "PAYMENT_INITIALIZING"
    ) {
      setStage("unknown");
      return;
    }

    setStage("failed");
  }

  return (
    <Card className="mt-6 border-primary/20 bg-primary-50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-primary-800">
          Secure payment
        </h2>
        <Badge variant="info" className="bg-surface">
          Razorpay
        </Badge>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-primary-800">
        {amount !== null && currency
          ? `Pay ${formatMoney(amount, currency)} to confirm this booking.`
          : "Payment is unavailable for this booking."}{" "}
        Payment is verified by the backend; closing the checkout window does not
        cancel a successful payment.
      </p>

      {stage === "ready" ? (
        <Button
          type="button"
          onClick={() => void startPayment()}
          disabled={busy || amount === null || !currency}
          className="mt-4"
        >
          Pay now
        </Button>
      ) : null}

      {stage === "creating" ? (
        <p className="mt-4 text-sm text-primary-800" aria-live="polite">
          Creating a secure payment order…
        </p>
      ) : null}

      {stage === "checkout" && checkout ? (
        <div className="mt-4 rounded-control border border-primary/20 bg-surface p-4">
          <p className="text-sm font-medium text-foreground">
            Complete the payment in the Razorpay window.
          </p>
          <Button
            type="button"
            variant="secondary"
            onClick={() => openCheckout(checkout)}
            className="mt-3"
          >
            Reopen secure checkout
          </Button>
        </div>
      ) : null}

      {stage === "verifying" ? (
        <p className="mt-4 text-sm text-primary-800" aria-live="polite">
          Confirming your payment with Razorpay… This can take a few seconds.
        </p>
      ) : null}

      {stage === "success" ? (
        <Alert variant="success" className="mt-3">
          Payment successful. Your booking is confirmed.
        </Alert>
      ) : null}

      {stage === "expired" ? (
        <div className="mt-4 rounded-control border border-warning/30 bg-surface p-4">
          <p className="text-sm font-medium text-foreground">
            This booking is no longer payable.
          </p>
          <p className="mt-1 text-xs text-muted">
            Book another slot with this expert or someone else.
          </p>
          <Link
            href="/experts"
            className="mt-3 inline-flex text-sm font-semibold text-primary-700 hover:underline"
          >
            Browse experts
          </Link>
        </div>
      ) : null}

      {stage === "failed" ? (
        <div className="mt-4 rounded-control border border-error/20 bg-surface p-4">
          <p className="text-sm font-medium text-error">
            The payment was not completed.
          </p>
          <Button
            type="button"
            variant="secondary"
            onClick={() => void startPayment()}
            disabled={busy}
            className="mt-3"
          >
            Try payment again
          </Button>
        </div>
      ) : null}

      {stage === "unknown" || stage === "unavailable" ? (
        <div className="mt-4 rounded-control border border-warning/30 bg-surface p-4">
          <p className="text-sm font-medium text-foreground">
            {stage === "unavailable"
              ? "Online payments are unavailable right now."
              : "Payment status needs confirmation."}
          </p>
          {stage === "unknown" ? (
            <Button
              type="button"
              variant="secondary"
              onClick={() => void checkStatus()}
              disabled={busy}
              className="mt-3"
            >
              Check payment status
            </Button>
          ) : (
            <p className="mt-1 text-xs text-muted">
              Retry shortly or contact support. Your booking is still held until
              the payment deadline.
            </p>
          )}
        </div>
      ) : null}

      <div aria-live="polite">
        {notice ? (
          <Alert variant="info" className="mt-3">
            {notice}
          </Alert>
        ) : null}
        {error ? (
          <Alert variant="danger" className="mt-3">
            {error}
          </Alert>
        ) : null}
        {payment?.providerPaymentId ? (
          <p className="mt-2 text-[11px] text-muted">
            Payment reference: {payment.providerPaymentId}
          </p>
        ) : null}
      </div>
    </Card>
  );
}
