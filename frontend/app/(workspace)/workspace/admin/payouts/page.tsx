import type { Metadata } from "next";
import Link from "next/link";

import {
  AdminFilterForm,
  AdminPagination,
  AdminTabs,
} from "@/components/admin/admin-ui";
import { PayoutMarkPaid } from "@/components/admin/payout-mark-paid";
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
  payoutStatusLabels,
  payoutStatusStyles,
} from "@/lib/labels";
import { fetchServerApi } from "@/lib/session";
import type { AdminPayoutStatus, AdminPayoutsResponse } from "@/lib/types";

export const metadata: Metadata = {
  title: "Payouts",
};

export const instant = false;

const statuses: AdminPayoutStatus[] = [
  "ELIGIBLE",
  "PENDING",
  "PAID",
  "PROCESSING",
  "FAILED",
  "REVERSED",
];

function buildHref(input: { status?: string; q?: string; page?: number }) {
  const params = new URLSearchParams();
  if (input.status) params.set("status", input.status);
  if (input.q) params.set("q", input.q);
  if (input.page && input.page > 1) params.set("page", String(input.page));
  const query = params.toString();
  return query
    ? `/workspace/admin/payouts?${query}`
    : "/workspace/admin/payouts";
}

export default async function AdminPayoutsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const status = statuses.includes(params.status as AdminPayoutStatus)
    ? (params.status as AdminPayoutStatus)
    : undefined;
  const q = params.q?.trim() ?? "";
  const page = Math.max(1, Number(params.page) || 1);
  const query = new URLSearchParams({ page: String(page), limit: "20" });
  if (status) query.set("status", status);
  if (q) query.set("q", q);

  const response = await fetchServerApi<AdminPayoutsResponse>(
    `/admin/payouts?${query.toString()}`,
  );

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Finance"
        title="Expert payout ledger"
        description="Entries become eligible when a completed booking has its feedback report. Marking paid records an offline transfer; Mockoraa does not process real payouts."
      />

      <AdminFilterForm hidden={{ status }}>
        <Field
          id="payout-q"
          label="Search expert or candidate"
          className="flex-1"
        >
          <Input name="q" defaultValue={q} />
        </Field>
      </AdminFilterForm>

      <AdminTabs
        label="Payout status"
        tabs={[
          {
            label: "All",
            href: buildHref({ q }),
            active: !status,
          },
          ...statuses.map((value) => ({
            label: payoutStatusLabels[value],
            href: buildHref({ status: value, q }),
            active: status === value,
          })),
        ]}
      />

      {!response ? (
        <ErrorState
          title="Payout entries could not be loaded"
          description="Refresh the page to try again."
        />
      ) : response.payouts.length === 0 ? (
        <EmptyState
          title="No payout entries match these filters"
          description="Entries appear automatically when a priced booking is completed with feedback."
        />
      ) : (
        <div className="space-y-3">
          {response.payouts.map((payout) => (
            <Card key={payout.id} className="p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {payout.expert.name}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {payout.expert.email}
                  </p>
                  <Link
                    href={`/workspace/admin/bookings/${payout.booking.id}`}
                    className="inline-flex min-h-11 items-center text-xs font-medium text-primary-700 hover:underline"
                  >
                    Booking {payout.booking.id.slice(0, 8)} ·{" "}
                    {payout.booking.candidateName}
                  </Link>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-foreground">
                    {formatMoney(payout.amount, payout.currency)}
                  </p>
                  <Badge
                    className={`mt-1 ${payoutStatusStyles[payout.status]}`}
                  >
                    {payoutStatusLabels[payout.status]}
                  </Badge>
                </div>
              </div>

              <p className="mt-3 text-xs text-muted">
                Created {formatDateTime(payout.createdAt)}
                {payout.eligibleAt
                  ? ` · eligible ${formatDateTime(payout.eligibleAt)}`
                  : ""}
                {payout.paidAt
                  ? ` · paid ${formatDateTime(payout.paidAt)}`
                  : ""}
                {payout.paidBy ? ` by ${payout.paidBy.name}` : ""}
              </p>

              {payout.status === "ELIGIBLE" ? (
                <PayoutMarkPaid
                  payoutId={payout.id}
                  amountLabel={formatMoney(payout.amount, payout.currency)}
                />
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
          label="payouts"
          buildHref={(nextPage) => buildHref({ status, q, page: nextPage })}
        />
      ) : null}
    </div>
  );
}
