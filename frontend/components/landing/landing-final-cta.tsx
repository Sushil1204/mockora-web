import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";

import { Reveal } from "./reveal";

export function LandingFinalCta() {
  return (
    <section className="relative overflow-hidden bg-primary-950 text-white">
      <div
        aria-hidden="true"
        className="landing-grid-fade pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 h-[40rem] w-[40rem] -translate-y-1/2 rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-1/2 h-[24rem] w-[24rem] -translate-y-1/2 rounded-full border border-white/[0.05]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-terracotta-500/12 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-[84rem] gap-12 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:px-10 lg:py-32">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-300">
            <span aria-hidden="true" className="h-px w-8 bg-terracotta-400" />
            Your next move
          </p>
          <h2 className="mt-6 max-w-[17ch] font-display text-mega font-semibold text-white">
            Your next opportunity starts with better preparation.
          </h2>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-primary-200 sm:text-base">
            Find the right professional, practise with purpose, and prepare to
            make your next move.
          </p>
        </Reveal>

        <Reveal delay={120} className="w-full lg:w-auto lg:pb-2">
          <Link
            href="/experts"
            className="group flex w-full items-center justify-between gap-8 rounded-none bg-white px-6 py-5 text-primary-950 transition-colors hover:bg-terracotta-50 sm:min-w-[22rem] sm:px-7"
          >
            <span className="text-left">
              <span className="block font-display text-lg font-semibold tracking-tight sm:text-xl">
                Find your interviewer
              </span>
              <span className="mt-1 block text-xs text-muted">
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

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/expert/application"
              className="group inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-primary-200 transition-colors hover:text-white"
            >
              Or join as an expert
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
            <p className="inline-flex items-center gap-1.5 text-[11px] text-primary-400">
              <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
              Reviewed experts only
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
