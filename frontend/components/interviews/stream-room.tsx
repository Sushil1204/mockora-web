"use client";

import {
  CallingState,
  ParticipantView,
  ParticipantsAudio,
  StreamCall,
  StreamVideo,
  useCallStateHooks,
  type Call,
  type StreamVideoClient,
} from "@stream-io/video-react-sdk";
import { useEffect, useState, type ReactNode } from "react";
import { Mic, MicOff, PhoneOff, Users, Video, VideoOff } from "lucide-react";

import { Dialog } from "@/components/ui";
import { mediaErrorMessage } from "@/lib/media-errors";

export type StreamRoomConnection =
  "idle" | "connected" | "reconnecting" | "closed" | "failed";

export function StreamRoom({
  client,
  call,
  counterpartName,
  userName,
  deviceNotice,
  onConnectionChange,
  onCallEnded,
  onLeave,
}: {
  client: StreamVideoClient;
  call: Call;
  counterpartName: string;
  userName: string;
  deviceNotice: string | null;
  onConnectionChange: (connection: StreamRoomConnection) => void;
  onCallEnded: () => void;
  onLeave: () => void;
}) {
  const [confirmLeave, setConfirmLeave] = useState(false);

  return (
    <StreamVideo client={client}>
      <StreamCall call={call}>
        <Room
          counterpartName={counterpartName}
          userName={userName}
          deviceNotice={deviceNotice}
          onConnectionChange={onConnectionChange}
          onCallEnded={onCallEnded}
          onRequestLeave={() => setConfirmLeave(true)}
        />
      </StreamCall>

      <Dialog
        open={confirmLeave}
        onOpenChange={setConfirmLeave}
        title="Leave this interview?"
        description={`You can rejoin while the room window is still open. ${counterpartName} stays in the room.`}
        footer={
          <>
            <button
              type="button"
              onClick={() => setConfirmLeave(false)}
              className="inline-flex h-11 items-center justify-center rounded-control border border-border bg-surface px-5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-muted"
            >
              Stay in interview
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmLeave(false);
                onLeave();
              }}
              className="inline-flex h-11 items-center justify-center rounded-control bg-error px-5 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b]"
            >
              Leave interview
            </button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-muted">
          Leaving stops your camera and microphone. The session stays available
          on the booking page, and the server still controls whether you can
          join again.
        </p>
      </Dialog>
    </StreamVideo>
  );
}

function Room({
  counterpartName,
  userName,
  deviceNotice,
  onConnectionChange,
  onCallEnded,
  onRequestLeave,
}: {
  counterpartName: string;
  userName: string;
  deviceNotice: string | null;
  onConnectionChange: (connection: StreamRoomConnection) => void;
  onCallEnded: () => void;
  onRequestLeave: () => void;
}) {
  const {
    useCallCallingState,
    useParticipants,
    useLocalParticipant,
    useMicrophoneState,
    useCameraState,
  } = useCallStateHooks();
  const callingState = useCallCallingState();
  const participants = useParticipants();
  const localParticipant = useLocalParticipant();
  const {
    isMute: microphoneMuted,
    microphone,
    isTogglePending: microphonePending,
  } = useMicrophoneState();
  const {
    isMute: cameraMuted,
    camera,
    isTogglePending: cameraPending,
  } = useCameraState();
  const [busyMicrophone, setBusyMicrophone] = useState(false);
  const [busyCamera, setBusyCamera] = useState(false);
  const [deviceError, setDeviceError] = useState<string | null>(null);

  useEffect(() => {
    onConnectionChange(connectionFor(callingState));

    if (callingState === CallingState.LEFT) {
      onCallEnded();
    }
  }, [callingState, onCallEnded, onConnectionChange]);

  const remote = participants.find(
    (participant) => !participant.isLocalParticipant,
  );
  const local =
    localParticipant ??
    participants.find((participant) => participant.isLocalParticipant);

  const remoteVideoOn = hasLiveTrack(remote?.videoStream);
  const remoteAudioOn = hasLiveTrack(remote?.audioStream);
  const reconnecting =
    callingState === CallingState.RECONNECTING ||
    callingState === CallingState.MIGRATING;
  const failed =
    callingState === CallingState.OFFLINE ||
    callingState === CallingState.RECONNECTING_FAILED;

  async function toggleMicrophone() {
    if (busyMicrophone || microphonePending) {
      return;
    }

    setBusyMicrophone(true);
    setDeviceError(null);

    try {
      await microphone.toggle();
    } catch (error) {
      setDeviceError(mediaErrorMessage(error));
    } finally {
      setBusyMicrophone(false);
    }
  }

  async function toggleCamera() {
    if (busyCamera || cameraPending) {
      return;
    }

    setBusyCamera(true);
    setDeviceError(null);

    try {
      await camera.toggle();
    } catch (error) {
      setDeviceError(mediaErrorMessage(error));
    } finally {
      setBusyCamera(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-7xl flex-1 px-3 py-3 sm:px-4 sm:py-4">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-stone-900">
          <div className="relative aspect-video max-h-[calc(100dvh-15rem)] min-h-[220px] w-full sm:min-h-[320px]">
            {remote ? (
              <ParticipantView
                participant={remote}
                ParticipantViewUI={null}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-semibold text-stone-200">
                  {initialsFor(counterpartName)}
                </span>
                <div>
                  <p className="text-sm font-medium text-white">
                    {counterpartName}
                  </p>
                  <p className="mt-1 text-xs text-stone-400">
                    Waiting for the other participant to join…
                  </p>
                </div>
              </div>
            )}

            {remote && !remoteVideoOn ? (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-stone-900/80">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-stone-200">
                  {initialsFor(counterpartName)}
                </span>
                <p className="text-sm font-medium text-white">
                  {counterpartName}
                </p>
                <p className="text-xs text-stone-400">Camera off</p>
              </div>
            ) : null}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/85 to-transparent px-4 pb-3 pt-12">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-white">
                    {counterpartName}
                  </p>
                  <p className="text-xs text-stone-300">
                    {remote
                      ? `${remoteVideoOn ? "Camera on" : "Camera off"} · ${
                          remoteAudioOn ? "Microphone on" : "Microphone muted"
                        }`
                      : "Not joined yet"}
                  </p>
                </div>
                {!remoteAudioOn && remote ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-stone-950/70 px-2 py-1 text-[11px] font-medium text-stone-300">
                    <MicOff aria-hidden="true" className="h-3 w-3" />
                    Muted
                  </span>
                ) : null}
              </div>
            </div>

            <div className="absolute bottom-3 right-3 w-28 overflow-hidden rounded-lg border border-white/20 bg-stone-950 shadow-lg sm:w-44">
              <div className="relative aspect-video">
                {local ? (
                  <ParticipantView
                    participant={local}
                    ParticipantViewUI={null}
                    mirror
                    className="h-full w-full object-cover"
                  />
                ) : null}
                {!local || cameraMuted ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-stone-950/90 text-center">
                    <VideoOff
                      aria-hidden="true"
                      className="h-4 w-4 text-stone-400"
                    />
                    <p className="px-1 text-[11px] font-medium text-stone-300">
                      Camera off
                    </p>
                  </div>
                ) : null}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 bg-stone-950/70 px-2 py-1">
                  <p className="truncate text-[11px] font-medium text-white">
                    You
                  </p>
                  {microphoneMuted ? (
                    <>
                      <MicOff
                        aria-hidden="true"
                        className="h-3 w-3 shrink-0 text-stone-300"
                      />
                      <span className="sr-only">Your microphone is muted</span>
                    </>
                  ) : (
                    <>
                      <Mic
                        aria-hidden="true"
                        className="h-3 w-3 shrink-0 text-success"
                      />
                      <span className="sr-only">Your microphone is on</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <ParticipantsAudio participants={participants} />
      </div>

      <div className="border-t border-white/10 bg-stone-950 px-4 py-4 sm:px-6">
        <div className="mx-auto w-full max-w-4xl">
          {reconnecting ? (
            <p className="mb-3 rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-sm text-warning">
              Network interrupted. Reconnecting now — keep this tab open.
            </p>
          ) : null}

          {failed ? (
            <div className="mb-3 rounded-lg border border-error/30 bg-error/10 px-3 py-2 text-sm text-error">
              <p>
                The video connection was lost. Check your network, then leave
                and rejoin while the join window is still open.
              </p>
              <button
                type="button"
                onClick={onRequestLeave}
                className="mt-2 min-h-11 text-xs font-semibold underline underline-offset-2"
              >
                Leave and rejoin
              </button>
            </div>
          ) : null}

          {deviceNotice || deviceError ? (
            <div className="mb-3 rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-sm text-warning">
              <p>{deviceError ?? deviceNotice}</p>
              <p className="mt-1 text-xs">
                Check your browser site permissions, close other apps using the
                camera, and try the control again.
              </p>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <ControlButton
              label={microphoneMuted ? "Unmute microphone" : "Mute microphone"}
              icon={
                microphoneMuted ? (
                  <MicOff aria-hidden="true" className="h-5 w-5" />
                ) : (
                  <Mic aria-hidden="true" className="h-5 w-5" />
                )
              }
              active={!microphoneMuted}
              busy={busyMicrophone || microphonePending}
              onClick={() => void toggleMicrophone()}
            />
            <ControlButton
              label={cameraMuted ? "Turn camera on" : "Turn camera off"}
              icon={
                cameraMuted ? (
                  <VideoOff aria-hidden="true" className="h-5 w-5" />
                ) : (
                  <Video aria-hidden="true" className="h-5 w-5" />
                )
              }
              active={!cameraMuted}
              busy={busyCamera || cameraPending}
              onClick={() => void toggleCamera()}
            />
            <button
              type="button"
              onClick={onRequestLeave}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-error px-5 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950"
            >
              <PhoneOff aria-hidden="true" className="h-5 w-5" />
              <span>Leave</span>
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-xs text-stone-400 sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5">
                <Users aria-hidden="true" className="h-3.5 w-3.5" />
                In this room
              </span>
              {participants.length === 0 ? (
                <span>Connecting participants…</span>
              ) : (
                participants.map((participant) => (
                  <span
                    key={participant.sessionId}
                    className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-stone-200"
                  >
                    {participant.isLocalParticipant
                      ? `${userName} (you)`
                      : participant.name || counterpartName}
                  </span>
                ))
              )}
            </div>
            <p>
              Recording is off. The server closes the room at the end of the
              window.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ControlButton({
  label,
  icon,
  active,
  busy,
  onClick,
}: {
  label: string;
  icon: ReactNode;
  active: boolean;
  busy: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      aria-label={label}
      aria-pressed={active}
      title={label}
      className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white transition-colors hover:border-white/25 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {icon}
      <span className="hidden sm:inline">{busy ? "Updating…" : label}</span>
    </button>
  );
}

function initialsFor(name: string): string {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "?"
  );
}

function hasLiveTrack(stream: MediaStream | undefined): boolean {
  return (
    stream
      ?.getTracks()
      .some((track) => track.readyState === "live" && track.enabled) ?? false
  );
}

function connectionFor(callingState: CallingState): StreamRoomConnection {
  if (callingState === CallingState.JOINED) {
    return "connected";
  }

  if (
    callingState === CallingState.RECONNECTING ||
    callingState === CallingState.MIGRATING
  ) {
    return "reconnecting";
  }

  if (
    callingState === CallingState.OFFLINE ||
    callingState === CallingState.RECONNECTING_FAILED
  ) {
    return "failed";
  }

  if (callingState === CallingState.LEFT) {
    return "closed";
  }

  return "connected";
}
