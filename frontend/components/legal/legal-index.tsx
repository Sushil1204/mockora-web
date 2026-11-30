import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  FileText,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Video,
} from "lucide-react";

import { legalConfig, legalDocs } from "@/lib/legal";

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Built for the DPDP Act",
    body: "Our privacy commitments follow India’s Digital Personal Data Protection Act, 2023 and the phased DPDP Rules, 2025 — including notices, rights, retention and breach reporting.",
  },
  {
    icon: Video,
    title: "No interview recordings",
    body: "Sessions are not recorded or transcribed today. If that ever changes, every participant will be told first and asked for consent.",
  },
  {
    icon: LockKeyhole,
    title: "A real person on complaints",
    body: "A named Grievance Officer, published timelines and an escalation route to the Data Protection Board and consumer forums.",
  },
];

export function LegalIndex() {
  return (
    <main id="main-content" tabIndex={-1}>
      <header className="relative overflow-hidden border-b border-border bg-surface">
        <div
          aria-hidden="true"
          className="landing-paper pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-primary-100/50 blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-[84rem] px-5 pb-12 pt-7 sm:px-8 sm:pb-14 sm:pt-9 lg:px-10 lg:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[12px] text-muted"
          >
            <Link
              href="/"
              className="rounded transition-colors hover:text-foreground"
            >
              Home
            </Link>
            <ChevronRight aria-hidden="true" className="h-3 w-3" />
            <span aria-current="page" className="text-foreground">
              Legal
            </span>
          </nav>

          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end lg:gap-16">
            <div>
              <p className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-terracotta-500"
                />
                Legal &amp; trust
              </p>
              <h1 className="mt-4 max-w-3xl text-display font-semibold tracking-[-0.035em] text-foreground">
                Clear rules for a serious practice.
              </h1>
              <p className="mt-5 max-w-xl text-lead text-muted">
                How Mockoraa handles your data, what we expect from candidates
                and experts, and what to do when something goes wrong — written
                in plain language, not fine print.
              </p>
            </div>

            <div className="rounded-panel border border-border bg-surface-muted/60 p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                Document set
              </p>
              <p className="mt-2 font-display text-[2rem] font-semibold leading-none tracking-tight text-foreground">
                {String(legalDocs.length).padStart(2, "0")}
                <span className="ml-2 align-middle text-[12px] font-medium tracking-normal text-muted">
                  documents
                </span>
              </p>
              <dl className="mt-4 space-y-2 border-t border-border pt-4 text-[12px]">
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Version</dt>
                  <dd className="font-medium text-foreground">
                    {legalConfig.version}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Last updated</dt>
                  <dd className="font-medium text-foreground">
                    {legalConfig.lastUpdated}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Governing law</dt>
                  <dd className="font-medium text-foreground">India</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[84rem] px-5 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Browse the documents
            </h2>
            <p className="mt-2 text-[13.5px] text-muted">
              Every document is versioned. Material changes are notified before
              they take effect.
            </p>
          </div>
          <p className="hidden text-[12px] text-muted sm:block">
            Questions? {legalConfig.supportEmail}
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {legalDocs.map((doc, index) => (
            <Link
              key={doc.slug}
              href={`/legal/${doc.slug}`}
              className="group relative flex min-h-[13.5rem] flex-col justify-between overflow-hidden rounded-panel border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-3 font-display text-[3.25rem] font-semibold leading-none tracking-tight text-foreground/[0.045] transition-colors duration-300 group-hover:text-primary-900/[0.07]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="relative">
                <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-terracotta-600/90">
                  <FileText aria-hidden="true" className="h-3 w-3" />
                  {doc.category}
                </p>
                <h3 className="mt-3 text-[1.15rem] font-semibold tracking-[-0.015em] text-foreground">
                  {doc.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  {doc.summary}
                </p>
              </div>

              <p className="relative mt-5 flex items-center gap-1.5 text-[12px] font-semibold text-primary-700">
                Read document
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                />
              </p>
            </Link>
          ))}
        </div>

        <section
          aria-labelledby="trust-heading"
          className="mt-14 rounded-panel border border-border bg-primary-950 p-6 text-white sm:p-8 lg:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.6fr] lg:gap-14">
            <div>
              <p className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-300">
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-terracotta-400"
                />
                Our approach
              </p>
              <h2
                id="trust-heading"
                className="mt-4 text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.1rem]"
              >
                Trust is part of the product.
              </h2>
              <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-primary-200">
                We are building for India’s data protection and consumer
                framework from the start — not retrofitting it after launch.
              </p>
              <Link
                href="/legal/grievance"
                className="group mt-6 inline-flex min-h-11 items-center gap-2 border-b border-white/25 pb-1 text-[13px] font-semibold text-white transition-colors hover:border-terracotta-400 hover:text-terracotta-200"
              >
                How to raise a complaint
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            <ul className="grid gap-3 sm:grid-cols-3">
              {trustPoints.map(({ icon: Icon, title, body }) => (
                <li
                  key={title}
                  className="rounded-card border border-white/10 bg-white/[0.04] p-4"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-4 w-4 text-terracotta-300"
                  />
                  <h3 className="mt-3 text-[13px] font-semibold text-white">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-primary-300">
                    {body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mt-10 flex flex-col gap-4 rounded-panel border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="text-[15px] font-semibold text-foreground">
              Need to reach a person?
            </h2>
            <p className="mt-1 text-[13px] text-muted">
              Support answers first; the Grievance Officer steps in for formal
              complaints.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={`mailto:${legalConfig.supportEmail}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-control bg-primary-600 px-4 text-[13px] font-semibold text-white transition-colors hover:bg-primary-700"
            >
              <Mail aria-hidden="true" className="h-4 w-4" />
              {legalConfig.supportEmail}
            </a>
            <Link
              href="/legal/grievance"
              className="inline-flex min-h-11 items-center gap-2 rounded-control border border-border bg-surface px-4 text-[13px] font-semibold text-foreground transition-colors hover:border-border-strong hover:bg-surface-muted"
            >
              Grievance Officer
            </Link>
          </div>
        </div>

        <p className="mt-8 max-w-3xl text-[11.5px] leading-relaxed text-muted">
          These documents are written for Mockoraa’s marketplace in India. They
          do not create rights for anyone other than our users, and they do not
          replace advice from a qualified lawyer on a specific situation.
        </p>
      </div>
    </main>
  );
}
