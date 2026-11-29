import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "./reveal";

export function LandingFinalCta() {
  return (
    <section className="relative overflow-hidden bg-primary-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 h-[36rem] w-[36rem] -translate-y-1/2 rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-1/2 h-[22rem] w-[22rem] -translate-y-1/2 rounded-full border border-white/[0.05]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-terracotta-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-[84rem] gap-12 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-[1fr_auto] lg:items-end lg:px-10 lg:py-36">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-300">
            <span aria-hidden="true" className="h-px w-8 bg-terracotta-400" />
            Your next move
          </p>
          <h2 className="mt-6 max-w-[17ch] font-display text-hero font-semibold text-white">
            Your next opportunity starts with better preparation.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-200">
            Find the right professional, practise with purpose, and prepare to
            make your next move.
          </p>
        </Reveal>

        <Reveal delay={120} className="lg:pb-2">
          <Link
            href="/experts"
            className="group inline-flex w-full items-center justify-between gap-8 rounded-none bg-white px-6 py-4 text-primary-950 transition-colors hover:bg-terracotta-50 sm:w-auto sm:min-w-[21rem] sm:px-7 sm:py-5"
          >
            <span className="text-left">
              <span className="block font-display text-lg font-semibold tracking-tight sm:text-xl">
                Find your interviewer
              </span>
              <span className="mt-0.5 block text-xs text-muted">
                Browse freely. Sign in to book.
              </span>
            </span>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-900 text-white transition-colors duration-300 group-hover:bg-terracotta-600">
              <ArrowUpRight
                aria-hidden="true"
                className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
