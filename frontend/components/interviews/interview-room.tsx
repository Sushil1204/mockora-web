"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Call, StreamVideoClient } from "@stream-io/video-react-sdk";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Headphones,
  Lock,
  Mic,
  RefreshCw,
  ShieldCheck,
  Video,
  WifiOff,
} from "lucide-react";

import { ApiError, apiRequest } from "@/lib/api";
import { formatBookingDateTime } from "@/lib/labels";
import { mediaErrorMessage } from "@/lib/media-errors";
import {
  interviewDurationMinutes,
  interviewUnavailableMessage,
} from "@/lib/interview-room";
import type {
  InterviewState,
  InterviewTokenResponse,
  PublicUser,
} from "@/lib/types";
import { buttonClasses } from "@/components/ui";

import { InterviewTimer } from "./interview-timer";
import type { StreamRoomConnection } from "./stream-room";

const StreamRoom = dynamic(
  () => import("./stream-room").then((module) => module.StreamRoom),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[320px] items-center justify-center p-6 text-sm text-stone-300">
        Preparing the video room…
      </div>
    ),
  },
);

type Stage = "ready" | "connecting" | "connected" | "left" | "error";

export function InterviewRoom({
  bookingId,
  counterpartName,
  user,
  isExpert,
  initialInterview,
}: {
  bookingId: string;
  counterpartName: string;
  user: PublicUser;
  isExpert: boolean;
  initialInterview: InterviewState | null;
}) {
  const router = useRouter();
  const [interview, setInterview] = useState(initialInterview);
  const [stage, setStage] = useState<Stage>("ready");
  const [connection, setConnection] = useState<StreamRoomConnection>("idle");
  const [joining, setJoining] = useState(false);
  const [joinError, setJoinError] = useState<string | null>(null);
  const [deviceError, setDeviceError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [client, setClient] = useState<StreamVideoClient | null>(null);
  const [call, setCall] = useState<Call | null>(null);

  const mountedRef = useRef(true);
  const intentionalLeaveRef = useRef(false);
  const clientRef = useRef<StreamVideoClient | null>(null);
  const callRef = useRef<Call | null>(null);

  useEffect(() => {
    return () => {
      mountedRef.current = false;
      const currentCall = callRef.current;
      const currentClient = clientRef.current;
      callRef.current = null;
      clientRef.current = null;

      if (currentCall) {
        void currentCall.leave().catch(() => undefined);
      }

      if (currentClient) {
        void currentClient.disconnectUser().catch(() => undefined);
      }
    };
  }, []);

  const disposeConnection = useCallback(async () => {
    const currentCall = callRef.current;
    const currentClient = clientRef.current;
    callRef.current = null;
    clientRef.current = null;

    if (mountedRef.current) {
      setClient(null);
      setCall(null);
    }

    if (currentCall) {
      await currentCall.leave().catch(() => undefined);
    }

    if (currentClient) {
      await currentClient.disconnectUser().catch(() => undefined);
    }
  }, []);

  const handleCallEnded = useCallback(() => {
    if (!mountedRef.current || intentionalLeaveRef.current) {
      return;
    }

    setStage("left");
    setConnection("closed");
    setNotice("The interview session has ended.");
    void disposeConnection();
  }, [disposeConnection]);

  async function enableInitialDevices(streamCall: Call) {
    try {
      await streamCall.microphone.enable();
    } catch (error) {
      if (mountedRef.current) {
        setDeviceError((current) => current ?? mediaErrorMessage(error));
      }
    }

    try {
      await streamCall.camera.enable();
    } catch (error) {
      if (mountedRef.current) {
        setDeviceError((current) => current ?? mediaErrorMessage(error));
      }
    }
  }

  async function joinInterview() {
    if (joining) {
      return;
    }

    setJoining(true);
    setStage("connecting");
    setJoinError(null);
    setDeviceError(null);
    setNotice(null);
    setConnection("idle");
    intentionalLeaveRef.current = false;

    try {
      if (clientRef.current || callRef.current) {
        await disposeConnection();
      }

      const access = await apiRequest<InterviewTokenResponse>(
        `/bookings/${bookingId}/interview-session/token`,
        { method: "POST" },
      );

      const sdk = await import("@stream-io/video-react-sdk");
      const streamClient = new sdk.StreamVideoClient({
        apiKey: access.interview.apiKey,
        user: {
          id: access.interview.userId,
          name: access.interview.userName,
        },
        token: access.interview.token,
      });

      clientRef.current = streamClient;
      const streamCall = streamClient.call(
        access.interview.callType,
        access.interview.callId,
      );
      callRef.current = streamCall;

      await streamCall.join({ create: true });

      if (!mountedRef.current) {
        await disposeConnection();
        return;
      }

      setInterview(access.interview);
      setClient(streamClient);
      setCall(streamCall);
      setStage("connected");
      setConnection("connected");

      void enableInitialDevices(streamCall);
    } catch (error) {
      await disposeConnection();

      if (mountedRef.current) {
        setStage("error");
        setConnection("failed");
        setJoinError(readableError(error));
      }
    } finally {
      if (mountedRef.current) {
        setJoining(false);
      }
    }
  }

  async function leaveInterview() {
    intentionalLeaveRef.current = true;
    await disposeConnection();

    if (!mountedRef.current) {
      return;
    }

    setStage("left");
    setConnection("closed");
    setNotice("You left the interview.");
  }

  const connected = stage === "connected";
  const blocked = interview !== null && !interview.canJoin && stage === "ready";

  return (
    <section className="flex flex-1 flex-col bg-stone-950 text-white">
      <header className="border-b border-white/10 bg-stone-950/95 px-4 py-4 sm:px-6">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta-300">
              Mock interview
            </p>
            <h1 className="mt-1 truncate text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {counterpartName}
            </h1>
            {interview ? (
              <p className="mt-1 text-xs text-stone-400 sm:text-sm">
                {formatBookingDateTime(interview.booking.startsAt)}
                {" · "}
                {interviewDurationMinutes(interview)} minutes
              </p>
            ) : null}
          </div>
          <div className="flex items-center gap-3">
            {connected && interview ? (
              <InterviewTimer
                startedAt={interview.startedAt}
                scheduledStartsAt={interview.booking.startsAt}
              />
            ) : null}
            <ConnectionPill connection={connection} stage={stage} />
          </div>
        </div>
      </header>

      <div className="flex flex-1 flex-col">
        {connected && client && call ? (
          <StreamRoom
            client={client}
            call={call}
            counterpartName={counterpartName}
            userName={user.name}
            deviceNotice={deviceError}
            onConnectionChange={setConnection}
            onCallEnded={handleCallEnded}
            onLeave={() => void leaveInterview()}
          />
        ) : stage === "left" ? (
          <div className="mx-auto flex w-full max-w-3xl flex-1 items-center px-4 py-8 sm:px-6 sm:py-12">
            <CompletionScreen
              bookingId={bookingId}
              interview={interview}
              notice={notice}
              isExpert={isExpert}
              onRejoin={() => void joinInterview()}
            />
          </div>
        ) : (
          <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-6 sm:px-6 sm:py-10">
            <RoomGate
              interview={interview}
              counterpartName={counterpartName}
              stage={stage}
              joining={joining}
              joinError={joinError}
              blocked={blocked}
              onJoin={() => void joinInterview()}
              onRefresh={() => router.refresh()}
            />
          </div>
        )}
      </div>
    </section>
  );
}

function RoomGate({
  interview,
  counterpartName,
  stage,
  joining,
  joinError,
  blocked,
  onJoin,
  onRefresh,
}: {
  interview: InterviewState | null;
  counterpartName: string;
  stage: Stage;
  joining: boolean;
  joinError: string | null;
  blocked: boolean;
  onJoin: () => void;
  onRefresh: () => void;
}) {
  if (!interview) {
    return (
      <StatusCard
        icon={<WifiOff aria-hidden="true" className="h-6 w-6" />}
        title="We could not confirm access"
        description="Refresh the page to request the room state again. No booking changes were made."
        tone="warning"
      >
        <button type="button" onClick={onRefresh} className={buttonClasses()}>
          Refresh access
        </button>
      </StatusCard>
    );
  }

  if (stage === "connecting" || joining) {
    return (
      <StatusCard
        icon={<Video aria-hidden="true" className="h-6 w-6" />}
        title="Connecting to the interview…"
        description="Validating your access, preparing your devices, and joining the session."
      >
        <p className="text-sm text-stone-400">
          Allow camera and microphone access if your browser asks.
        </p>
      </StatusCard>
    );
  }

  if (stage === "error") {
    return (
      <StatusCard
        icon={<WifiOff aria-hidden="true" className="h-6 w-6" />}
        title="The interview room could not start"
        description={joinError ?? "Check your connection and try again."}
        tone="warning"
      >
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={onJoin} className={buttonClasses()}>
            Try again
          </button>
          <button
            type="button"
            onClick={onRefresh}
            className={buttonClasses({
              variant: "secondary",
              className:
                "border-white/15 bg-white/5 text-white hover:border-white/25 hover:bg-white/10",
            })}
          >
            Refresh access
          </button>
        </div>
      </StatusCard>
    );
  }

  if (blocked) {
    return (
      <StatusCard
        icon={<Lock aria-hidden="true" className="h-6 w-6" />}
        title="The room is not open yet"
        description={interviewUnavailableMessage(
          interview,
          formatBookingDateTime,
        )}
        tone="warning"
      >
        <button
          type="button"
          onClick={onRefresh}
          className={buttonClasses({
            variant: "secondary",
            className:
              "border-white/15 bg-white/5 text-white hover:border-white/25 hover:bg-white/10",
          })}
        >
          <RefreshCw aria-hidden="true" className="h-4 w-4" />
          Refresh access
        </button>
      </StatusCard>
    );
  }

  return (
    <div className="grid w-full gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6">
      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta-300">
          Waiting room
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
          Get ready to meet {counterpartName}
        </h2>
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-stone-300">
          Take a minute to check your setup. The room is private to the two of
          you and recording stays off.
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
          <SessionFact
            icon={<CalendarDays aria-hidden="true" className="h-4 w-4" />}
            label="Session"
            value={formatBookingDateTime(interview.booking.startsAt)}
          />
          <SessionFact
            icon={<Clock3 aria-hidden="true" className="h-4 w-4" />}
            label="Duration"
            value={`${interviewDurationMinutes(interview)} minutes`}
          />
          <SessionFact
            icon={<ShieldCheck aria-hidden="true" className="h-4 w-4" />}
            label="Room"
            value={`Private · ${interview.booking.id.slice(0, 8)}`}
          />
        </dl>

        <h3 className="mt-6 text-sm font-semibold text-white">
          Before you join
        </h3>
        <ul className="mt-3 space-y-3">
          <ChecklistItem
            icon={<Mic aria-hidden="true" className="h-4 w-4" />}
            title="Allow camera and microphone"
            description="Your browser asks for permission when you join. If you blocked it earlier, re-enable access in the site settings."
          />
          <ChecklistItem
            icon={<Headphones aria-hidden="true" className="h-4 w-4" />}
            title="Use headphones in a quiet space"
            description="A quiet room and headphones keep echo and background noise out of the conversation."
          />
          <ChecklistItem
            icon={<Clock3 aria-hidden="true" className="h-4 w-4" />}
            title="Join a few minutes early"
            description={`The room is open until ${formatBookingDateTime(
              interview.joinWindow.closesAt,
            )}. After that the join window closes on the server.`}
          />
        </ul>
      </section>

      <section className="flex flex-col rounded-2xl border border-white/10 bg-stone-900 p-5 shadow-dialog sm:p-7">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-success">
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-success"
          />
          Ready to join
        </div>
        <h2 className="mt-3 text-xl font-semibold text-white">
          Only you and {counterpartName} can enter
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-stone-300">
          Your camera and microphone start when you join. You can mute either
          one at any time from the controls.
        </p>

        <dl className="mt-5 space-y-2 border-y border-white/10 py-4 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-stone-400">Room opened</dt>
            <dd className="text-right text-stone-200">
              {formatBookingDateTime(interview.joinWindow.opensAt)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-stone-400">Join window closes</dt>
            <dd className="text-right text-stone-200">
              {formatBookingDateTime(interview.joinWindow.closesAt)}
            </dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={onJoin}
          className={buttonClasses({ size: "lg", className: "mt-6 w-full" })}
        >
          <Video aria-hidden="true" className="h-5 w-5" />
          Join with camera and microphone
        </button>
        <button
          type="button"
          onClick={onRefresh}
          className={buttonClasses({
            variant: "ghost",
            className:
              "mt-2 w-full text-stone-300 hover:bg-white/10 hover:text-white",
          })}
        >
          <RefreshCw aria-hidden="true" className="h-4 w-4" />
          Refresh room status
        </button>

        <p className="mt-auto pt-5 text-xs leading-relaxed text-stone-400">
          Browsers only share your camera and microphone after you confirm. The
          server validates the join window before it issues a room token.
        </p>
      </section>
    </div>
  );
}

function CompletionScreen({
  bookingId,
  interview,
  notice,
  isExpert,
  onRejoin,
}: {
  bookingId: string;
  interview: InterviewState | null;
  notice: string | null;
  isExpert: boolean;
  onRejoin: () => void;
}) {
  return (
    <div className="w-full text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-success/30 bg-success/10 text-success">
        <CheckCircle2 aria-hidden="true" className="h-7 w-7" />
      </span>
      <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white">
        Interview finished
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-stone-300">
        {notice ?? "You left the interview."} You can close this tab, or return
        to the booking for the latest status.
      </p>

      {interview ? (
        <dl className="mx-auto mt-6 grid max-w-xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 text-left sm:grid-cols-2">
          <SessionFact
            icon={<CalendarDays aria-hidden="true" className="h-4 w-4" />}
            label="Session"
            value={formatBookingDateTime(interview.booking.startsAt)}
          />
          <SessionFact
            icon={<Clock3 aria-hidden="true" className="h-4 w-4" />}
            label="Scheduled length"
            value={`${interviewDurationMinutes(interview)} minutes`}
          />
        </dl>
      ) : null}

      <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row">
        <Link
          href={`/bookings/${bookingId}`}
          className={buttonClasses({ className: "w-full sm:w-auto" })}
        >
          Return to booking
        </Link>
        {interview?.canJoin ? (
          <button
            type="button"
            onClick={onRejoin}
            className={buttonClasses({
              variant: "secondary",
              className:
                "w-full border-white/15 bg-white/5 text-white hover:border-white/25 hover:bg-white/10 sm:w-auto",
            })}
          >
            Rejoin interview
          </button>
        ) : null}
      </div>

      <p className="mx-auto mt-5 max-w-md text-xs leading-relaxed text-stone-400">
        {isExpert
          ? "You can submit your interview feedback from the booking page when you are ready."
          : "Your expert's feedback will appear on the booking page once it is submitted."}
      </p>
    </div>
  );
}

function StatusCard({
  icon,
  title,
  description,
  tone = "neutral",
  children,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  tone?: "neutral" | "warning";
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-lg rounded-2xl border border-white/10 bg-stone-900 p-6 text-center shadow-dialog sm:p-8">
      <span
        className={
          tone === "warning"
            ? "mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-warning/30 bg-warning/10 text-warning"
            : "mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-stone-200"
        }
      >
        {icon}
      </span>
      <h2 className="mt-4 text-lg font-semibold text-white">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-stone-300">
        {description}
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  );
}

function SessionFact({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-stone-950/60 px-4 py-3">
      <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-stone-400">
        {icon}
        {label}
      </dt>
      <dd className="mt-1 text-sm font-medium text-white">{value}</dd>
    </div>
  );
}

function ChecklistItem({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-terracotta-300">
        {icon}
      </span>
      <div>
        <p className="text-sm font-medium text-white">{title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-stone-400">
          {description}
        </p>
      </div>
    </li>
  );
}

function ConnectionPill({
  connection,
  stage,
}: {
  connection: StreamRoomConnection;
  stage: Stage;
}) {
  const label =
    stage === "connected" && connection === "reconnecting"
      ? "Reconnecting"
      : stage === "connected"
        ? "Live"
        : stage === "connecting"
          ? "Connecting"
          : stage === "left"
            ? "Ended"
            : stage === "error"
              ? "Unavailable"
              : "Not joined";

  const style =
    stage === "connected" && connection === "reconnecting"
      ? "border-warning/40 bg-warning/10 text-warning"
      : stage === "connected"
        ? "border-success/40 bg-success/10 text-success"
        : stage === "left" || stage === "error"
          ? "border-white/10 bg-white/5 text-stone-300"
          : "border-white/10 bg-white/5 text-stone-300";

  return (
    <span
      className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${style}`}
    >
      {label}
    </span>
  );
}

function readableError(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;

    if (typeof message === "string" && message) {
      return message;
    }
  }

  return "The interview room could not start. Check your connection and try again.";
}
