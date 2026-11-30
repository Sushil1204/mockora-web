import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck2,
  CalendarDays,
  Check,
  ClipboardCheck,
  FileText,
  Search,
  Video,
} from "lucide-react";

import { buttonClasses } from "@/components/ui/button";
import { Reveal } from "./reveal";

const steps = [
  {
    number: "01",
    step: "Step one",
    title: "Find your expert",
    description:
      "Discover professionals based on your target role, industry, and experience.",
    detail: "Industry · Role · Interview type",
    icon: Search,
  },
  {
    number: "02",
    step: "Step two",
    title: "Book your session",
    description:
      "Choose an available time and request a personalised mock interview.",
    detail: "Open times · Expert approval",
    icon: CalendarCheck2,
  },
  {
    number: "03",
    step: "Step three",
    title: "Get real feedback",
    description:
      "Understand your strengths, identify gaps, and learn what to improve.",
    detail: "Strengths · Gaps · Next steps",
    icon: ClipboardCheck,
  },
];

function StepPreview({ step }: { step: string }) {
  if (step === "01") {
    return (
      <div
        aria-hidden="true"
        className="rounded-xl border border-white/12 bg-white/[0.045] p-3.5 shadow-[0_20px_45px_-32px_rgba(0,0,0,0.9)] backdrop-blur-sm transition-colors duration-300 group-hover:border-white/20"
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-primary-300">
            Find an expert
          </p>
          <Search className="h-3 w-3 text-primary-400" />
        </div>
        <div className="mt-2.5 flex items-center gap-2 rounded-md border border-white/10 bg-black/25 px-2.5 py-2">
          <Search className="h-3 w-3 shrink-0 text-primary-400" />
          <span className="truncate text-[10px] text-primary-200">
            Backend engineer
          </span>
          <span className="ml-auto h-3 w-px bg-white/20" />
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          <span className="rounded-full bg-terracotta-500/20 px-2 py-0.5 text-[9px] font-medium text-terracotta-200">
            Technology
          </span>
          <span className="rounded-full bg-terracotta-500/20 px-2 py-0.5 text-[9px] font-medium text-terracotta-200">
            Senior
          </span>
          <span className="rounded-full border border-white/15 px-2 py-0.5 text-[9px] text-primary-200">
            System design
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-2 border-t border-white/10 pt-2.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/15 text-primary-300">
            <Check className="h-2.5 w-2.5" />
          </span>
          <span className="text-[9px] text-primary-300">
            Matched to your target role
          </span>
        </div>
      </div>
    );
  }

  if (step === "02") {
    return (
      <div
        aria-hidden="true"
        className="rounded-xl border border-white/12 bg-white/[0.045] p-3.5 shadow-[0_20px_45px_-32px_rgba(0,0,0,0.9)] backdrop-blur-sm transition-colors duration-300 group-hover:border-white/20"
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-primary-300">
            Pick a time
          </p>
          <CalendarDays className="h-3 w-3 text-primary-400" />
        </div>
        <div className="mt-2.5 grid grid-cols-5 gap-1">
          {["M", "T", "W", "T", "F"].map((day, index) => (
            <span
              key={`${day}-${index}`}
              className={
                index === 2
                  ? "flex h-7 items-center justify-center rounded-md bg-white text-[9px] font-bold text-primary-900"
                  : "flex h-7 items-center justify-center rounded-md border border-white/10 text-[9px] text-primary-300"
              }
            >
              {day}
            </span>
          ))}
        </div>
        <div className="mt-1.5 grid grid-cols-2 gap-1">
          <span className="flex h-6 items-center justify-center rounded-md border border-white/10 text-[9px] text-primary-200">
            10:00
          </span>
          <span className="flex h-6 items-center justify-center rounded-md bg-terracotta-500 text-[9px] font-semibold text-white">
            14:30
          </span>
          <span className="flex h-6 items-center justify-center rounded-md border border-white/10 text-[9px] text-primary-200">
            16:00
          </span>
          <span className="flex h-6 items-center justify-center rounded-md border border-white/10 text-[9px] text-primary-200">
            18:30
          </span>
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
          <span className="text-[9px] text-primary-300">Expert approves</span>
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-semibold text-primary-100">
            Request time
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="rounded-xl border border-white/12 bg-white/[0.045] p-3.5 shadow-[0_20px_45px_-32px_rgba(0,0,0,0.9)] backdrop-blur-sm transition-colors duration-300 group-hover:border-white/20"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-primary-300">
          Interview report
        </p>
        <FileText className="h-3 w-3 text-primary-400" />
      </div>
      <div className="mt-3 space-y-2.5">
        {[
          { label: "Strengths", width: "84%", tone: "bg-primary-400" },
          { label: "Gaps", width: "46%", tone: "bg-terracotta-400" },
          { label: "Next steps", width: "68%", tone: "bg-primary-300" },
        ].map((row) => (
          <div key={row.label}>
            <div className="flex items-center justify-between">
              <span className="text-[9px] text-primary-200">{row.label}</span>
              <span className="h-1 w-1 rounded-full bg-white/30" />
            </div>
            <span className="mt-1 flex h-1 overflow-hidden rounded-full bg-white/10">
              <span
                className={`h-full rounded-full ${row.tone}`}
                style={{ width: row.width }}
              />
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-1.5 border-t border-white/10 pt-2.5">
        <Check className="h-2.5 w-2.5 text-primary-300" />
        <span className="text-[9px] text-primary-300">
          Attached to your booking
        </span>
      </div>
    </div>
  );
}

export function LandingSteps() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-primary-900 text-white"
    >
      <div
        aria-hidden="true"
        className="landing-grid-fade pointer-events-none absolute inset-0"
      />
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

      <div className="relative mx-auto grid w-full max-w-[84rem] gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16 lg:px-10 lg:py-28">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-300">
              <span aria-hidden="true" className="h-px w-8 bg-terracotta-400" />
              How Mockoraa works
            </p>
            <h2 className="mt-5 max-w-[12ch] font-display text-mega font-semibold">
              Three steps. One real interview.
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-primary-200 sm:text-base">
              Mockoraa is built around the interview itself — not another list
              of generic questions. Here is the whole path.
            </p>
            <Link
              href="/experts"
              className={buttonClasses({
                variant: "secondary",
                className:
                  "group mt-8 h-12 rounded-none border-white/20 bg-transparent px-5 text-white shadow-none hover:border-white/40 hover:bg-white/[0.06] hover:text-white",
              })}
            >
              Explore the directory
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>

            <div className="mt-10 hidden items-center gap-3 border-t border-white/15 pt-5 lg:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-primary-200">
                <Video aria-hidden="true" className="h-4 w-4" />
              </span>
              <p className="max-w-[15rem] text-xs leading-relaxed text-primary-300">
                Every session is a live, one-to-one conversation with your
                expert.
              </p>
            </div>
          </Reveal>
        </div>

        <ol className="border-t border-white/15">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <li key={step.number} className="border-b border-white/15">
                <Reveal delay={40}>
                  <div className="group grid gap-6 py-8 sm:gap-8 sm:py-9 lg:grid-cols-[1fr_14.5rem] lg:items-center lg:gap-10">
                    <div className="flex gap-4 sm:gap-6">
                      <span
                        aria-hidden="true"
                        className="pt-0.5 font-display text-[2.6rem] font-semibold leading-none tabular-nums text-white/20 transition-colors duration-300 group-hover:text-terracotta-300/80 sm:text-5xl"
                      >
                        {step.number}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-primary-200 transition-colors duration-300 group-hover:border-terracotta-400/50 group-hover:text-terracotta-300">
                            <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                          </span>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary-300">
                            {step.step}
                          </p>
                        </div>
                        <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-[1.8rem]">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 max-w-lg text-[15px] leading-relaxed text-primary-200 sm:text-base">
                          {step.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {step.detail.split(" · ").map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/12 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.13em] text-primary-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pl-[3.4rem] sm:pl-[3.9rem] lg:pl-0">
                      <StepPreview step={step.number} />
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
