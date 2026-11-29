import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/cn";
import { Reveal } from "./reveal";

type CategoryTone = "dark" | "accent" | "plain" | "tint";

const categories: Array<{
  title: string;
  note: string;
  href: string;
  span: string;
  tone: CategoryTone;
  featured?: boolean;
}> = [
  {
    title: "Software & Technology",
    note: "Engineering, platform, cloud, and security interviews.",
    href: "/experts?q=Software",
    span: "sm:col-span-2 lg:col-span-7",
    tone: "dark",
    featured: true,
  },
  {
    title: "Product & Project Management",
    note: "Product thinking, delivery, and cross-functional leadership.",
    href: "/experts?q=Product",
    span: "sm:col-span-2 lg:col-span-5",
    tone: "accent",
  },
  {
    title: "Data & Analytics",
    note: "Data science, analytics, machine learning, and experimentation.",
    href: "/experts?q=Data",
    span: "lg:col-span-4",
    tone: "plain",
  },
  {
    title: "Business & Operations",
    note: "Strategy, consulting, operations, and process.",
    href: "/experts?q=Operations",
    span: "lg:col-span-4",
    tone: "tint",
  },
  {
    title: "Sales & Marketing",
    note: "Growth, brand, go-to-market, and customer conversations.",
    href: "/experts?q=Marketing",
    span: "lg:col-span-4",
    tone: "plain",
  },
  {
    title: "Finance & Accounting",
    note: "Corporate finance, risk, accounting, and audit.",
    href: "/experts?q=Finance",
    span: "sm:col-span-2 lg:col-span-5",
    tone: "plain",
  },
  {
    title: "Human Resources",
    note: "People, talent, organisational design, and HR leadership.",
    href: "/experts?q=Human%20Resources",
    span: "sm:col-span-2 lg:col-span-7",
    tone: "tint",
  },
];

const toneClasses: Record<
  CategoryTone,
  { card: string; label: string; note: string; arrow: string; rule: string }
> = {
  dark: {
    card: "border-primary-800 bg-primary-900 text-white hover:border-primary-700 hover:bg-primary-800",
    label: "text-primary-300",
    note: "text-primary-200",
    arrow:
      "border-white/15 text-primary-100 group-hover:border-terracotta-400/60 group-hover:bg-terracotta-500 group-hover:text-white",
    rule: "border-white/10",
  },
  accent: {
    card: "border-terracotta-200 bg-terracotta-50 text-foreground hover:border-terracotta-300 hover:bg-terracotta-100/80",
    label: "text-terracotta-700",
    note: "text-muted",
    arrow:
      "border-terracotta-300/70 text-terracotta-700 group-hover:bg-terracotta-600 group-hover:text-white",
    rule: "border-terracotta-200",
  },
  plain: {
    card: "border-border bg-surface text-foreground hover:border-primary-300 hover:bg-primary-50/50",
    label: "text-muted",
    note: "text-muted",
    arrow:
      "border-border-strong text-muted group-hover:border-primary-600 group-hover:bg-primary-600 group-hover:text-white",
    rule: "border-border",
  },
  tint: {
    card: "border-primary-200 bg-primary-50 text-foreground hover:border-primary-300 hover:bg-primary-100/70",
    label: "text-primary-600",
    note: "text-muted",
    arrow:
      "border-primary-200 text-primary-700 group-hover:border-primary-700 group-hover:bg-primary-700 group-hover:text-white",
    rule: "border-primary-200",
  },
};

export function LandingCategories() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
              <span aria-hidden="true" className="h-px w-8 bg-terracotta-500" />
              Interview categories
            </p>
            <h2 className="mt-5 max-w-[19ch] font-display text-mega font-semibold text-foreground">
              Prepare for the role you actually want.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Find professionals who understand the industry and role
              you&apos;re preparing for.
            </p>
          </div>
          <Link
            href="/experts"
            className="group inline-flex min-h-11 shrink-0 items-center gap-2 self-start border-b border-foreground/20 pb-1 text-sm font-semibold text-foreground transition-colors hover:border-primary-600 hover:text-primary-700 lg:self-auto"
          >
            See all experts
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          {categories.map((category, index) => {
            const tone = toneClasses[category.tone];

            return (
              <Reveal
                key={category.title}
                delay={(index % 3) * 70}
                className={category.span}
              >
                <Link
                  href={category.href}
                  className={cn(
                    "group relative flex h-full min-h-[11.5rem] flex-col overflow-hidden border p-6 transition-[background-color,border-color,color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-7",
                    tone.card,
                    category.featured && "min-h-[15rem] sm:min-h-[17rem]",
                  )}
                >
                  {category.featured ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-10 right-4 font-display text-[9rem] font-semibold leading-none text-white/[0.045] sm:text-[12rem]"
                    >
                      01
                    </span>
                  ) : null}

                  <div className="relative flex items-start justify-between gap-4">
                    <span
                      className={cn(
                        "text-[10px] font-semibold uppercase tracking-[0.18em]",
                        tone.label,
                      )}
                    >
                      {String(index + 1).padStart(2, "0")} / Category
                    </span>
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                        tone.arrow,
                      )}
                    >
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>

                  <div className="relative mt-auto pt-10">
                    <h3
                      className={cn(
                        "max-w-[16ch] font-display font-semibold tracking-tight",
                        category.featured
                          ? "text-3xl sm:text-4xl"
                          : "text-xl sm:text-[1.35rem]",
                      )}
                    >
                      {category.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 max-w-sm text-sm leading-relaxed",
                        tone.note,
                      )}
                    >
                      {category.note}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
