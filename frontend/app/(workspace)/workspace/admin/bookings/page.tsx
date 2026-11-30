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
  bookingStatusLabels,
  bookingStatusStyles,
  formatDateTime,
  formatMoney,
} from "@/lib/labels";
import { fetchServerApi } from "@/lib/session";
import type { AdminBookingsResponse, BookingStatus } from "@/lib/types";

export const metadata: Metadata = {
  title: "Bookings",
};

export const instant = false;

const statuses: BookingStatus[] = [
  "PENDING_EXPERT_APPROVAL",
  "APPROVED_PENDING_PAYMENT",
  "CONFIRMED",
  "IN_PROGRESS",
  "COMPLETED_PENDING_FEEDBACK",
  "COMPLETED",
  "CANCELLED",
  "DECLINED",
  "EXPIRED",
];

function buildHref(input: { status?: string; q?: string; page?: number }) {
  const params = new URLSearchParams();
  if (input.status) params.set("status", input.status);
  if (input.q) params.set("q", input.q);
  if (input.page && input.page > 1) params.set("page", String(input.page));
  const query = params.toString();
  return query
    ? `/workspace/admin/bookings?${query}`
    : "/workspace/admin/bookings";
}

export default async function AdminBookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const status = statuses.includes(params.status as BookingStatus)
    ? (params.status as BookingStatus)
    : undefined;
  const q = params.q?.trim() ?? "";
  const page = Math.max(1, Number(params.page) || 1);
  const query = new URLSearchParams({ page: String(page), limit: "20" });
  if (status) query.set("status", status);
  if (q) query.set("q", q);

  const response = await fetchServerApi<AdminBookingsResponse>(
    `/admin/bookings?${query.toString()}`,
  );

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Operations"
        title="Bookings"
        description="Inspect the lifecycle, payment, and refund state of every booking."
      />

      <AdminFilterForm hidden={{ status }}>
        <Field
          id="booking-q"
          label="Search candidate or expert"
          className="flex-1"
        >
          <Input name="q" defaultValue={q} placeholder="Name or email" />
        </Field>
      </AdminFilterForm>

      <AdminTabs
        label="Booking status"
        tabs={[
          {
            label: "All",
            href: buildHref({ q }),
            active: !status,
          },
          ...statuses.map((value) => ({
            label: bookingStatusLabels[value],
            href: buildHref({ status: value, q }),
            active: status === value,
          })),
        ]}
      />

      {!response ? (
        <ErrorState
          title="Bookings could not be loaded"
          description="Refresh the page to try again."
        />
      ) : response.bookings.length === 0 ? (
        <EmptyState
          title="No bookings match these filters"
          description="Try a different status or search term."
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-[40rem] divide-y divide-border text-sm">
              <thead className="bg-surface-muted text-left text-overline uppercase text-muted">
                <tr>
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
                    Payment
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Created
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {response.bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td className="px-4 py-3">
                      <Link
                        href={`/workspace/admin/bookings/${booking.id}`}
                        className="inline-flex min-h-11 items-center font-medium text-foreground hover:text-primary-700"
                      >
                        {booking.candidate.name} with {booking.expert.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-muted">
                        {formatDateTime(booking.startsAt)} ·{" "}
                        {booking.durationMinutes} min
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <Badge className={bookingStatusStyles[booking.status]}>
                        {bookingStatusLabels[booking.status]}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-foreground">
                      {booking.priceAmount !== null && booking.currency
                        ? formatMoney(booking.priceAmount, booking.currency)
                        : "Unpriced"}
                      {booking.refundedAmount > 0 && booking.refundCurrency ? (
                        <p className="mt-0.5 text-xs text-info">
                          {formatMoney(
                            booking.refundedAmount,
                            booking.refundCurrency,
                          )}{" "}
                          refunded
                        </p>
                      ) : null}
                    </td>
                    <td className="px-4 py-3 text-muted">
                      {booking.payment?.status ?? "None"}
                    </td>
                    <td className="px-4 py-3 text-muted">
                      {formatDateTime(booking.createdAt)}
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
          label="bookings"
          buildHref={(nextPage) => buildHref({ status, q, page: nextPage })}
        />
      ) : null}
    </div>
  );
}
