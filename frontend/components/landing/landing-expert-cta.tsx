import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  Layers,
  MessagesSquare,
  ShieldCheck,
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
    label: "Availability",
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
        className="pointer-events-none absolute -right-24 -top-28 h-[30rem] w-[30rem] rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-primary-950/20 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-[84rem] gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16 lg:px-10 lg:py-28">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-100">
            <span aria-hidden="true" className="h-px w-8 bg-terracotta-200" />
            Become an expert
          </p>
          <h2 className="mt-6 max-w-[18ch] font-display text-mega font-semibold text-white">
            Your experience can help someone land their next opportunity.
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-terracotta-50 sm:text-base">
            Share your industry knowledge, conduct meaningful mock interviews,
            and help candidates prepare for their next career move.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/expert/application"
              className={buttonClasses({
                size: "lg",
                className:
                  "group h-13 rounded-none bg-white px-7 text-primary-900 shadow-none hover:bg-terracotta-50",
              })}
            >
              Join as an expert
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
            <p className="flex items-center gap-2 text-xs text-terracotta-100">
              <ShieldCheck aria-hidden="true" className="h-4 w-4" />
              Every application is reviewed by our team.
            </p>
          </div>
        </Reveal>

        <Reveal
          delay={120}
          className="relative mx-auto w-full max-w-[32rem] lg:ml-auto"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-6 -bottom-4 top-8 rotate-2 rounded-panel bg-primary-950/25"
          />
          <div className="relative rounded-panel border border-white/40 bg-background p-6 text-foreground shadow-[0_30px_70px_-30px_rgba(8,23,17,0.55)] sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
                  Expert profile
                </p>
                <p className="mt-2 font-display text-xl font-semibold tracking-tight">
                  Your experience, on the record.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-success/20 bg-success-soft px-2.5 py-1 text-[10px] font-semibold text-success">
                <ShieldCheck aria-hidden="true" className="h-3 w-3" />
                Reviewed
              </span>
            </div>

            <ul className="mt-5 space-y-4">
              {profileRows.map((row) => {
                const Icon = row.icon;
                return (
                  <li key={row.label} className="flex gap-3.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary-200 bg-primary-50 text-primary-700">
                      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {row.label}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">
                        {row.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4 text-[11px] text-muted">
              <span>Application preview</span>
              <span className="font-semibold text-primary-700">
                Reviewed before listing
              </span>
            </div>
          </div>

          <span className="absolute -bottom-5 right-4 inline-flex rotate-[-2deg] items-center rounded-full bg-primary-950 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white shadow-popover sm:right-8">
            Expert applications
          </span>
        </Reveal>
      </div>
    </section>
  );
}
