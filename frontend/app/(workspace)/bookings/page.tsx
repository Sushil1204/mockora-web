import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CalendarDays, Search } from "lucide-react";

import { BookingCard } from "@/components/bookings/booking-card";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState, ErrorState } from "@/components/ui/feedback";
import { PageHeader } from "@/components/ui/page-header";
import { TabLink } from "@/components/ui/tabs";
import {
  candidateBookingViewCounts,
  candidateBookingViewHref,
  filterCandidateBookings,
  parseCandidateBookingView,
  type CandidateBookingView,
} from "@/lib/booking-journey";
import { fetchServerApi, getCurrentUser } from "@/lib/session";
import type { BookingListResponse } from "@/lib/types";

export const metadata: Metadata = {
  title: "Your bookings",
};

const viewCopy: Record<
  CandidateBookingView,
  { eyebrow: string; title: string; description: string }
> = {
  all: {
    eyebrow: "Request history",
    title: "All booking requests",
    description:
      "Newest requests appear alongside active and past sessions. Use a view to focus on the next action.",
  },
  awaiting: {
    eyebrow: "Waiting",
    title: "Awaiting expert reply",
    description:
      "The expert has two hours to approve or decline. The slot is held while you wait, but the booking is not confirmed yet.",
  },
  payment: {
    eyebrow: "Action needed",
    title: "Payment due",
    description:
      "Complete the secure payment within one hour of approval. The slot is released if the deadline passes.",
  },
  upcoming: {
    eyebrow: "Schedule",
    title: "Upcoming interviews",
    description:
      "Confirmed sessions and interviews currently in progress, soonest first.",
  },
  past: {
    eyebrow: "History",
    title: "Past bookings",
    description:
      "Declined, expired, cancelled, and completed requests with the reason for each outcome. Completed sessions keep the expert's feedback report.",
  },
};

const emptyCopy: Record<
  CandidateBookingView,
  { title: string; description: string }
> = {
  all: {
    title: "You have not requested a mock interview yet",
    description:
      "Browse verified experts, choose an open time, and send a request. You can track the expert's response here.",
  },
  awaiting: {
    title: "No requests awaiting a reply",
    description:
      "New requests appear here until the expert approves or declines them.",
  },
  payment: {
    title: "No payments due",
    description:
      "Approved requests that still need payment appear here for one hour.",
  },
  upcoming: {
    title: "No upcoming interviews",
    description:
      "Confirmed sessions appear here with the exact start time and join window.",
  },
  past: {
    title: "No past bookings",
    description:
      "Declined, expired, cancelled, and completed requests are kept here for reference, including any feedback reports.",
  },
};

// Bookings depend on the request session.
export const instant = false;

export default async function BookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (!user.roles.includes("CANDIDATE")) {
    redirect("/account");
  }

  const { view: rawView } = await searchParams;
  const view = parseCandidateBookingView(rawView);
  const response = await fetchServerApi<BookingListResponse>(
    "/bookings?as=candidate&limit=50",
  );
  const bookings = response?.bookings ?? [];
  const count = bookings.length;
  const counts = candidateBookingViewCounts(bookings);
  const filtered = filterCandidateBookings(bookings, view);

  const tabs: Array<{
    view: CandidateBookingView;
    label: string;
    count: number;
  }> = [
    { view: "all", label: "All", count: counts.all },
    { view: "awaiting", label: "Awaiting reply", count: counts.awaiting },
    { view: "payment", label: "Payment due", count: counts.payment },
    { view: "upcoming", label: "Upcoming", count: counts.upcoming },
    { view: "past", label: "Past", count: counts.past },
  ];

  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12"
      tabIndex={-1}
    >
      <PageHeader
        eyebrow="Candidate workspace"
        title="Your booking requests"
        description="Follow each request from expert review through payment. A request is never confirmed until the expert approves it and payment succeeds."
        actions={
          <Link href="/experts" className={buttonClasses()}>
            <Search aria-hidden="true" className="h-4 w-4" />
            Find an expert
          </Link>
        }
      />

      {!response ? (
        <ErrorState
          className="mt-8"
          title="We could not load your bookings"
          description="Check your connection and refresh the page. No booking changes were made."
        />
      ) : count === 0 ? (
        <EmptyState
          className="mt-8"
          icon={<CalendarDays aria-hidden="true" className="h-5 w-5" />}
          title="You have not requested a mock interview yet"
          description="Browse verified experts, choose an open time, and send a request. You can track the expert's response here."
          action={
            <Link href="/experts" className={buttonClasses()}>
              Browse experts
            </Link>
          }
        />
      ) : (
        <>
          <Card className="mt-8 overflow-hidden">
            <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
              <SummaryCount label="Awaiting reply" value={counts.awaiting} />
              <SummaryCount label="Payment due" value={counts.payment} />
              <SummaryCount label="Upcoming" value={counts.upcoming} />
              <SummaryCount label="Past" value={counts.past} />
            </div>
          </Card>

          <nav
            aria-label="Booking views"
            className="mt-6 flex flex-wrap gap-1 border-b border-border pb-2"
          >
            {tabs.map((tab) => (
              <TabLink
                key={tab.view}
                href={candidateBookingViewHref(tab.view)}
                active={view === tab.view}
                count={tab.count}
              >
                {tab.label}
              </TabLink>
            ))}
          </nav>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <section aria-labelledby="booking-list-heading">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-overline font-semibold uppercase text-terracotta-600">
                    {viewCopy[view].eyebrow}
                  </p>
                  <h2
                    id="booking-list-heading"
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

              {filtered.length > 0 ? (
                <ul className="mt-4 space-y-4">
                  {filtered.map((booking) => (
                    <li key={booking.id}>
                      <BookingCard booking={booking} perspective="candidate" />
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState
                  className="mt-4"
                  icon={<CalendarDays aria-hidden="true" className="h-5 w-5" />}
                  title={emptyCopy[view].title}
                  description={emptyCopy[view].description}
                  action={
                    <Link
                      href={
                        view === "all"
                          ? "/experts"
                          : candidateBookingViewHref("all")
                      }
                      className={buttonClasses({ variant: "secondary" })}
                    >
                      {view === "all" ? "Browse experts" : "View all bookings"}
                    </Link>
                  }
                />
              )}
            </section>

            <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
              <Card className="overflow-hidden">
                <div className="border-b border-border bg-primary-50/70 p-5">
                  <p className="text-overline font-semibold uppercase text-primary-700">
                    How it works
                  </p>
                  <h2 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                    Three checkpoints to a confirmed interview.
                  </h2>
                </div>
                <ol className="divide-y divide-border">
                  <Step
                    number="01"
                    title="Send a request"
                    detail="Pick an open slot on an expert's profile."
                  />
                  <Step
                    number="02"
                    title="Wait for approval"
                    detail="The expert has two hours to accept or decline."
                  />
                  <Step
                    number="03"
                    title="Complete payment"
                    detail="Pay within the one-hour window to secure the slot."
                  />
                </ol>
              </Card>

              <Card className="p-5">
                <h2 className="text-sm font-semibold text-foreground">
                  Need another session?
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  Compare specialists and book a time that fits your
                  preparation.
                </p>
                <Link
                  href="/experts"
                  className={buttonClasses({
                    variant: "secondary",
                    className: "mt-4 w-full",
                  })}
                >
                  Browse experts
                </Link>
              </Card>
            </aside>
          </div>
        </>
      )}

      <Link
        href="/account"
        className="mt-8 inline-flex min-h-11 items-center text-sm font-semibold text-primary-700 hover:underline"
      >
        Back to account
      </Link>
    </main>
  );
}

function SummaryCount({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-surface p-4 sm:p-5">
      <p className="text-2xl font-semibold tabular-nums tracking-tight text-foreground">
        {value}
      </p>
      <p className="mt-1 text-xs font-medium text-muted">{label}</p>
    </div>
  );
}

function Step({
  number,
  title,
  detail,
}: {
  number: string;
  title: string;
  detail: string;
}) {
  return (
    <li className="flex gap-3 p-5">
      <span className="text-xs font-semibold tabular-nums text-terracotta-600">
        {number}
      </span>
      <div>
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="mt-1 text-xs leading-relaxed text-muted">{detail}</p>
      </div>
    </li>
  );
}
