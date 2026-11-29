import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { InterviewRoom } from "@/components/interviews/interview-room";
import { fetchServerApi, getCurrentUser } from "@/lib/session";
import type { BookingResponse, InterviewStateResponse } from "@/lib/types";

export const metadata: Metadata = {
  title: "Interview room",
};

// The room depends on the request session and the server-validated join window.
export const instant = false;

export default async function InterviewRoomPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const { bookingId } = await params;
  const bookingResponse = await fetchServerApi<BookingResponse>(
    `/bookings/${bookingId}`,
  );

  if (!bookingResponse) {
    notFound();
  }

  const booking = bookingResponse.booking;

  if (booking.status !== "CONFIRMED" && booking.status !== "IN_PROGRESS") {
    redirect(`/bookings/${booking.id}`);
  }

  const interviewResponse = await fetchServerApi<InterviewStateResponse>(
    `/bookings/${booking.id}/interview-session`,
  );

  return (
    <main
      id="main-content"
      className="flex flex-1 flex-col bg-stone-950"
      tabIndex={-1}
    >
      <div className="border-b border-white/10 px-4 py-3 sm:px-6">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2">
          <Link
            href={`/bookings/${booking.id}`}
            className="inline-flex min-h-11 items-center text-sm font-medium text-stone-300 transition-colors hover:text-white"
          >
            ← Back to booking
          </Link>
          <p className="text-xs text-stone-400">
            {booking.viewer.isExpert
              ? booking.candidate.name
              : booking.expert.name}
            {" · "}
            {booking.durationMinutes} minute session
          </p>
        </div>
      </div>

      <InterviewRoom
        bookingId={booking.id}
        counterpartName={
          booking.viewer.isExpert ? booking.candidate.name : booking.expert.name
        }
        user={user}
        isExpert={booking.viewer.isExpert}
        initialInterview={interviewResponse?.interview ?? null}
      />
    </main>
  );
}
