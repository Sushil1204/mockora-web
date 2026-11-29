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
    <section className="border-b border-border bg-background">
      <div className="mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <Reveal className="max-w-3xl">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
            <span aria-hidden="true" className="h-px w-8 bg-terracotta-500" />
            Why real interviewers
          </p>
          <h2 className="mt-5 max-w-[24ch] font-display text-mega font-semibold text-foreground">
            Because practising alone isn&apos;t the same as being interviewed.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Mockoraa is built around the parts of an interview you cannot
            rehearse alone: the questions, the pressure, and the feedback
            afterwards.
          </p>
        </Reveal>

        <div className="relative mt-12 grid gap-4 lg:grid-cols-2 lg:gap-6">
          <Reveal>
            <div className="h-full rounded-panel border border-border bg-surface-muted p-6 sm:p-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                Traditional preparation
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground/70">
                Preparing in the dark.
              </h3>
              <ul className="mt-7 border-t border-border">
                {comparisons.map((item) => (
                  <li
                    key={item.traditional}
                    className="flex items-center gap-3 border-b border-border py-4 text-sm text-muted sm:text-base"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border-strong/70 text-muted">
                      <X aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    {item.traditional}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative h-full overflow-hidden rounded-panel border border-primary-800 bg-primary-900 p-6 text-white sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full border border-white/[0.07]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-terracotta-500/10 blur-3xl"
              />
              <p className="relative text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta-300">
                With Mockoraa
              </p>
              <h3 className="relative mt-3 font-display text-2xl font-semibold tracking-tight text-white">
                Preparing for the room.
              </h3>
              <ul className="relative mt-7 border-t border-white/15">
                {comparisons.map((item) => (
                  <li
                    key={item.mockoraa}
                    className="flex items-center gap-3 border-b border-white/15 py-4 text-sm text-white sm:text-base"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terracotta-500/20 text-terracotta-300">
                      <Check aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    {item.mockoraa}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-muted lg:flex"
          >
            vs
          </span>
        </div>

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
