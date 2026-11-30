import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Logo } from "@/components/shell/logo";
import { legalLinks } from "@/lib/legal";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { href: "/experts", label: "Explore experts" },
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#faq", label: "FAQs" },
    ],
  },
  {
    title: "Experts",
    links: [
      { href: "/expert/application", label: "Become an expert" },
      { href: "/experts", label: "Browse the directory" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/login", label: "Log in" },
      { href: "/register", label: "Create an account" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-primary-950 text-white">
      <div
        aria-hidden="true"
        className="landing-grid-fade pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary-500/10 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[84rem] px-5 pt-14 sm:px-8 sm:pt-16 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.55fr_1fr_1fr_1fr] lg:gap-14">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed text-primary-300">
              Mockoraa connects candidates with experienced professionals for
              realistic, one-to-one mock interviews and structured feedback.
            </p>

            <Link
              href="/experts"
              className="group mt-6 inline-flex min-h-11 items-center gap-2 border-b border-white/20 pb-1 text-[13px] font-semibold text-white transition-colors hover:border-terracotta-400 hover:text-terracotta-200"
            >
              Find your interviewer
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>

            <p className="mt-7 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary-400">
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-terracotta-500"
              />
              Practise with purpose
            </p>
          </div>

          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={`${group.title} links`}>
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-primary-400">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-0.5">
                {group.links.map((link) => (
                  <li key={`${group.title}-${link.href}`}>
                    <Link
                      href={link.href}
                      className="group -mx-2 inline-flex min-h-10 items-center gap-1 rounded px-2 text-[13.5px] text-primary-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950"
                    >
                      {link.label}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 py-6">
          <div className="flex flex-col gap-2 text-[11.5px] text-primary-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Mockoraa. All rights reserved.</p>
            <p className="sm:text-right">
              Practice the interview before it counts.
            </p>
          </div>

          <nav
            aria-label="Legal"
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.07] pt-4 text-[11.5px] text-primary-400"
          >
            <Link
              href="/legal"
              className="font-semibold text-primary-200 transition-colors hover:text-white"
            >
              Legal centre
            </Link>
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative select-none overflow-hidden pb-5"
      >
        <p className="mx-auto w-full max-w-[84rem] px-5 font-display text-[clamp(3.5rem,11vw,9rem)] font-semibold leading-[0.82] tracking-[-0.055em] text-white/[0.05] sm:px-8 lg:px-10">
          Mockoraa
        </p>
      </div>
    </footer>
  );
}
