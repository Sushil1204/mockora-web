import Link from "next/link";
import { Info, ShieldAlert } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

const copyClass = "text-[14.5px] leading-[1.75] text-muted sm:text-[15px]";

export function P({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={cn(copyClass, className)}>{children}</p>;
}

export function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="text-[15.5px] leading-[1.7] font-medium text-foreground sm:text-base">
      {children}
    </p>
  );
}

export function UL({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <ul className={cn("space-y-2.5", copyClass, className)}>{children}</ul>
  );
}

export function LI({ children }: { children: ReactNode }) {
  return (
    <li className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-terracotta-500">
      {children}
    </li>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="pt-1 text-[15px] font-semibold tracking-tight text-foreground">
      {children}
    </h3>
  );
}

export function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-foreground">{children}</strong>;
}

export function DocLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-medium text-primary-700 underline decoration-primary-300 decoration-1 underline-offset-[3px] transition-colors hover:text-primary-600 hover:decoration-primary-600"
    >
      {children}
    </Link>
  );
}

export function ExternalDocLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="font-medium text-primary-700 underline decoration-primary-300 decoration-1 underline-offset-[3px] transition-colors hover:text-primary-600 hover:decoration-primary-600"
    >
      {children}
    </a>
  );
}

export function Callout({
  title,
  tone = "note",
  children,
}: {
  title?: string;
  tone?: "note" | "important";
  children: ReactNode;
}) {
  const isImportant = tone === "important";
  const Icon = isImportant ? ShieldAlert : Info;

  return (
    <div
      className={cn(
        "rounded-card border p-4 sm:p-5",
        isImportant
          ? "border-terracotta-300/60 bg-terracotta-50/70"
          : "border-border bg-surface-muted/60",
      )}
    >
      <div className="flex gap-3">
        <Icon
          aria-hidden="true"
          className={cn(
            "mt-0.5 h-4 w-4 shrink-0",
            isImportant ? "text-terracotta-600" : "text-primary-500",
          )}
        />
        <div className="min-w-0 space-y-2">
          {title ? (
            <p className="text-[13.5px] font-semibold text-foreground">
              {title}
            </p>
          ) : null}
          <div className="text-[13.5px] leading-relaxed text-muted *:last:mb-0 [&>p]:leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Table({
  caption,
  head,
  rows,
}: {
  caption?: string;
  head: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-hidden rounded-card border border-border">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse text-left">
          {caption ? (
            <caption className="sr-only">{caption}</caption>
          ) : null}
          <thead className="bg-surface-muted">
            <tr>
              {head.map((cell) => (
                <th
                  key={cell}
                  scope="col"
                  className="border-b border-border px-4 py-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-b border-border last:border-b-0"
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={cn(
                      "px-4 py-3 align-top text-[13px] leading-relaxed text-muted",
                      cellIndex === 0 && "font-medium text-foreground",
                    )}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
