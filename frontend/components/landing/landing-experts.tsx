import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  MessagesSquare,
  UserRoundCheck,
} from "lucide-react";

import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import type { PublicExpert } from "@/lib/types";
import { Reveal } from "./reveal";

function roleLabel(expert: PublicExpert): string {
  return [expert.currentDesignation, expert.currentCompany]
    .filter(Boolean)
    .join(" at ");
}

function experienceLabel(expert: PublicExpert): string | null {
  if (expert.yearsExperience === null) return null;
  return `${expert.yearsExperience} ${
    expert.yearsExperience === 1 ? "year" : "years"
  } of experience`;
}

function specialisationLabel(expert: PublicExpert): string {
  const specialisation = expert.specializations[0]?.name;
  if (specialisation) return specialisation;
  return expert.industries[0]?.name ?? "Not listed";
}

const languageNames = new Intl.DisplayNames(["en"], { type: "language" });

function languageLabel(code: string): string {
  try {
    return languageNames.of(code) ?? code;
  } catch {
    return code;
  }
}

function ExpertLinks({
  expert,
  dark = false,
}: {
  expert: PublicExpert;
  dark?: boolean;
}) {
  return (
    <Link
      href={`/experts/${expert.id}`}
      className={
        dark
          ? "group/link inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 hover:underline"
          : "group/link inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary-700 underline-offset-4 hover:underline"
      }
    >
      View profile
      <span
        aria-hidden="true"
        className={
          dark
            ? "flex h-6 w-6 items-center justify-center rounded-full border border-white/25 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            : "flex h-6 w-6 items-center justify-center rounded-full border border-primary-700/20 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
        }
      >
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </Link>
  );
}

function LeadExpertCard({ expert }: { expert: PublicExpert }) {
  const role = roleLabel(expert);
  const experience = experienceLabel(expert);

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-panel border border-primary-800 bg-primary-900 text-white shadow-[0_30px_70px_-40px_rgba(8,23,17,0.65)]">
      <div
        aria-hidden="true"
        className="landing-noise pointer-events-none absolute inset-0 opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-10 h-44 w-44 rounded-full border border-white/[0.05]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-terracotta-500/12 blur-3xl"
      />

      <div className="relative p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-300">
            Featured expert
          </p>
          <Badge
            variant="success"
            className="gap-1 border-white/15 bg-white/[0.07] px-2 py-1 text-primary-100"
          >
            <BadgeCheck aria-hidden="true" className="h-3.5 w-3.5" />
            Verified
          </Badge>
        </div>

        <div className="mt-7 flex items-center gap-4 sm:gap-5">
          <span className="relative shrink-0">
            <span
              aria-hidden="true"
              className="absolute -inset-1.5 rounded-full border border-terracotta-400/40"
            />
            <Avatar
              name={expert.user.name}
              src={expert.user.avatarUrl}
              size="xl"
              className="relative h-[4.5rem] w-[4.5rem] border-white/20 ring-1 ring-white/10 sm:h-24 sm:w-24"
            />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-[1.65rem] font-semibold leading-tight tracking-tight text-white sm:text-[2rem]">
              <Link
                href={`/experts/${expert.id}`}
                className="underline-offset-4 hover:underline"
              >
                {expert.user.name}
              </Link>
            </h3>
            {role ? (
              <p className="mt-1.5 text-[13px] font-medium leading-snug text-primary-100 sm:text-sm">
                {role}
              </p>
            ) : null}
          </div>
        </div>

        {expert.professionalHeadline ? (
          <p className="mt-6 max-w-[38ch] text-[15px] leading-relaxed text-white/85 sm:text-base">
            {expert.professionalHeadline}
          </p>
        ) : null}

        {expert.candidateLevels.length > 0 ? (
          <div className="mt-5">
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-primary-300">
              Prepares candidates at
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {expert.candidateLevels.slice(0, 4).map((level) => (
                <li key={level.id}>
                  <span className="inline-flex rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[10px] font-medium text-primary-100">
                    {level.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <dl className="relative mx-6 grid grid-cols-2 gap-x-5 gap-y-4 border-y border-white/15 py-5 text-sm sm:mx-8">
        <div>
          <dt className="text-[9px] font-semibold uppercase tracking-[0.18em] text-primary-300">
            Experience
          </dt>
          <dd className="mt-1 text-primary-50">{experience ?? "Not listed"}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-[9px] font-semibold uppercase tracking-[0.18em] text-primary-300">
            Specialisation
          </dt>
          <dd className="mt-1 truncate text-primary-50">
            {specialisationLabel(expert)}
          </dd>
        </div>
        <div className="col-span-2 min-w-0">
          <dt className="text-[9px] font-semibold uppercase tracking-[0.18em] text-primary-300">
            Interview expertise
          </dt>
          <dd className="mt-1 text-primary-50">
            {expert.interviewTypes.map((type) => type.name).join(", ") ||
              "Not listed"}
          </dd>
        </div>
        {expert.industries.length > 0 ? (
          <div className="col-span-2 min-w-0">
            <dt className="text-[9px] font-semibold uppercase tracking-[0.18em] text-primary-300">
              Industries
            </dt>
            <dd className="mt-1 text-primary-50">
              {expert.industries.map((industry) => industry.name).join(", ")}
            </dd>
          </div>
        ) : null}
      </dl>

      <div className="relative mt-auto flex flex-wrap items-center justify-between gap-2 px-6 py-4 sm:px-8">
        <ExpertLinks expert={expert} dark />
        <span className="text-[11px] uppercase tracking-[0.12em] text-primary-300">
          {expert.languages.map(languageLabel).join(" · ")}
        </span>
      </div>
    </article>
  );
}

function CompactExpertCard({ expert }: { expert: PublicExpert }) {
  const role = roleLabel(expert);
  const experience = experienceLabel(expert);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-panel border border-border bg-surface p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-lift motion-reduce:hover:translate-y-0 sm:p-6">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-primary-600 via-primary-400 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="flex items-center gap-4">
        <span className="relative shrink-0">
          <span
            aria-hidden="true"
            className="absolute -inset-1 rounded-full border border-primary-200/70"
          />
          <Avatar
            name={expert.user.name}
            src={expert.user.avatarUrl}
            size="lg"
            className="relative h-14 w-14"
          />
        </span>
        <div className="min-w-0">
          <h3 className="truncate font-display text-xl font-semibold tracking-tight text-foreground">
            <Link
              href={`/experts/${expert.id}`}
              className="underline-offset-4 hover:text-primary-700 hover:underline"
            >
              {expert.user.name}
            </Link>
          </h3>
          {role ? (
            <p className="mt-0.5 line-clamp-2 text-[12.5px] leading-relaxed text-muted">
              {role}
            </p>
          ) : null}
        </div>
      </div>

      {expert.professionalHeadline ? (
        <p className="mt-4 line-clamp-2 border-l-2 border-border pl-3 text-[13.5px] leading-relaxed text-foreground/90">
          {expert.professionalHeadline}
        </p>
      ) : null}

      <div className="mt-4 grid gap-1.5 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <BriefcaseBusiness
            aria-hidden="true"
            className="h-3.5 w-3.5 text-primary-600"
          />
          {experience ?? "Experience not listed"}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MessagesSquare
            aria-hidden="true"
            className="h-3.5 w-3.5 text-primary-600"
          />
          {specialisationLabel(expert)}
        </span>
      </div>

      {expert.interviewTypes.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {expert.interviewTypes.slice(0, 3).map((type) => (
            <li key={type.id}>
              <Badge
                variant="brand"
                className="border-primary-100 bg-primary-50/80 px-2 py-0.5 text-[10px] font-medium text-primary-700"
              >
                {type.name}
              </Badge>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto pt-4">
        <div className="border-t border-border pt-3">
          <ExpertLinks expert={expert} />
        </div>
      </div>
    </article>
  );
}

function ExpertsEmptyState() {
  return (
    <div className="mt-12 grid gap-8 rounded-panel border border-dashed border-border-strong bg-surface px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-[1fr_auto] lg:items-center">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <span
          aria-hidden="true"
          className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-primary-200 bg-primary-50 text-primary-700"
        >
          <span className="absolute inset-2 rounded-full border border-primary-200/70" />
          <UserRoundCheck className="relative h-8 w-8" strokeWidth={1.4} />
        </span>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
            Expert profiles
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">
            Profiles appear after they are reviewed.
          </h3>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
            Every professional on Mockoraa is reviewed before their profile is
            listed. Browse the directory as profiles go live, or apply to join
            the expert panel.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
        <Link
          href="/experts"
          className={buttonClasses({ className: "h-12 rounded-none" })}
        >
          Browse the marketplace
        </Link>
        <Link
          href="/expert/application"
          className={buttonClasses({
            variant: "secondary",
            className: "h-12 rounded-none",
          })}
        >
          Become an expert
        </Link>
      </div>
    </div>
  );
}

export function LandingExperts({ experts }: { experts: PublicExpert[] }) {
  const [lead, ...rest] = experts.slice(0, 3);

  return (
    <section className="relative overflow-hidden border-b border-border bg-surface-muted">
      <div
        aria-hidden="true"
        className="landing-paper pointer-events-none absolute inset-0"
      />
      <div className="relative mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
              <span aria-hidden="true" className="h-px w-8 bg-terracotta-500" />
              Featured experts
            </p>
            <h2 className="mt-5 max-w-[24ch] font-display text-mega font-semibold text-foreground">
              Learn from people who&apos;ve been on the other side of the table.
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              Get a chance to practise with professionals who understand what it
              takes to succeed in your industry.
            </p>
          </div>
          <Link
            href="/experts"
            className="group inline-flex min-h-11 w-fit shrink-0 items-center gap-2 self-start border-b border-foreground/20 pb-1 text-sm font-semibold text-foreground transition-colors hover:border-primary-600 hover:text-primary-700 lg:self-auto"
          >
            Explore all experts
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>

        {!lead ? (
          <Reveal delay={80}>
            <ExpertsEmptyState />
          </Reveal>
        ) : (
          <div
            className={
              rest.length > 0
                ? "mt-12 grid gap-4 lg:grid-cols-[1.12fr_0.88fr]"
                : "mt-12"
            }
          >
            <Reveal>
              <LeadExpertCard expert={lead} />
            </Reveal>
            {rest.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {rest.map((expert, index) => (
                  <Reveal key={expert.id} delay={100 + index * 80}>
                    <CompactExpertCard expert={expert} />
                  </Reveal>
                ))}
              </div>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
