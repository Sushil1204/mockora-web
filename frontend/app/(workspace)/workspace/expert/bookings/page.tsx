import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Clock3, Inbox } from "lucide-react";

import { BookingCard } from "@/components/bookings/booking-card";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState, ErrorState } from "@/components/ui/feedback";
import { PageHeader } from "@/components/ui/page-header";
import { TabLink } from "@/components/ui/tabs";
import {
  expertBookingViewHref,
  filterExpertBookings,
  parseExpertBookingView,
  summarizeExpertBookings,
  type ExpertBookingView,
} from "@/lib/expert-overview";
import { fetchServerApi, getCurrentUser } from "@/lib/session";
import type { BookingListResponse } from "@/lib/types";

export const metadata: Metadata = {
  title: "Expert bookings",
};

// Booking requests depend on the request session.
export const instant = false;

const viewCopy: Record<
  ExpertBookingView,
  { title: string; description: string }
> = {
  all: {
    title: "Requests and sessions",
    description:
      "Requests awaiting a decision, confirmed sessions, and interviews you have completed.",
  },
  awaiting: {
    title: "Needs your response",
    description:
      "These requests are held for you. Approving reserves the slot while the candidate pays; declining releases it immediately.",
  },
  upcoming: {
    title: "Upcoming interviews",
    description:
      "Confirmed sessions and interviews currently in progress, soonest first.",
  },
  completed: {
    title: "Completed interviews",
    description:
      "Finished interviews. Open a session to submit pending feedback or see the feedback and candidate rating.",
  },
};

const emptyCopy: Record<
  ExpertBookingView,
  { title: string; description: string }
> = {
  all: {
    title: "No booking requests yet",
    description:
      "Candidates can request any time you have published. Keep your availability current so requests reach you with enough notice.",
  },
  awaiting: {
    title: "No requests waiting",
    description:
      "Nothing needs a decision right now. New requests appear here with a two-hour response window.",
  },
  upcoming: {
    title: "No upcoming interviews",
    description:
      "Confirmed sessions appear here with the candidate and start time. Approve a waiting request or publish more availability to fill your schedule.",
  },
  completed: {
    title: "No completed interviews yet",
    description:
      "After an interview ends it appears here so you can submit feedback and review any candidate rating.",
  },
};

export default async function ExpertBookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (!user.roles.includes("EXPERT")) {
    redirect("/account");
  }

  const { view: rawView } = await searchParams;
  const view = parseExpertBookingView(rawView);
  const response = await fetchServerApi<BookingListResponse>(
    "/bookings?as=expert&limit=50",
  );
  const bookings = response?.bookings ?? [];
  const summary = summarizeExpertBookings(bookings);
  const filtered = filterExpertBookings(bookings, view);

  const tabs: Array<{
    view: ExpertBookingView;
    label: string;
    count: number;
  }> = [
    { view: "all", label: "All", count: summary.total },
    { view: "awaiting", label: "Awaiting response", count: summary.awaiting },
    { view: "upcoming", label: "Upcoming", count: summary.upcoming },
    { view: "completed", label: "Completed", count: summary.completed },
  ];

  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12"
      tabIndex={-1}
    >
      <PageHeader
        eyebrow="Expert workspace"
        title="Booking requests"
        description="Respond within two hours. Approving reserves the slot while the candidate pays; declining releases it immediately."
        actions={
          <Link
            href="/workspace/expert"
            className={buttonClasses({ variant: "secondary" })}
          >
            Back to workspace
          </Link>
        }
      />

      {!response ? (
        <ErrorState
          className="mt-8"
          title="We could not load your booking requests"
          description="Check your connection and refresh the page. No booking changes were made."
        />
      ) : summary.total === 0 ? (
        <EmptyState
          className="mt-8"
          icon={<Inbox aria-hidden="true" className="h-5 w-5" />}
          title="No booking requests yet"
          description="Candidates can request any time you have published. Keep your availability current so requests reach you with enough notice."
          action={
            <Link
              href="/workspace/expert/availability"
              className={buttonClasses({ variant: "secondary" })}
            >
              Manage availability
            </Link>
          }
        />
      ) : (
        <>
          <Card className="mt-8 overflow-hidden">
            <dl className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
              <SummaryCount
                label="Awaiting response"
                value={summary.awaiting}
              />
              <SummaryCount label="Upcoming" value={summary.upcoming} />
              <SummaryCount label="Completed" value={summary.completed} />
              <SummaryCount label="Total requests" value={summary.total} />
            </dl>
          </Card>

          <nav
            aria-label="Booking views"
            className="mt-6 flex flex-wrap gap-1 border-b border-border pb-2"
          >
            {tabs.map((tab) => (
              <TabLink
                key={tab.view}
                href={expertBookingViewHref(tab.view)}
                active={view === tab.view}
                count={tab.count}
              >
                {tab.label}
              </TabLink>
            ))}
          </nav>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <section aria-labelledby="expert-booking-list-heading">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-overline font-semibold uppercase text-terracotta-600">
                    {view === "awaiting"
                      ? "Priority queue"
                      : view === "completed"
                        ? "History"
                        : "Schedule"}
                  </p>
                  <h2
                    id="expert-booking-list-heading"
                    className="mt-1 text-section font-semibold tracking-tight text-foreground"
                  >
                    {viewCopy[view].title}
                  </h2>
                  <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
                    {viewCopy[view].description}
                  </p>
                </div>
                <p className="text-xs text-muted">
                  {filtered.length === 1
                    ? "1 booking"
                    : `${filtered.length} bookings`}
                </p>
              </div>

              {view === "awaiting" && summary.awaiting > 0 ? (
                <Badge variant="warning" className="mt-3">
                  {summary.awaiting === 1
                    ? "1 request waiting"
                    : `${summary.awaiting} requests waiting`}
                </Badge>
              ) : null}

              {filtered.length > 0 ? (
                <ul className="mt-4 space-y-4">
                  {filtered.map((booking) => (
                    <li key={booking.id}>
                      <BookingCard booking={booking} perspective="expert" />
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState
                  className="mt-4"
                  icon={<Inbox aria-hidden="true" className="h-5 w-5" />}
                  title={emptyCopy[view].title}
                  description={emptyCopy[view].description}
                  action={
                    <Link
                      href={
                        view === "awaiting"
                          ? expertBookingViewHref("upcoming")
                          : view === "completed"
                            ? expertBookingViewHref("upcoming")
                            : "/workspace/expert/availability"
                      }
                      className={buttonClasses({ variant: "secondary" })}
                    >
                      {view === "awaiting"
                        ? "View upcoming interviews"
                        : view === "completed"
                          ? "View upcoming interviews"
                          : "Manage availability"}
                    </Link>
                  }
                />
              )}
            </section>

            <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
              <Card className="overflow-hidden">
                <div className="border-b border-border bg-warning-soft/60 p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-control bg-surface text-warning">
                    <Clock3 aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <h2 className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                    Two hours to respond
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    Approving keeps the slot reserved while the candidate pays.
                    Declining releases it immediately.
                  </p>
                </div>
                <p className="p-5 text-xs leading-relaxed text-muted">
                  Open a request to approve it or decline with an optional
                  reason the candidate can see.
                </p>
              </Card>

              <Card className="p-5">
                <h2 className="text-sm font-semibold text-foreground">
                  Need more requests?
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  Candidates can book any time inside your published windows.
                </p>
                <Link
                  href="/workspace/expert/availability"
                  className={buttonClasses({
                    variant: "secondary",
                    className: "mt-4 w-full",
                  })}
                >
                  Manage availability
                </Link>
              </Card>
            </aside>
          </div>
        </>
      )}
    </main>
  );
}

function SummaryCount({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-surface p-4 sm:p-5">
      <dt className="text-xs font-medium text-muted">{label}</dt>
      <dd className="mt-1 text-2xl font-semibold tabular-nums tracking-tight text-foreground">
        {value}
      </dd>
    </div>
  );
}
