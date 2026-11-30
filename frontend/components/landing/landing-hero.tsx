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
  {
    icon: BadgeCheck,
    label: "Reviewed expert profiles",
    detail: "Every professional is vetted before listing.",
  },
  {
    icon: Video,
    label: "One-to-one video sessions",
    detail: "A real interview, not a recorded course.",
  },
  {
    icon: MessagesSquare,
    label: "Structured written feedback",
    detail: "Strengths, gaps, and what to work on next.",
  },
];

const audioLevels = [0.9, 0.55, 1, 0.4, 0.75, 0.5];

export function LandingHero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div
        aria-hidden="true"
        className="landing-grid pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="landing-paper pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-[36rem] w-[36rem] rounded-full bg-primary-100/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-terracotta-100/50 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[84rem] px-5 pb-12 pt-9 sm:px-8 sm:pb-14 sm:pt-12 lg:px-10 lg:pb-14 lg:pt-14">
        <div className="grid items-center gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 xl:gap-14">
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-primary-200/80 bg-surface/80 py-1.5 pl-2.5 pr-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-700 shadow-[0_1px_0_rgba(28,25,23,0.03)] backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-terracotta-500 motion-reduce:animate-none"
              />
              One-to-one mock interviews
              <span
                aria-hidden="true"
                className="hidden h-3 w-px bg-primary-200 sm:block"
              />
              <span className="hidden font-medium normal-case tracking-normal text-muted sm:inline">
                with real professionals
              </span>
            </p>

            <h1 className="mt-7 max-w-[12.5ch] font-display text-hero font-semibold text-foreground">
              Your next interview deserves a{" "}
              <span className="relative inline-block text-primary-600">
                real interviewer.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 14"
                  fill="none"
                  className="absolute -bottom-1.5 left-0 h-3 w-full text-terracotta-500 sm:-bottom-2.5 sm:h-3.5"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 9.5C60 3.5 140 2.5 278 8"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-7 max-w-[35rem] text-lead text-muted">
              Practise a realistic interview with an experienced professional,
              get honest feedback on how you came across, and walk into the
              real thing knowing exactly what to work on.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5">
              <Link
                href="/experts"
                className={buttonClasses({
                  size: "lg",
                  className:
                    "group h-14 rounded-none px-6 text-[15px] shadow-[0_14px_30px_-18px_rgba(27,67,50,0.85)] hover:bg-primary-700 sm:px-7",
                })}
              >
                Find your interviewer
                <span
                  aria-hidden="true"
                  className="ml-1 flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
              <Link
                href="/expert/application"
                className={buttonClasses({
                  variant: "secondary",
                  size: "lg",
                  className:
                    "group h-14 rounded-none border-border-strong bg-transparent px-6 text-[15px] shadow-none hover:bg-surface",
                })}
              >
                Become an expert
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            <p className="mt-5 flex items-start gap-2 text-[13px] leading-relaxed text-muted">
              <CalendarDays
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-primary-600"
              />
              Browse freely. Sign in when you are ready to request a time.
            </p>
          </div>

          <div
            role="img"
            aria-label="Preview of a one-to-one Mockoraa video interview: an interviewer on video, the candidate's self view, the current interview question, and a written feedback card from the session."
            className="relative mx-auto w-full max-w-[33rem] animate-rise pb-0 pt-6 sm:pb-12 lg:mx-0 lg:ml-auto"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-x-2 bottom-24 top-12 rotate-[-2.5deg] rounded-[2.1rem] border border-primary-200/70 bg-primary-100/45"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-10 bottom-24 top-24 rounded-[2.5rem] bg-primary-900/15 blur-2xl"
            />

            <div className="relative rounded-[1.6rem] border border-primary-950/70 bg-primary-950 p-2 shadow-[0_38px_90px_-40px_rgba(8,23,17,0.65)] sm:p-2.5">
              <div className="overflow-hidden rounded-[1.2rem] bg-primary-950">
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
                  <span className="flex items-center gap-1.5 font-mono text-[10px] tabular-nums text-white/60">
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-white/40"
                    />
                    24:08
                  </span>
                </div>

                <div className="p-2.5 sm:p-3">
                  <div className="relative aspect-[4/3.5] overflow-hidden rounded-[0.95rem] border border-white/10 bg-[linear-gradient(150deg,#1d4a37_0%,#0b1f17_55%,#143427_100%)] sm:aspect-[4/3.2]">
                    <div
                      aria-hidden="true"
                      className="landing-noise absolute inset-0 opacity-25"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10 bg-white/[0.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-terracotta-500/10 blur-2xl"
                    />

                    <span className="absolute left-3.5 top-3.5 z-10 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/25 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-primary-100 backdrop-blur-sm">
                      <span className="h-1 w-1 rounded-full bg-terracotta-400" />
                      Interviewer
                    </span>

                    <div className="absolute inset-0 flex flex-col items-center justify-center pb-16 pt-8">
                      <span className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-white/20 bg-white/[0.07] text-primary-100 sm:h-24 sm:w-24">
                        <span
                          aria-hidden="true"
                          className="absolute -inset-2.5 rounded-full border border-white/10"
                        />
                        <UserRound
                          aria-hidden="true"
                          className="h-9 w-9 sm:h-11 sm:w-11"
                          strokeWidth={1.05}
                        />
                      </span>
                      <p className="mt-3.5 font-display text-sm font-semibold text-primary-50 sm:text-base">
                        Your interviewer
                      </p>
                      <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-primary-300">
                        Industry professional · Mockoraa panel
                      </p>

                      <div
                        aria-hidden="true"
                        className="mt-3 flex h-4 items-end gap-[3px]"
                      >
                        {audioLevels.map((height, index) => (
                          <span
                            key={index}
                            style={{
                              height: `${height * 100}%`,
                              animationDelay: `${index * 130}ms`,
                            }}
                            className="w-[3px] origin-bottom animate-level rounded-full bg-terracotta-400/80 motion-reduce:animate-none"
                          />
                        ))}
                      </div>
                    </div>

                    <div className="absolute right-2.5 top-2.5 w-[5.6rem] overflow-hidden rounded-lg border border-white/20 bg-primary-900 shadow-lg sm:right-3 sm:top-3 sm:w-28">
                      <div className="flex aspect-[4/3] items-center justify-center bg-[linear-gradient(160deg,#2f7053,#0d2219)]">
                        <UserRound
                          aria-hidden="true"
                          className="h-6 w-6 text-primary-200"
                          strokeWidth={1.25}
                        />
                      </div>
                      <p className="flex items-center justify-between bg-black/45 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-white/70">
                        You
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rounded-full bg-success"
                        />
                      </p>
                    </div>

                    <div className="absolute inset-x-2.5 bottom-2.5 rounded-lg border border-white/12 bg-primary-950/80 px-3 py-2.5 backdrop-blur-sm sm:inset-x-3 sm:bottom-3 sm:px-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-[8px] font-semibold uppercase tracking-[0.18em] text-terracotta-300">
                          Question 3 of 6
                        </p>
                        <span className="font-mono text-[8px] tabular-nums text-white/45">
                          Behavioural
                        </span>
                      </div>
                      <p className="mt-1 truncate text-[11px] leading-snug text-primary-50 sm:text-xs">
                        Walk me through a project you led from start to finish.
                      </p>
                      <div
                        aria-hidden="true"
                        className="mt-2 flex items-center gap-1"
                      >
                        <span className="h-[2px] flex-1 rounded-full bg-terracotta-400/90" />
                        <span className="h-[2px] flex-1 rounded-full bg-terracotta-400/90" />
                        <span className="h-[2px] flex-1 rounded-full bg-white/15" />
                        <span className="h-[2px] flex-1 rounded-full bg-white/15" />
                        <span className="h-[2px] flex-1 rounded-full bg-white/15" />
                        <span className="h-[2px] flex-1 rounded-full bg-white/15" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
                  <p className="hidden text-[10px] uppercase tracking-[0.14em] text-primary-300 min-[400px]:block">
                    45 min · One-to-one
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

            <div className="absolute -top-10 right-0 hidden w-48 rotate-2 rounded-xl border border-border bg-surface p-3.5 shadow-popover animate-float motion-reduce:animate-none xl:-right-6 xl:block">
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
                Session focus
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <span className="rounded-full border border-primary-200 bg-primary-50 px-2 py-0.5 text-[10px] font-semibold text-primary-700">
                  System design
                </span>
                <span className="rounded-full border border-border bg-surface-muted px-2 py-0.5 text-[10px] font-medium text-muted">
                  Senior level
                </span>
              </div>
              <p className="mt-2.5 flex items-center gap-1.5 text-[10px] text-muted">
                <CalendarDays aria-hidden="true" className="h-3 w-3" />
                Chosen by you when booking
              </p>
            </div>

            <div className="relative mt-3 w-full rounded-xl border border-border bg-surface p-4 shadow-[0_26px_60px_-30px_rgba(8,23,17,0.55)] sm:absolute sm:-bottom-3 sm:-left-7 sm:mt-0 sm:w-64 sm:-rotate-1 sm:animate-float-delayed sm:motion-reduce:animate-none">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-terracotta-600">
                  Feedback after the session
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-1.5 py-0.5 text-[8px] font-semibold text-success">
                  <Check aria-hidden="true" className="h-2.5 w-2.5" />
                  Shared
                </span>
              </div>
              <ul className="mt-3 space-y-2.5">
                {[
                  { label: "Strengths you can name", width: "82%" },
                  { label: "Gaps worth closing", width: "54%" },
                  { label: "Next steps to prepare", width: "68%" },
                ].map((item) => (
                  <li key={item.label}>
                    <p className="text-[11px] leading-snug text-foreground">
                      {item.label}
                    </p>
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-1 overflow-hidden rounded-full bg-surface-muted"
                    >
                      <span
                        className="h-full rounded-full bg-primary-400"
                        style={{ width: item.width }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3 lg:mt-12">
          {proofPoints.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.label}
                className="flex items-start gap-3 bg-background/80 px-4 py-4 backdrop-blur-sm"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary-200/80 bg-primary-50 text-primary-600">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-foreground">
                    {point.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">
                    {point.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
