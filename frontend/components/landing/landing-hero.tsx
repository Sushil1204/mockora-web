import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Check,
  MessagesSquare,
  Mic,
  PhoneOff,
  UserRound,
  Video,
} from "lucide-react";

import { buttonClasses } from "@/components/ui/button";

const proofPoints = [
  { icon: BadgeCheck, label: "Reviewed expert profiles" },
  { icon: Video, label: "One-to-one video sessions" },
  { icon: MessagesSquare, label: "Structured written feedback" },
];

export function LandingHero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div
        aria-hidden="true"
        className="landing-grid pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 h-[34rem] w-[34rem] rounded-full bg-primary-100/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-terracotta-100/40 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[84rem] px-5 pb-32 pt-14 sm:px-8 sm:pb-36 sm:pt-20 lg:px-10 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-16 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10 xl:gap-16">
          <div className="relative z-10">
            <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-700">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-terracotta-500 motion-reduce:animate-none"
              />
              One-to-one mock interviews
            </p>

            <h1 className="mt-6 max-w-[15ch] font-display text-hero font-semibold text-foreground">
              Your next interview deserves a{" "}
              <span className="relative inline-block text-primary-600">
                real interviewer.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 12"
                  fill="none"
                  className="absolute -bottom-1 left-0 h-2.5 w-full text-terracotta-500 sm:-bottom-2 sm:h-3"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 8C52 3 128 2 258 6.5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-7 max-w-md text-lead text-muted sm:mt-8">
              Practise with experienced professionals, get honest feedback, and
              walk into your next interview with confidence.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/experts"
                className={buttonClasses({
                  size: "lg",
                  className:
                    "group h-13 rounded-none px-7 shadow-none hover:bg-primary-700",
                })}
              >
                Find your interviewer
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/expert/application"
                className={buttonClasses({
                  variant: "secondary",
                  size: "lg",
                  className:
                    "h-13 rounded-none border-border-strong bg-transparent px-6 shadow-none hover:bg-surface",
                })}
              >
                Become an expert
              </Link>
            </div>

            <p className="mt-4 flex items-center gap-2 text-xs text-muted">
              <CalendarDays aria-hidden="true" className="h-3.5 w-3.5" />
              Browse freely. Sign in when you are ready to request a time.
            </p>
          </div>

          <div
            role="img"
            aria-label="Preview of a one-to-one Mockoraa video interview, with interviewer and candidate tiles, a session focus note, and a feedback checklist."
            className="relative mx-auto w-full max-w-[31rem] lg:mx-0 lg:ml-auto"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-x-3 bottom-10 top-12 rotate-[-3deg] rounded-[2rem] border border-primary-200/80 bg-primary-100/40"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-8 bottom-2 top-20 rounded-[2rem] bg-primary-900/10 blur-2xl"
            />

            <div className="relative rounded-[1.55rem] border border-primary-950/70 bg-primary-950 p-2 shadow-[0_32px_80px_-34px_rgba(8,23,17,0.6)] sm:p-2.5">
              <div className="overflow-hidden rounded-[1.15rem] bg-primary-950">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 animate-pulse-soft rounded-full bg-terracotta-500 motion-reduce:animate-none"
                    />
                    <span className="truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-primary-200">
                      Mock interview · In session
                    </span>
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-white/60">
                    42:18
                  </span>
                </div>

                <div className="relative aspect-[4/3.45] p-2.5 sm:aspect-[4/3.2] sm:p-3">
                  <div className="absolute inset-2.5 overflow-hidden rounded-[0.9rem] border border-white/10 bg-[linear-gradient(145deg,#1b4332_0%,#0b1f17_52%,#122e22_100%)] sm:inset-3">
                    <div
                      aria-hidden="true"
                      className="landing-noise absolute inset-0 opacity-30"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10 bg-white/[0.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-24 -left-14 h-52 w-52 rounded-full bg-terracotta-500/10 blur-2xl"
                    />

                    <span className="absolute left-3.5 top-3.5 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/20 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-primary-100">
                      <span className="h-1 w-1 rounded-full bg-terracotta-400" />
                      Interviewer
                    </span>

                    <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
                      <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-primary-100 sm:h-24 sm:w-24">
                        <UserRound
                          aria-hidden="true"
                          className="h-9 w-9 sm:h-10 sm:w-10"
                          strokeWidth={1.1}
                        />
                      </span>
                      <p className="mt-4 font-display text-sm font-semibold text-primary-50">
                        Your interviewer
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-primary-300">
                        Industry professional
                      </p>
                    </div>

                    <div className="absolute bottom-3 right-3 w-[5.4rem] overflow-hidden rounded-lg border border-white/20 bg-primary-900 shadow-lg sm:w-24">
                      <div className="flex aspect-[4/3] items-center justify-center bg-[linear-gradient(160deg,#2d6a4f,#0d2219)]">
                        <UserRound
                          aria-hidden="true"
                          className="h-6 w-6 text-primary-200"
                          strokeWidth={1.25}
                        />
                      </div>
                      <p className="bg-black/40 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-white/70">
                        You
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
                  <p className="hidden text-[10px] uppercase tracking-[0.14em] text-primary-300 min-[380px]:block">
                    Behavioural · 45 min
                  </p>
                  <div className="flex items-center gap-2">
                    {[Mic, Video, PhoneOff].map((Icon, index) => (
                      <span
                        key={index}
                        className={
                          index === 2
                            ? "flex h-8 w-8 items-center justify-center rounded-full bg-terracotta-600/90 text-white"
                            : "flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.07] text-primary-100"
                        }
                      >
                        <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-8 right-0 hidden w-[11.5rem] rotate-2 rounded-xl border border-border bg-surface p-3 shadow-popover animate-float motion-reduce:animate-none sm:-right-6 sm:block sm:w-48 sm:p-3.5">
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
                Session focus
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="rounded-full border border-primary-200 bg-primary-50 px-2 py-0.5 text-[10px] font-semibold text-primary-700">
                  System design
                </span>
                <span className="rounded-full border border-border bg-surface-muted px-2 py-0.5 text-[10px] font-medium text-muted">
                  Senior level
                </span>
              </div>
            </div>

            <div className="absolute -bottom-10 -left-2 w-[13.5rem] -rotate-1 rounded-xl border border-border bg-surface p-4 shadow-popover animate-float-delayed motion-reduce:animate-none sm:-bottom-8 sm:-left-7 sm:w-60">
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-terracotta-600">
                After the session
              </p>
              <ul className="mt-2.5 space-y-1.5 text-[11px] leading-snug text-foreground sm:text-xs">
                {[
                  "Strengths you can name",
                  "Gaps worth closing",
                  "Next steps to prepare",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-700">
                      <Check aria-hidden="true" className="h-2.5 w-2.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-28 grid gap-4 border-t border-border pt-6 sm:mt-32 sm:grid-cols-3 sm:gap-6 lg:mt-24">
          {proofPoints.map((point) => {
            const Icon = point.icon;
            return (
              <p
                key={point.label}
                className="flex items-center gap-2.5 text-xs font-medium text-muted sm:text-sm"
              >
                <Icon
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-primary-600"
                />
                {point.label}
              </p>
            );
          })}
        </div>
      </div>
    </section>
  );
}
