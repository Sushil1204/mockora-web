import type { Metadata } from "next";
import Link from "next/link";

import {
  Badge,
  Card,
  CardHeader,
  ErrorState,
  PageHeader,
} from "@/components/ui";
import { fetchServerApi } from "@/lib/session";
import { bookingStatusLabels, formatDateTime, formatMoney } from "@/lib/labels";
import type { AdminAnalytics } from "@/lib/types";

export const metadata: Metadata = {
  title: "Admin overview",
};

export const instant = false;

export default async function AdminOverviewPage() {
  const analytics = await fetchServerApi<AdminAnalytics>("/admin/analytics");

  if (!analytics) {
    return (
      <div className="space-y-6">
        <PageHeader
          eyebrow="Operations"
          title="Operations console"
          description="Manage people, bookings, pricing, finances, and quality. Sensitive actions are recorded in the audit log."
        />
        <ErrorState
          title="Operational metrics could not be loaded"
          description="Refresh the page to try again."
        />
      </div>
    );
  }

  const gross = analytics.payments.grossByCurrency[0];
  const refunds = analytics.refunds.byCurrency[0];
  const eligible = analytics.payouts.filter(
    (entry) => entry.status === "ELIGIBLE",
  );

  const stats = [
    { label: "Candidates", value: analytics.users.candidates },
    { label: "Approved experts", value: analytics.users.approvedExperts },
    {
      label: "Pending applications",
      value: analytics.users.pendingApplications,
    },
    {
      label: "Upcoming interviews",
      value: analytics.bookings.upcomingInterviews,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations"
        title="Operations console"
        description="Manage people, bookings, pricing, finances, and quality. Sensitive actions are recorded in the audit log."
      />

      <section
        aria-label="Totals"
        className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-4"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="bg-surface px-5 py-5">
            <p className="text-overline font-semibold uppercase text-muted">
              {stat.label}
            </p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
              {stat.value}
            </p>
          </div>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="p-5">
          <p className="text-overline font-semibold uppercase text-muted">
            Successful mock payments
          </p>
          <p className="mt-2 text-2xl font-semibold text-foreground">
            {gross ? formatMoney(gross.amount, gross.currency) : "—"}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {analytics.payments.successfulCount} payments · simulated, not real
            revenue
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-overline font-semibold uppercase text-muted">
            Manual refunds recorded
          </p>
          <p className="mt-2 text-2xl font-semibold text-foreground">
            {refunds ? formatMoney(refunds.amount, refunds.currency) : "—"}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {analytics.refunds.count} records · no money moved by Mockoraa
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-overline font-semibold uppercase text-muted">
            Eligible expert payouts
          </p>
          <p className="mt-2 text-2xl font-semibold text-foreground">
            {eligible.length > 0
              ? eligible
                  .map((entry) => formatMoney(entry.amount, entry.currency))
                  .join(" · ")
              : "—"}
          </p>
          <Link
            href="/workspace/admin/payouts"
            className="mt-2 inline-flex min-h-11 items-center text-xs font-semibold text-primary-700 hover:text-primary-800"
          >
            Open payout ledger
          </Link>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <Card className="p-6">
          <CardHeader
            title="Recent bookings"
            action={
              <Link
                href="/workspace/admin/bookings"
                className="inline-flex min-h-11 items-center text-xs font-semibold text-primary-700 hover:text-primary-800"
              >
                View all
              </Link>
            }
          />
          {analytics.recentBookings.length === 0 ? (
            <p className="mt-4 text-sm text-muted">No bookings yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-border">
              {analytics.recentBookings.map((booking) => (
                <li key={booking.id} className="py-3 first:pt-0 last:pb-0">
                  <Link
                    href={`/workspace/admin/bookings/${booking.id}`}
                    className="flex min-h-11 flex-wrap items-center justify-between gap-2 rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-foreground">
                        {booking.candidateName} with {booking.expertName}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted">
                        {formatDateTime(booking.startsAt)}
                      </span>
                    </span>
                    <Badge variant="neutral">
                      {bookingStatusLabels[booking.status]}
                    </Badge>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-6">
          <CardHeader
            title="Recent admin activity"
            action={
              <Link
                href="/workspace/admin/audit-logs"
                className="inline-flex min-h-11 items-center text-xs font-semibold text-primary-700 hover:text-primary-800"
              >
                Audit log
              </Link>
            }
          />
          {analytics.recentActivity.length === 0 ? (
            <p className="mt-4 text-sm text-muted">
              No sensitive admin actions recorded yet.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-border">
              {analytics.recentActivity.map((entry) => (
                <li key={entry.id} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-sm font-medium text-foreground">
                    {entry.action.replaceAll("_", " ").toLowerCase()}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {entry.actor?.name ?? "System"} ·{" "}
                    {formatDateTime(entry.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </section>

      <Card className="p-6">
        <CardHeader title="Booking pipeline" />
        {analytics.bookings.byStatus.length === 0 ? (
          <p className="mt-4 text-sm text-muted">No bookings yet.</p>
        ) : (
          <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {analytics.bookings.byStatus.map((entry) => (
              <div
                key={entry.status}
                className="flex items-center justify-between gap-3 rounded-control border border-border px-3 py-2"
              >
                <dt className="text-sm text-muted">
                  {bookingStatusLabels[entry.status]}
                </dt>
                <dd className="text-sm font-semibold text-foreground">
                  {entry.count}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </Card>
    </div>
  );
}
