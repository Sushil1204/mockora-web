import { Check, X } from "lucide-react";

import { Reveal } from "./reveal";

const comparisons = [
  {
    traditional: "Practising generic questions",
    mockoraa: "Role-specific interviews",
  },
  {
    traditional: "Practising alone",
    mockoraa: "Interviewing with professionals",
  },
  {
    traditional: "Limited feedback",
    mockoraa: "Personalised feedback",
  },
  {
    traditional: "Guessing what to improve",
    mockoraa: "Actionable improvement areas",
  },
];

export function LandingComparison() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-primary-100/40 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <Reveal className="max-w-3xl">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
            <span aria-hidden="true" className="h-px w-8 bg-terracotta-500" />
            Why real interviewers
          </p>
          <h2 className="mt-5 max-w-[24ch] font-display text-mega font-semibold text-foreground">
            Because practising alone isn&apos;t the same as being interviewed.
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
            Mockoraa is built around the parts of an interview you cannot
            rehearse alone: the questions, the pressure, and the feedback
            afterwards.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="relative mt-12 overflow-hidden rounded-panel border border-border bg-surface shadow-[0_30px_70px_-52px_rgba(8,23,17,0.5)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-primary-900"
            />
            <div
              aria-hidden="true"
              className="landing-noise pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/[0.07]"
            />

            <div className="relative grid grid-cols-2">
              <div className="px-4 py-5 sm:px-7 sm:py-7 lg:px-9">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Traditional preparation
                </p>
                <h3 className="mt-2 max-w-[14ch] font-display text-lg font-semibold leading-tight tracking-tight text-foreground/70 sm:text-2xl">
                  Preparing in the dark.
                </h3>
                <p className="mt-2 hidden text-xs text-muted sm:block">
                  Alone, with whatever questions you can find.
                </p>
              </div>

              <div className="relative border-l border-white/10 px-4 py-5 text-white sm:px-7 sm:py-7 lg:px-9">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta-300">
                  With Mockoraa
                </p>
                <h3 className="mt-2 max-w-[14ch] font-display text-lg font-semibold leading-tight tracking-tight text-white sm:text-2xl">
                  Preparing for the room.
                </h3>
                <p className="mt-2 hidden text-xs text-primary-300 sm:block">
                  With a professional who interviews for a living.
                </p>
              </div>
            </div>

            <div className="relative">
              {comparisons.map((item, index) => (
                <div key={item.mockoraa} className="grid grid-cols-2">
                  <div className="flex items-start gap-2.5 border-t border-border px-4 py-4 sm:gap-3 sm:px-7 sm:py-5 lg:px-9">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border-strong/70 text-muted sm:h-6 sm:w-6">
                      <X aria-hidden="true" className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    </span>
                    <span className="text-[13px] leading-snug text-muted sm:text-[15px]">
                      {/* <span className="mr-1 font-mono text-[9px] tabular-nums text-muted/50 sm:text-[10px]">
                        {String(index + 1).padStart(2, "0")}
                      </span> */}
                      {item.traditional}
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5 border-t border-white/10 px-4 py-4 text-white sm:gap-3 sm:px-7 sm:py-5 lg:px-9">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-terracotta-500/20 text-terracotta-300 sm:h-6 sm:w-6">
                      <Check
                        aria-hidden="true"
                        className="h-3 w-3 sm:h-3.5 sm:w-3.5"
                      />
                    </span>
                    <span className="text-[13px] font-medium leading-snug sm:text-[15px]">
                      {/* <span className="mr-1 font-mono text-[9px] tabular-nums text-primary-400 sm:text-[10px]">
                        {String(index + 1).padStart(2, "0")}
                      </span> */}
                      {item.mockoraa}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted">
            A mock interview is practice, not a promise of an outcome. What
            changes is the quality of the rehearsal and the clarity of the
            feedback you leave with.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
