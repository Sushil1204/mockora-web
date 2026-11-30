import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Building2,
  Code2,
  Compass,
  Landmark,
  Megaphone,
  Users,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/cn";
import { Reveal } from "./reveal";

type CategoryTone = "dark" | "accent" | "plain" | "tint";

const categories: Array<{
  title: string;
  note: string;
  href: string;
  span: string;
  tone: CategoryTone;
  icon: LucideIcon;
  featured?: boolean;
}> = [
  {
    title: "Software & Technology",
    note: "Engineering, platform, cloud, and security interviews.",
    href: "/experts?q=Software",
    span: "sm:col-span-2 lg:col-span-7",
    tone: "dark",
    icon: Code2,
    featured: true,
  },
  {
    title: "Product & Project Management",
    note: "Product thinking, delivery, and cross-functional leadership.",
    href: "/experts?q=Product",
    span: "sm:col-span-2 lg:col-span-5",
    tone: "accent",
    icon: Compass,
  },
  {
    title: "Data & Analytics",
    note: "Data science, analytics, machine learning, and experimentation.",
    href: "/experts?q=Data",
    span: "lg:col-span-4",
    tone: "plain",
    icon: BarChart3,
  },
  {
    title: "Business & Operations",
    note: "Strategy, consulting, operations, and process.",
    href: "/experts?q=Operations",
    span: "lg:col-span-4",
    tone: "tint",
    icon: Building2,
  },
  {
    title: "Sales & Marketing",
    note: "Growth, brand, go-to-market, and customer conversations.",
    href: "/experts?q=Marketing",
    span: "lg:col-span-4",
    tone: "plain",
    icon: Megaphone,
  },
  {
    title: "Finance & Accounting",
    note: "Corporate finance, risk, accounting, and audit.",
    href: "/experts?q=Finance",
    span: "sm:col-span-2 lg:col-span-5",
    tone: "plain",
    icon: Landmark,
  },
  {
    title: "Human Resources",
    note: "People, talent, organisational design, and HR leadership.",
    href: "/experts?q=Human%20Resources",
    span: "sm:col-span-2 lg:col-span-7",
    tone: "tint",
    icon: Users,
  },
];

const toneClasses: Record<
  CategoryTone,
  {
    card: string;
    label: string;
    note: string;
    iconBox: string;
    watermark: string;
    footer: string;
  }
> = {
  dark: {
    card: "border-primary-800 bg-primary-900 text-white hover:border-primary-600 hover:bg-primary-800",
    label: "text-primary-300",
    note: "text-primary-200",
    iconBox:
      "border-white/15 bg-white/[0.06] text-primary-100 group-hover:border-terracotta-400/60 group-hover:bg-terracotta-500 group-hover:text-white",
    watermark: "text-white/[0.05]",
    footer: "text-primary-200 group-hover:text-white",
  },
  accent: {
    card: "border-terracotta-200 bg-terracotta-50 text-foreground hover:border-terracotta-400 hover:bg-terracotta-100/80",
    label: "text-terracotta-700",
    note: "text-muted",
    iconBox:
      "border-terracotta-300/70 bg-white/50 text-terracotta-700 group-hover:bg-terracotta-600 group-hover:text-white",
    watermark: "text-terracotta-500/[0.08]",
    footer: "text-terracotta-700 group-hover:text-terracotta-800",
  },
  plain: {
    card: "border-border bg-surface text-foreground hover:border-primary-300 hover:bg-primary-50/60",
    label: "text-muted",
    note: "text-muted",
    iconBox:
      "border-border bg-surface-muted text-primary-700 group-hover:border-primary-600 group-hover:bg-primary-600 group-hover:text-white",
    watermark: "text-primary-900/[0.045]",
    footer: "text-primary-700 group-hover:text-primary-800",
  },
  tint: {
    card: "border-primary-200 bg-primary-50 text-foreground hover:border-primary-300 hover:bg-primary-100/80",
    label: "text-primary-600",
    note: "text-muted",
    iconBox:
      "border-primary-200 bg-white/60 text-primary-700 group-hover:border-primary-700 group-hover:bg-primary-700 group-hover:text-white",
    watermark: "text-primary-900/[0.06]",
    footer: "text-primary-700 group-hover:text-primary-800",
  },
};

export function LandingCategories() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-terracotta-100/30 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[84rem] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta-600">
              <span aria-hidden="true" className="h-px w-8 bg-terracotta-500" />
              Interview categories
            </p>
            <h2 className="mt-5 max-w-[18ch] font-display text-mega font-semibold text-foreground">
              Prepare for the role you actually want.
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              Find professionals who understand the industry and role
              you&apos;re preparing for.
            </p>
          </div>
          <Link
            href="/experts"
            className="group inline-flex min-h-11 w-fit shrink-0 items-center gap-2 self-start border-b border-foreground/20 pb-1 text-sm font-semibold text-foreground transition-colors hover:border-primary-600 hover:text-primary-700 lg:self-auto"
          >
            See all experts
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-4">
          {categories.map((category, index) => {
            const tone = toneClasses[category.tone];
            const Icon = category.icon;

            return (
              <Reveal
                key={category.title}
                delay={(index % 3) * 70}
                className={category.span}
              >
                <Link
                  href={category.href}
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden border p-6 transition-[background-color,border-color,color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:hover:translate-y-0 sm:p-7",
                    tone.card,
                    category.featured
                      ? "min-h-[15.5rem] sm:min-h-[17.5rem]"
                      : "min-h-[11.5rem] sm:min-h-[12.5rem]",
                  )}
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1}
                    className={cn(
                      "pointer-events-none absolute -bottom-7 -right-5 h-36 w-36 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105",
                      tone.watermark,
                      category.featured && "h-44 w-44 sm:h-52 sm:w-52",
                    )}
                  />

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
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                        tone.iconBox,
                      )}
                    >
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="relative mt-auto pt-10">
                    <h3
                      className={cn(
                        "max-w-[17ch] font-display font-semibold tracking-tight",
                        category.featured
                          ? "text-[2rem] leading-[1.05] sm:text-[2.6rem]"
                          : "text-[1.35rem] leading-tight sm:text-2xl",
                      )}
                    >
                      {category.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2.5 max-w-[34ch] text-[13.5px] leading-relaxed sm:text-sm",
                        tone.note,
                      )}
                    >
                      {category.note}
                    </p>
                    <span
                      className={cn(
                        "mt-4 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors",
                        tone.footer,
                      )}
                    >
                      Explore interviews
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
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
