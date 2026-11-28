import Link from "next/link";
import type { ReactNode } from "react";

import { Button, Card, TabLink, buttonClasses } from "@/components/ui";
import { cn } from "@/lib/cn";

export type AdminTab = {
  label: string;
  href: string;
  active: boolean;
  count?: number;
};

/**
 * Status/group tabs for admin lists. The links keep the existing query
 * contract (`?status=`, `?q=`, `?page=`) because callers build the hrefs.
 */
export function AdminTabs({
  label,
  tabs,
  className,
}: {
  label: string;
  tabs: AdminTab[];
  className?: string;
}) {
  return (
    <nav
      aria-label={label}
      className={cn(
        "flex flex-wrap gap-1 border-b border-border pb-2",
        className,
      )}
    >
      {tabs.map((tab) => (
        <TabLink
          key={tab.href}
          href={tab.href}
          active={tab.active}
          count={tab.count}
        >
          {tab.label}
        </TabLink>
      ))}
    </nav>
  );
}

/**
 * Native GET filter form wrapped in a Card. Hidden inputs keep the active
 * status/tab and every child field keeps its own query parameter name.
 */
export function AdminFilterForm({
  children,
  hidden,
  submitLabel = "Search",
  className,
}: {
  children: ReactNode;
  hidden?: Record<string, string | undefined>;
  submitLabel?: string;
  className?: string;
}) {
  return (
    <Card className="p-4">
      <form
        method="get"
        className={cn(
          "flex flex-col gap-3 sm:flex-row sm:items-end",
          className,
        )}
      >
        {Object.entries(hidden ?? {}).map(([name, value]) =>
          value ? (
            <input key={name} type="hidden" name={name} value={value} />
          ) : null,
        )}
        {children}
        <Button type="submit" variant="secondary" className="shrink-0">
          {submitLabel}
        </Button>
      </form>
    </Card>
  );
}

/**
 * Previous/next pagination with 44px secondary controls. `buildHref` keeps the
 * caller's existing query parameters.
 */
export function AdminPagination({
  page,
  totalPages,
  total,
  label,
  buildHref,
}: {
  page: number;
  totalPages: number;
  total?: number;
  label: string;
  buildHref: (page: number) => string;
}) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      aria-label={`${label} pagination`}
      className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted"
    >
      <span>
        Page {page} of {totalPages}
        {typeof total === "number" ? ` · ${total} ${label}` : ""}
      </span>
      <div className="flex gap-2">
        {page > 1 ? (
          <Link
            href={buildHref(page - 1)}
            className={buttonClasses({ variant: "secondary" })}
          >
            Previous
          </Link>
        ) : null}
        {page < totalPages ? (
          <Link
            href={buildHref(page + 1)}
            className={buttonClasses({ variant: "secondary" })}
          >
            Next
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
