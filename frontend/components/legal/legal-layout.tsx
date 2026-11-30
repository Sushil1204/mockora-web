import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { cn } from "@/lib/cn";
import {
  legalConfig,
  legalDocs,
  type LegalDocMeta,
} from "@/lib/legal";

import { LegalToc } from "./legal-toc";
import type { LegalSectionData } from "./types";

const contactBySlug: Record<string, { email: string; label: string }> = {
  privacy: { email: legalConfig.privacyEmail, label: "privacy team" },
  cookies: { email: legalConfig.privacyEmail, label: "privacy team" },
  grievance: { email: legalConfig.grievanceEmail, label: "Grievance Officer" },
  refunds: { email: legalConfig.supportEmail, label: "bookings team" },
  "expert-terms": { email: legalConfig.supportEmail, label: "expert team" },
};

export function LegalLayout({
  doc,
  sections,
}: {
  doc: LegalDocMeta;
  sections: LegalSectionData[];
}) {
  const currentIndex = legalDocs.findIndex((entry) => entry.slug === doc.slug);
  const previous = currentIndex > 0 ? legalDocs[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < legalDocs.length - 1
      ? legalDocs[currentIndex + 1]
      : null;
  const related = legalDocs
    .filter((entry) => entry.slug !== doc.slug)
    .slice(0, 3);
  const contact = contactBySlug[doc.slug] ?? {
    email: legalConfig.supportEmail,
    label: "support team",
  };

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
            <Link
              href="/legal"
              className="rounded transition-colors hover:text-foreground"
            >
              Legal
            </Link>
            <ChevronRight aria-hidden="true" className="h-3 w-3" />
            <span aria-current="page" className="text-foreground">
              {doc.title}
            </span>
          </nav>

          <div className="mt-9 sm:mt-12">
            <p className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-terracotta-500"
              />
              {doc.category}
            </p>
            <h1 className="mt-4 max-w-4xl text-display font-semibold tracking-[-0.035em] text-foreground">
              {doc.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lead text-muted">{doc.summary}</p>

            <dl className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-muted">
              <div className="flex items-center gap-1.5">
                <dt className="sr-only">Last updated</dt>
                <dd>Last updated {legalConfig.lastUpdated}</dd>
              </div>
              <div className="flex items-center gap-1.5">
                <dt className="sr-only">Version</dt>
                <dd>Version {legalConfig.version}</dd>
              </div>
              <div className="flex items-center gap-1.5">
                <dt className="sr-only">Applies to</dt>
                <dd className="flex items-center gap-1.5">
                  <ShieldCheck
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-primary-500"
                  />
                  Applies to users in India and worldwide
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[84rem] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <LegalToc
              sections={sections.map(({ id, title }) => ({ id, title }))}
            />
            <div className="mt-6 hidden space-y-2 border-t border-border pt-5 text-[12px] lg:block">
              <Link
                href="/legal"
                className="block text-muted transition-colors hover:text-foreground"
              >
                All legal documents
              </Link>
              <a
                href="#contact"
                className="block text-muted transition-colors hover:text-foreground"
              >
                Contact us
              </a>
            </div>
          </aside>

          <article className="min-w-0 max-w-[46rem]">
            <div className="space-y-9">
              {sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="scroll-mt-28 border-t border-border pt-9 first:border-t-0 first:pt-0"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta-600/90">
                    Section {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2
                    id={`${section.id}-heading`}
                    className="mt-2 text-[1.3rem] font-semibold tracking-[-0.02em] text-foreground sm:text-[1.4rem]"
                  >
                    {section.title}
                  </h2>
                  <div className="mt-4 space-y-4">{section.content}</div>
                </section>
              ))}
            </div>

            <section
              id="contact"
              aria-labelledby="contact-heading"
              className="mt-12 scroll-mt-28 rounded-panel border border-primary-200/70 bg-primary-50/60 p-5 sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <h2
                    id="contact-heading"
                    className="text-[1.15rem] font-semibold tracking-tight text-foreground"
                  >
                    Questions about this document?
                  </h2>
                  <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-muted">
                    Write to our {contact.label} and we will respond within the
                    timelines set out in our{" "}
                    <Link
                      href="/legal/grievance"
                      className="font-medium text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
                    >
                      grievance policy
                    </Link>
                    .
                  </p>
                </div>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-control border border-primary-200 bg-surface px-4 text-[13px] font-semibold text-primary-700 shadow-xs transition-colors hover:border-primary-300 hover:bg-white"
                >
                  <Mail aria-hidden="true" className="h-4 w-4" />
                  {contact.email}
                </a>
              </div>

              <p className="mt-5 border-t border-primary-200/70 pt-4 text-[12px] leading-relaxed text-muted">
                {legalConfig.entityName} · {legalConfig.registeredAddress}
                <br />
                For formal notices, use the address above and copy{" "}
                {legalConfig.legalEmail}.
              </p>
            </section>

            <nav
              aria-label="Related legal documents"
              className="mt-10 grid gap-3 border-t border-border pt-8 sm:grid-cols-2"
            >
              {previous ? (
                <Link
                  href={`/legal/${previous.slug}`}
                  className="group rounded-card border border-border bg-surface p-4 transition-colors hover:border-border-strong hover:bg-surface-muted/60"
                >
                  <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    <ArrowLeft aria-hidden="true" className="h-3 w-3" />
                    Previous
                  </span>
                  <span className="mt-1.5 block text-[13.5px] font-semibold text-foreground">
                    {previous.title}
                  </span>
                </Link>
              ) : (
                <span aria-hidden="true" className="hidden sm:block" />
              )}
              {next ? (
                <Link
                  href={`/legal/${next.slug}`}
                  className="group rounded-card border border-border bg-surface p-4 text-right transition-colors hover:border-border-strong hover:bg-surface-muted/60"
                >
                  <span className="flex items-center justify-end gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Next
                    <ArrowRight aria-hidden="true" className="h-3 w-3" />
                  </span>
                  <span className="mt-1.5 block text-[13.5px] font-semibold text-foreground">
                    {next.title}
                  </span>
                </Link>
              ) : null}
            </nav>

            <div className="mt-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                Related documents
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {related.map((entry) => (
                  <li key={entry.slug}>
                    <Link
                      href={`/legal/${entry.slug}`}
                      className={cn(
                        "inline-flex min-h-9 items-center rounded-full border border-border bg-surface px-3.5 text-[12px] font-medium text-muted transition-colors hover:border-border-strong hover:text-foreground",
                      )}
                    >
                      {entry.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
