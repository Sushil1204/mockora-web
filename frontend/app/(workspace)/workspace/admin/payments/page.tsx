import type { Metadata } from "next";
import Link from "next/link";

import {
  AdminFilterForm,
  AdminPagination,
  AdminTabs,
} from "@/components/admin/admin-ui";
import {
  Badge,
  Card,
  EmptyState,
  ErrorState,
  Field,
  Input,
  PageHeader,
} from "@/components/ui";
import {
  formatDateTime,
  formatMoney,
  paymentStatusLabels,
  paymentStatusStyles,
} from "@/lib/labels";
import { fetchServerApi } from "@/lib/session";
import type { AdminPaymentsResponse, PaymentStatus } from "@/lib/types";

export const metadata: Metadata = {
  title: "Payments",
};

export const instant = false;

const statuses: PaymentStatus[] = [
  "SUCCEEDED",
  "PENDING",
  "FAILED",
  "CANCELLED",
  "REFUND_PENDING",
  "REFUNDED",
  "CREATED",
];

function buildHref(input: { status?: string; q?: string; page?: number }) {
  const params = new URLSearchParams();
  if (input.status) params.set("status", input.status);
  if (input.q) params.set("q", input.q);
  if (input.page && input.page > 1) params.set("page", String(input.page));
  const query = params.toString();
  return query
    ? `/workspace/admin/payments?${query}`
    : "/workspace/admin/payments";
}

export default async function AdminPaymentsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const status = statuses.includes(params.status as PaymentStatus)
    ? (params.status as PaymentStatus)
    : undefined;
  const q = params.q?.trim() ?? "";
  const page = Math.max(1, Number(params.page) || 1);
  const query = new URLSearchParams({ page: String(page), limit: "20" });
  if (status) query.set("status", status);
  if (q) query.set("q", q);

  const response = await fetchServerApi<AdminPaymentsResponse>(
    `/admin/payments?${query.toString()}`,
  );

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Finance"
        title="Payments"
        description="Razorpay payment attempts and their captured, failed, and refunded states."
      />

      <AdminFilterForm hidden={{ status }}>
        <Field
          id="payment-q"
          label="Search candidate or expert"
          className="flex-1"
        >
          <Input name="q" defaultValue={q} placeholder="Name or email" />
        </Field>
      </AdminFilterForm>

      <AdminTabs
        label="Payment status"
        tabs={[
          {
            label: "All",
            href: buildHref({ q }),
            active: !status,
          },
          ...statuses.map((value) => ({
            label: paymentStatusLabels[value],
            href: buildHref({ status: value, q }),
            active: status === value,
          })),
        ]}
      />

      {!response ? (
        <ErrorState
          title="Payments could not be loaded"
          description="Refresh the page to try again."
        />
      ) : response.payments.length === 0 ? (
        <EmptyState
          title="No payments match these filters"
          description="Try a different status or search term."
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-[40rem] divide-y divide-border text-sm">
              <thead className="bg-surface-muted text-left text-overline uppercase text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Payment
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Booking
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Status
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Amount
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Created
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {response.payments.map((payment) => (
                  <tr key={payment.id}>
                    <td className="px-4 py-3">
                      <p className="font-medium text-foreground">
                        {payment.provider}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-muted">
                        {payment.providerPaymentReference ??
                          payment.id.slice(0, 8)}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/workspace/admin/bookings/${payment.booking.id}`}
                        className="inline-flex min-h-11 items-center font-medium text-foreground hover:text-primary-700"
                      >
                        {payment.booking.candidate.name} with{" "}
                        {payment.booking.expert.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-muted">
                        {formatDateTime(payment.booking.startsAt)}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <Badge className={paymentStatusStyles[payment.status]}>
                        {paymentStatusLabels[payment.status]}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-foreground">
                      {payment.amount !== null && payment.currency
                        ? formatMoney(payment.amount, payment.currency)
                        : "—"}
                    </td>
                    <td className="px-4 py-3 text-muted">
                      {formatDateTime(payment.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {response ? (
        <AdminPagination
          page={response.pagination.page}
          totalPages={response.pagination.totalPages}
          total={response.pagination.total}
          label="payments"
          buildHref={(nextPage) => buildHref({ status, q, page: nextPage })}
        />
      ) : null}
    </div>
  );
}
