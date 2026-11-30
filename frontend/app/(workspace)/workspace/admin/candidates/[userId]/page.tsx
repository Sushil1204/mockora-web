import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CandidateActions } from "@/components/admin/candidate-actions";
import { Avatar, Badge, Card, CardHeader } from "@/components/ui";
import {
  accountStatusLabels,
  accountStatusStyles,
  bookingStatusLabels,
  careerStageLabels,
  formatDateTime,
  formatMoney,
} from "@/lib/labels";
import { fetchServerApi } from "@/lib/session";
import type { AdminCandidateResponse } from "@/lib/types";

export const metadata: Metadata = {
  title: "Candidate detail",
};

export const instant = false;

export default async function AdminCandidateDetailPage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = await params;
  const response = await fetchServerApi<AdminCandidateResponse>(
    `/admin/candidates/${userId}`,
  );

  if (!response) {
    notFound();
  }

  const candidate = response.candidate;

  const facts = [
    {
      label: "Career stage",
      value: candidate.profile?.careerStage
        ? careerStageLabels[candidate.profile.careerStage]
        : "—",
    },
    {
      label: "Current role",
      value: candidate.profile?.currentRole ?? "—",
    },
    {
      label: "Target role",
      value: candidate.profile?.targetRole ?? "—",
    },
    {
      label: "Profile state",
      value: candidate.profile?.completionState ?? "Not started",
    },
  ];

  return (
    <div className="space-y-5">
      <Link
        href="/workspace/admin/candidates"
        className="inline-flex min-h-11 items-center text-sm font-medium text-primary-700 hover:text-primary-800"
      >
        ← All candidates
      </Link>

      <section className="overflow-hidden rounded-panel border border-border bg-surface shadow-card">
        <div className="relative overflow-hidden bg-primary-900 px-5 py-7 text-white sm:px-8 sm:py-9">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/10 bg-white/5"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-28 right-24 h-52 w-52 rounded-full bg-terracotta-500/10 blur-2xl"
          />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start">
              <Avatar
                name={candidate.name}
                size="xl"
                className="h-16 w-16 border-2 border-white/20 sm:h-20 sm:w-20"
              />
              <div className="min-w-0">
                <p className="text-overline font-semibold uppercase text-terracotta-300">
                  People · Candidate
                </p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                  {candidate.name}
                </h1>
                <p className="mt-2 break-all text-sm text-primary-100">
                  {candidate.email}
                </p>
                <p className="mt-1 text-xs text-primary-200">
                  Joined {formatDateTime(candidate.createdAt)}
                  {candidate.countryCode ? ` · ${candidate.countryCode}` : ""}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <Badge
                className={`border-white/20 ${accountStatusStyles[candidate.accountStatus]}`}
              >
                {accountStatusLabels[candidate.accountStatus]}
              </Badge>
              <CandidateActions
                userId={candidate.id}
                name={candidate.name}
                accountStatus={candidate.accountStatus}
              />
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-surface px-4 py-3">
              <dt className="text-overline font-semibold uppercase text-muted">
                {fact.label}
              </dt>
              <dd className="mt-1 text-sm font-medium text-foreground">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-6">
          <CardHeader title="Recent bookings" />
          {!candidate.recentBookings ||
          candidate.recentBookings.length === 0 ? (
            <p className="mt-3 text-sm text-muted">No bookings yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-border">
              {candidate.recentBookings.map((booking) => (
                <li
                  key={booking.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0"
                >
                  <div>
                    <Link
                      href={`/workspace/admin/bookings/${booking.id}`}
                      className="inline-flex min-h-11 items-center text-sm font-medium text-foreground hover:text-primary-700"
                    >
                      {booking.expertName}
                    </Link>
                    <p className="-mt-1 text-xs text-muted">
                      {formatDateTime(booking.startsAt)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">
                      {bookingStatusLabels[booking.status]}
                    </p>
                    <p className="text-xs text-muted">
                      {booking.priceAmount !== null && booking.currency
                        ? formatMoney(booking.priceAmount, booking.currency)
                        : "Unpriced"}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-6">
          <CardHeader title="Recent reviews" />
          {!candidate.recentReviews || candidate.recentReviews.length === 0 ? (
            <p className="mt-3 text-sm text-muted">No reviews submitted.</p>
          ) : (
            <ul className="mt-4 divide-y divide-border">
              {candidate.recentReviews.map((review) => (
                <li key={review.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-foreground">
                      {review.expertName}
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {review.rating}/5
                    </p>
                  </div>
                  {review.comment ? (
                    <p className="mt-1 text-sm text-muted">{review.comment}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
