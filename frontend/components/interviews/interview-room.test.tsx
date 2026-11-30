import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { InterviewState, PublicUser } from "@/lib/types";

import { InterviewRoom } from "./interview-room";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
}));

const user: PublicUser = {
  id: "candidate-1",
  email: "candidate@example.com",
  name: "Demo Candidate",
  avatarUrl: null,
  countryCode: "IN",
  preferredLanguage: "en",
  emailVerifiedAt: null,
  accountStatus: "ACTIVE",
  roles: ["CANDIDATE"],
  createdAt: "2026-11-01T10:00:00.000Z",
  updatedAt: "2026-11-01T10:00:00.000Z",
};

const interview: InterviewState = {
  provider: "STREAM_VIDEO",
  sessionName: "booking-1",
  status: "READY",
  startedAt: null,
  endedAt: null,
  configured: true,
  canJoin: true,
  unavailableReason: null,
  joinWindow: {
    opensAt: "2026-12-01T09:55:00.000Z",
    closesAt: "2026-12-01T10:15:00.000Z",
  },
  booking: {
    id: "booking-12345678",
    status: "CONFIRMED",
    startsAt: "2026-12-01T10:00:00.000Z",
    endsAt: "2026-12-01T10:45:00.000Z",
    timezone: "UTC",
  },
};

function renderRoom(initialInterview: InterviewState | null) {
  return render(
    <InterviewRoom
      bookingId="booking-12345678"
      counterpartName="Chen Wei"
      user={user}
      isExpert={false}
      initialInterview={initialInterview}
    />,
  );
}

describe("InterviewRoom waiting room", () => {
  it("shows session details, the setup checklist, and the join action", () => {
    renderRoom(interview);

    expect(
      screen.getByRole("heading", {
        name: /get ready to meet Chen Wei/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("45 minutes")).toBeInTheDocument();
    expect(
      screen.getByText(/allow camera and microphone/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/join a few minutes early/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /join with camera and microphone/i }),
    ).toBeEnabled();
    expect(screen.getByText("Not joined")).toBeInTheDocument();
  });

  it("explains why the room is closed instead of offering join", () => {
    renderRoom({
      ...interview,
      canJoin: false,
      unavailableReason: "NOT_OPEN",
    });

    expect(
      screen.getByRole("heading", { name: /room is not open yet/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/the room opens at/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /join with camera/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /refresh access/i }),
    ).toBeInTheDocument();
  });

  it("asks for a refresh when the room state could not be loaded", () => {
    renderRoom(null);

    expect(
      screen.getByRole("heading", { name: /could not confirm access/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /refresh access/i }),
    ).toBeInTheDocument();
  });
});
