import type { Metadata } from "next";
import Link from "next/link";

import { AdminFilterForm, AdminPagination } from "@/components/admin/admin-ui";
import {
  Card,
  EmptyState,
  ErrorState,
  Field,
  Input,
  PageHeader,
} from "@/components/ui";
import { formatDateTime, formatMoney } from "@/lib/labels";
import { fetchServerApi } from "@/lib/session";
import type { AdminRefundsResponse } from "@/lib/types";

export const metadata: Metadata = {
  title: "Refunds",
};

export const instant = false;

export default async function AdminRefundsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const page = Math.max(1, Number(params.page) || 1);
  const query = new URLSearchParams({ page: String(page), limit: "20" });
  if (q) query.set("q", q);

  const response = await fetchServerApi<AdminRefundsResponse>(
    `/admin/refunds?${query.toString()}`,
  );

  function buildHref(nextPage: number) {
    const next = new URLSearchParams({
      ...(q ? { q } : {}),
      page: String(nextPage),
    });
    return `/workspace/admin/refunds?${next.toString()}`;
  }

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Finance"
        title="Refund records"
        description="Manual refunds recorded by administrators after a cancellation. These entries document an offline refund; Mockoraa does not move money."
      />

      <AdminFilterForm>
        <Field
          id="refund-q"
          label="Search reason, candidate, or expert"
          className="flex-1"
        >
          <Input name="q" defaultValue={q} />
        </Field>
      </AdminFilterForm>

      {!response ? (
        <ErrorState
          title="Refund records could not be loaded"
          description="Refresh the page to try again."
        />
      ) : response.refunds.length === 0 ? (
        <EmptyState
          title="No refund records yet"
          description="Record a refund while cancelling a booking."
        />
      ) : (
        <div className="space-y-3">
          {response.refunds.map((refund) => (
            <Card key={refund.id} className="p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <Link
                    href={`/workspace/admin/bookings/${refund.booking.id}`}
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-foreground hover:text-primary-700"
                  >
                    {refund.booking.candidate.name} with{" "}
                    {refund.booking.expert.name}
                  </Link>
                  <p className="-mt-1 text-xs text-muted">
                    {formatDateTime(refund.createdAt)} · recorded by{" "}
                    {refund.recordedBy.name}
                  </p>
                </div>
                <p className="text-lg font-semibold text-foreground">
                  {formatMoney(refund.amount, refund.currency)}
                </p>
              </div>
              <p className="mt-3 rounded-control bg-surface-muted px-3 py-2 text-sm text-muted">
                {refund.reason}
              </p>
              {refund.payment ? (
                <p className="mt-2 text-xs text-muted">
                  Payment {refund.payment.id.slice(0, 8)} ·{" "}
                  {refund.payment.status}
                </p>
              ) : null}
            </Card>
          ))}
        </div>
      )}

      {response ? (
        <AdminPagination
          page={response.pagination.page}
          totalPages={response.pagination.totalPages}
          total={response.pagination.total}
          label="refunds"
          buildHref={buildHref}
        />
      ) : null}
    </div>
  );
}
