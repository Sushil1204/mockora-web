import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Logo } from "@/components/shell/logo";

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
    <footer className="border-t border-white/10 bg-primary-950 text-white">
      <div className="mx-auto w-full max-w-[84rem] px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-300">
              Mockoraa connects candidates with experienced professionals for
              realistic, one-to-one mock interviews and structured feedback.
            </p>
            <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-400">
              Practise with purpose.
            </p>
          </div>

          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={`${group.title} links`}>
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-400">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-0.5">
                {group.links.map((link) => (
                  <li key={`${group.title}-${link.href}`}>
                    <Link
                      href={link.href}
                      className="group inline-flex min-h-10 items-center gap-1 text-sm text-primary-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-950"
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

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-primary-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Mockoraa. All rights reserved.</p>
          <p>Practice the interview before it counts.</p>
        </div>
      </div>
    </footer>
  );
}
