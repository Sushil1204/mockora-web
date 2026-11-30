import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import type { PublicExpert } from "@/lib/types";
import { buttonClasses } from "@/components/ui/button";
import { LandingCategories } from "./landing-categories";
import { LandingComparison } from "./landing-comparison";
import { LandingExpertCta } from "./landing-expert-cta";
import { LandingExperts } from "./landing-experts";
import { LandingFaq } from "./landing-faq";
import { LandingFinalCta } from "./landing-final-cta";
import { LandingHero } from "./landing-hero";
import { LandingSteps } from "./landing-steps";
import { Reveal } from "./reveal";

function LandingFaqSection() {
  return (
    <section id="faq" className="border-b border-border bg-background">
      <div className="mx-auto grid w-full max-w-[84rem] gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 lg:px-10 lg:py-28">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
            <span aria-hidden="true" className="h-px w-8 bg-terracotta-500" />
            Questions
          </p>
          <h2 className="mt-5 max-w-[11ch] font-display text-mega font-semibold text-foreground">
            The details, without the fine print.
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted sm:text-base">
            Everything you need to know before your first mock interview.
          </p>

          <div className="mt-7 flex flex-col items-start gap-3">
            <Link
              href="/experts"
              className={buttonClasses({
                className: "group h-12 rounded-none px-5",
              })}
            >
              Meet the experts
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/#how-it-works"
              className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-foreground/80 underline-offset-4 transition-colors hover:text-primary-700 hover:underline"
            >
              Read how it works
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="mt-9 hidden items-center gap-4 border-t border-border pt-5 lg:flex">
            <span className="font-display text-3xl font-semibold tabular-nums text-primary-700">
              07
            </span>
            <p className="max-w-[13rem] text-xs leading-relaxed text-muted">
              questions answered here, from browsing to feedback.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <LandingFaq />
        </Reveal>
      </div>
    </section>
  );
}

export function LandingPage({ experts }: { experts: PublicExpert[] }) {
  return (
    <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col">
      <LandingHero />
      <LandingSteps />
      <LandingCategories />
      <LandingExperts experts={experts} />
      <LandingComparison />
      <LandingExpertCta />
      <LandingFaqSection />
      <LandingFinalCta />
    </main>
  );
}
