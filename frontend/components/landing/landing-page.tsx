import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { PublicExpert } from "@/lib/types";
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
      <div className="mx-auto grid w-full max-w-[84rem] gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16 lg:px-10 lg:py-28">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
            <span aria-hidden="true" className="h-px w-8 bg-terracotta-500" />
            Questions
          </p>
          <h2 className="mt-5 max-w-[13ch] font-display text-mega font-semibold text-foreground">
            The details, without the fine print.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted sm:text-base">
            Everything you need to know before your first mock interview.
          </p>
          <Link
            href="/experts"
            className="group mt-7 inline-flex min-h-11 items-center gap-2 border-b border-foreground/20 pb-1 text-sm font-semibold text-foreground transition-colors hover:border-primary-600 hover:text-primary-700"
          >
            Meet the experts
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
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
