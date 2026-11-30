import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Layers,
  MessagesSquare,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { buttonClasses } from "@/components/ui/button";
import { Reveal } from "./reveal";

const profileRows = [
  {
    icon: BriefcaseBusiness,
    label: "Professional background",
    detail: "Your roles, companies, and years of experience.",
  },
  {
    icon: Layers,
    label: "Interview focus",
    detail: "The industries, roles, and formats you interview for.",
  },
  {
    icon: CalendarDays,
    label: "Your availability",
    detail: "Only the times you choose to offer.",
  },
  {
    icon: MessagesSquare,
    label: "Structured feedback",
    detail: "Clear notes for every candidate you meet.",
  },
];

export function LandingExpertCta() {
  return (
    <section className="relative overflow-hidden bg-terracotta-700 text-white">
      <div
        aria-hidden="true"
        className="landing-noise pointer-events-none absolute inset-0 opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 h-[34rem] w-[34rem] rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-12 h-[20rem] w-[20rem] rounded-full border border-white/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-primary-950/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-52 w-52 rounded-full bg-terracotta-500/30 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-[84rem] gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14 lg:px-10 lg:py-28">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-100">
            <span aria-hidden="true" className="h-px w-8 bg-terracotta-200" />
            Become an expert
          </p>
          <h2 className="mt-6 max-w-[16ch] font-display text-mega font-semibold leading-[1.02] tracking-[-0.04em] text-white">
            Your experience can help someone land their next opportunity.
          </h2>
          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-terracotta-50 sm:text-base">
            Share your industry knowledge, conduct meaningful mock interviews,
            and help candidates prepare for their next career move.
          </p>

          <div className="mt-9 flex flex-col gap-4">
            <Link
              href="/expert/application"
              className={buttonClasses({
                size: "lg",
                className:
                  "group h-14 w-full justify-between rounded-none bg-white px-5 text-[15px] text-primary-900 shadow-[0_18px_40px_-22px_rgba(8,23,17,0.7)] hover:bg-terracotta-50 sm:w-auto sm:min-w-[19rem] sm:px-6",
              })}
            >
              <span className="flex flex-col items-start">
                <span className="font-semibold">Join as an expert</span>
                <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted">
                  Reviewed before listing
                </span>
              </span>
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-900 text-white transition-transform duration-300 group-hover:translate-x-0.5"
              >
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            <p className="flex items-center gap-2 text-xs text-terracotta-100">
              <ShieldCheck aria-hidden="true" className="h-4 w-4" />
              Every application is reviewed by our team.
            </p>
          </div>

          <div className="mt-9 grid max-w-md gap-px overflow-hidden rounded-lg border border-white/20 bg-white/20 sm:grid-cols-3">
            {[
              { label: "Your expertise", value: "On the record" },
              { label: "Your time", value: "You choose" },
              { label: "Every session", value: "Structured notes" },
            ].map((item) => (
              <div key={item.label} className="bg-terracotta-700/90 px-3.5 py-3">
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-terracotta-200">
                  {item.label}
                </p>
                <p className="mt-1 text-[13px] font-medium text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal
          delay={120}
          className="relative mx-auto w-full max-w-[33rem] lg:ml-auto"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-6 -bottom-5 top-8 rotate-2 rounded-panel bg-primary-950/30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-12 -bottom-3 top-16 rotate-1 rounded-panel bg-primary-950/20"
          />

          <div className="relative rounded-panel border border-white/40 bg-background p-5 text-foreground shadow-[0_34px_80px_-34px_rgba(8,23,17,0.6)] sm:p-7">
            <div className="flex items-start justify-between gap-3 border-b border-border pb-5">
              <div className="flex items-center gap-3.5">
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary-200 bg-primary-50 text-primary-700 sm:h-14 sm:w-14">
                  <span
                    aria-hidden="true"
                    className="absolute -inset-1 rounded-full border border-primary-200/60"
                  />
                  <UserRound
                    aria-hidden="true"
                    className="h-6 w-6"
                    strokeWidth={1.2}
                  />
                </span>
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-terracotta-600">
                    Profile preview
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold leading-tight tracking-tight sm:text-xl">
                    Your experience, on the record.
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-success/20 bg-success-soft px-2.5 py-1 text-[10px] font-semibold text-success">
                <ShieldCheck aria-hidden="true" className="h-3 w-3" />
                Reviewed
              </span>
            </div>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {profileRows.map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    key={row.label}
                    className="rounded-lg border border-border bg-surface p-3.5 transition-colors duration-300 hover:border-primary-200"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-primary-200 bg-primary-50 text-primary-700">
                      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <p className="mt-2.5 text-[13px] font-semibold leading-tight text-foreground">
                      {row.label}
                    </p>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                      {row.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-[11px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-success"
                />
                Listed only after review
              </span>
              <span className="font-semibold text-primary-700">
                Candidates book your open times
              </span>
            </div>
          </div>

          <span className="absolute -bottom-6 left-4 inline-flex rotate-[-2deg] items-center gap-2 rounded-full bg-primary-950 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white shadow-popover sm:left-8">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-terracotta-400"
            />
            Expert applications open
          </span>
        </Reveal>
      </div>
    </section>
  );
}
