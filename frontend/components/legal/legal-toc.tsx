"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";

type TocSection = { id: string; title: string };

function TocLinks({
  sections,
  activeId,
  onNavigate,
}: {
  sections: TocSection[];
  activeId: string;
  onNavigate?: () => void;
}) {
  return (
    <ol className="space-y-0.5">
      {sections.map((section, index) => {
        const isActive = section.id === activeId;

        return (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={onNavigate}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "group flex gap-2.5 rounded py-1.5 pl-3 pr-2 text-[12.5px] leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                isActive
                  ? "text-foreground"
                  : "text-muted hover:text-foreground",
              )}
            >
              <span
                className={cn(
                  "mt-px font-medium tabular-nums",
                  isActive ? "text-terracotta-600" : "text-muted/60",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={isActive ? "font-medium" : undefined}>
                {section.title}
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}

export function LegalToc({ sections }: { sections: TocSection[] }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [sections]);

  const closeMobileToc = () => {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  };

  return (
    <>
      <details
        ref={detailsRef}
        className="group rounded-card border border-border bg-surface lg:hidden"
      >
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-[13px] font-semibold text-foreground [&::-webkit-details-marker]:hidden">
          On this page
          <span
            aria-hidden="true"
            className="text-[11px] font-medium text-muted transition-transform group-open:rotate-180"
          >
            ▾
          </span>
        </summary>
        <div className="max-h-[22rem] overflow-y-auto border-t border-border p-3">
          <TocLinks
            sections={sections}
            activeId={activeId}
            onNavigate={closeMobileToc}
          />
        </div>
      </details>

      <nav aria-label="On this page" className="hidden lg:block">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
          On this page
        </p>
        <div className="mt-4 border-l border-border">
          <TocLinks sections={sections} activeId={activeId} />
        </div>
      </nav>
    </>
  );
}
