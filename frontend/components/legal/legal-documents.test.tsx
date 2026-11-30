import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { communityGuidelinesSections } from "@/components/legal/documents/community-guidelines";
import { cookieSections } from "@/components/legal/documents/cookie-policy";
import { expertTermsSections } from "@/components/legal/documents/expert-terms";
import { grievanceSections } from "@/components/legal/documents/grievance";
import { privacySections } from "@/components/legal/documents/privacy-policy";
import { refundSections } from "@/components/legal/documents/refund-policy";
import { termsSections } from "@/components/legal/documents/terms";
import { LegalLayout } from "@/components/legal/legal-layout";
import type { LegalSectionData } from "@/components/legal/types";
import { getLegalDoc, legalDocs } from "@/lib/legal";

const sectionsBySlug: Record<string, LegalSectionData[]> = {
  privacy: privacySections,
  terms: termsSections,
  "community-guidelines": communityGuidelinesSections,
  "expert-terms": expertTermsSections,
  refunds: refundSections,
  cookies: cookieSections,
  grievance: grievanceSections,
};

describe("Legal documents", () => {
  it("registers every document with content", () => {
    expect(legalDocs).toHaveLength(Object.keys(sectionsBySlug).length);

    legalDocs.forEach((doc) => {
      expect(doc.title.length).toBeGreaterThan(0);
      expect(doc.summary.length).toBeGreaterThan(0);
      expect(sectionsBySlug[doc.slug]?.length).toBeGreaterThan(0);
    });
  });

  it.each(legalDocs.map((doc) => [doc.slug, doc.title]))(
    "renders %s with one heading, a table of contents and matching anchors",
    (slug, title) => {
      const doc = getLegalDoc(slug);
      const sections = sectionsBySlug[slug];
      const { container } = render(
        <LegalLayout doc={doc} sections={sections} />,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: title }),
      ).toBeInTheDocument();
      expect(
        screen.getAllByText(/last updated/i).length,
      ).toBeGreaterThan(0);

      const toc = screen.getByRole("navigation", { name: "On this page" });
      const tocLinks = within(toc).getAllByRole("link");

      expect(tocLinks).toHaveLength(sections.length);

      tocLinks.forEach((link) => {
        const href = link.getAttribute("href");
        expect(href).toBeTruthy();
        const targetId = href!.replace("#", "");
        expect(container.querySelector(`[id="${targetId}"]`)).not.toBeNull();
      });

      const ids = sections.map((section) => section.id);
      expect(new Set(ids).size).toBe(ids.length);
    },
  );

  it("provides DPDP-specific disclosures in the privacy policy", () => {
    const doc = getLegalDoc("privacy");
    render(<LegalLayout doc={doc} sections={privacySections} />);

    expect(
      screen.getByText(/Digital Personal Data Protection Act, 2023/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/13 May 2027/)).toBeInTheDocument();
    expect(screen.getByText(/does not record, transcribe/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /your rights under the DPDP Act/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /interview recordings, transcripts and feedback reports/i,
      }),
    ).toBeInTheDocument();
  });

  it("publishes grievance officer details and escalation routes", () => {
    const doc = getLegalDoc("grievance");
    render(<LegalLayout doc={doc} sections={grievanceSections} />);

    expect(
      screen.getByRole("heading", { name: /grievance officer/i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/grievance@mockoraa.com/i).length).toBeGreaterThan(
      0,
    );
    expect(
      screen.getByText(/Data Protection Board of India/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/National Consumer Helpline/i)).toBeInTheDocument();
  });

  it("explains cancellation windows and refund processing", () => {
    const doc = getLegalDoc("refunds");
    render(<LegalLayout doc={doc} sections={refundSections} />);

    expect(screen.getAllByText(/24 hours/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/5–7 business days/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /how refunds are processed/i }),
    ).toBeInTheDocument();
  });

  it("does not present unverified claims about recordings or compliance", () => {
    const doc = getLegalDoc("privacy");
    render(<LegalLayout doc={doc} sections={privacySections} />);

    expect(
      screen.queryByText(/we record every (interview|session)/i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/fully compliant with the DPDP Act/i),
    ).not.toBeInTheDocument();
  });
});
