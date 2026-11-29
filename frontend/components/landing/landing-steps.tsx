import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck2,
  ClipboardCheck,
  Search,
} from "lucide-react";

import { buttonClasses } from "@/components/ui/button";
import { Reveal } from "./reveal";

const steps = [
  {
    number: "01",
    title: "Find your expert",
    description:
      "Discover professionals based on your target role, industry, and experience.",
    detail: "Industry · Role · Interview type",
    icon: Search,
  },
  {
    number: "02",
    title: "Book your session",
    description:
      "Choose an available time and request a personalised mock interview.",
    detail: "Open times · Expert approval",
    icon: CalendarCheck2,
  },
  {
    number: "03",
    title: "Get real feedback",
    description:
      "Understand your strengths, identify gaps, and learn what to improve.",
    detail: "Strengths · Gaps · Next steps",
    icon: ClipboardCheck,
  },
];

export function LandingSteps() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-primary-900 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[38rem] w-[38rem] rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-[26rem] w-[26rem] rounded-full border border-white/[0.05]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-terracotta-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-[84rem] gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 lg:px-10 lg:py-32">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-300">
              <span aria-hidden="true" className="h-px w-8 bg-terracotta-400" />
              How Mockoraa works
            </p>
            <h2 className="mt-6 max-w-[13ch] font-display text-mega font-semibold">
              Three steps. One real interview.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-200 sm:text-base">
              Mockoraa is built around the interview itself — not another list
              of generic questions. Here is the whole path.
            </p>
            <Link
              href="/experts"
              className={buttonClasses({
                variant: "secondary",
                className:
                  "mt-8 rounded-none border-white/20 bg-transparent text-white shadow-none hover:border-white/40 hover:bg-white/[0.06] hover:text-white",
              })}
            >
              Explore the directory
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <ol className="border-t border-white/15">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <li key={step.number} className="border-b border-white/15">
                <Reveal delay={index * 90}>
                  <div className="group grid gap-5 py-9 sm:grid-cols-[5.5rem_1fr] sm:gap-8 sm:py-11">
                    <div className="flex items-start gap-3">
                      <span className="font-display text-4xl font-semibold tabular-nums text-terracotta-300/90 transition-colors duration-300 group-hover:text-terracotta-300 sm:text-5xl">
                        {step.number}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-5">
                        <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-[1.75rem]">
                          {step.title}
                        </h3>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-primary-200 transition-colors duration-300 group-hover:border-terracotta-400/50 group-hover:text-terracotta-300">
                          <Icon aria-hidden="true" className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="mt-3 max-w-lg text-sm leading-relaxed text-primary-200 sm:text-base">
                        {step.description}
                      </p>
                      <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary-400">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
