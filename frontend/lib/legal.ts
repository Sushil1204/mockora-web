import type { Metadata } from "next";

/**
 * Central place for every legal detail that must be confirmed by the operator
 * before launch. Keeping it here means the documents never drift apart.
 *
 * TODO(legal): replace the placeholders below with the registered entity name,
 * registered office address, Grievance Officer name and monitored mailboxes
 * once they are confirmed with the company secretary / legal adviser.
 */
export const legalConfig = {
  brand: "Mockoraa",
  entityName: "[Registered entity name]",
  registeredAddress: "[Registered office address]",
  supportEmail: "support@mockoraa.com",
  privacyEmail: "privacy@mockoraa.com",
  grievanceEmail: "grievance@mockoraa.com",
  legalEmail: "legal@mockoraa.com",
  grievanceOfficer: "[Grievance Officer name]",
  grievanceHours: "Monday to Friday, 10:00–18:00 IST (excluding public holidays)",
  jurisdiction: "[City], India",
  lastUpdated: "29 November 2026",
  version: "1.0",
  /**
   * Core duties under the DPDP Rules, 2025 commence on 13 May 2027, one year
   * after the Consent Manager provisions. The documents describe the commitments
   * Mockoraa operates today and the obligations that apply from that date.
   */
  dpdpCoreDutiesDate: "13 May 2027",
  ecommerceRulesDate: "1 January 2027",
} as const;

export type LegalDocMeta = {
  slug: string;
  title: string;
  navLabel: string;
  category: string;
  description: string;
  summary: string;
};

export const legalDocs: LegalDocMeta[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    navLabel: "Privacy Policy",
    category: "Data & privacy",
    description:
      "How Mockoraa collects, uses, shares and retains personal data for candidates and experts, and the rights you have under India's Digital Personal Data Protection Act, 2023.",
    summary:
      "What we collect, why we collect it, who we share it with, how long we keep it, and the choices and rights you have over your personal data.",
  },
  {
    slug: "terms",
    title: "Terms & Conditions",
    navLabel: "Terms & Conditions",
    category: "Using Mockoraa",
    description:
      "The rules for using the Mockoraa marketplace, including bookings, payments, interviews, content and dispute resolution.",
    summary:
      "The agreement between you and Mockoraa when you create an account, book a mock interview or offer your expertise on the platform.",
  },
  {
    slug: "community-guidelines",
    title: "Community Guidelines",
    navLabel: "Community Guidelines",
    category: "Trust & safety",
    description:
      "How candidates and experts are expected to behave on Mockoraa, what is not allowed, and how we handle reports.",
    summary:
      "Mock interviews only work when both people feel safe and respected. These are the standards we hold every member to.",
  },
  {
    slug: "expert-terms",
    title: "Expert Terms",
    navLabel: "Expert Terms",
    category: "For experts",
    description:
      "Additional terms for professionals who apply to, and conduct interviews through, the Mockoraa marketplace.",
    summary:
      "The extra commitments that apply when you offer interviews as an independent expert, including verification, conduct, payouts and confidentiality.",
  },
  {
    slug: "refunds",
    title: "Cancellation & Refunds",
    navLabel: "Cancellation & Refunds",
    category: "Bookings & payments",
    description:
      "How cancellations, rescheduling, no-shows and refunds work for mock interview bookings on Mockoraa.",
    summary:
      "What happens when plans change, how to request a cancellation, and when a refund is available.",
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    navLabel: "Cookie Policy",
    category: "Data & privacy",
    description:
      "The cookies and similar technologies Mockoraa uses, why they are needed, and how you can control them.",
    summary:
      "Mockoraa keeps cookies to a minimum. This page explains what is stored on your device, and the controls available to you.",
  },
  {
    slug: "grievance",
    title: "Grievance Redressal",
    navLabel: "Grievance Redressal",
    category: "Support & escalation",
    description:
      "How to raise a complaint with Mockoraa, the timelines we follow, and how to escalate a grievance if it is not resolved.",
    summary:
      "Our complaint channels, the Grievance Officer, response timelines and the escalation routes available to you in India.",
  },
];

export const legalLinks = legalDocs.map((doc) => ({
  href: `/legal/${doc.slug}`,
  label: doc.navLabel,
}));

export function getLegalDoc(slug: string): LegalDocMeta {
  const doc = legalDocs.find((entry) => entry.slug === slug);

  if (!doc) {
    throw new Error(`Unknown legal document: ${slug}`);
  }

  return doc;
}

export function legalMetadata(slug: string): Metadata {
  const doc = getLegalDoc(slug);
  const path = `/legal/${doc.slug}`;

  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: legalConfig.brand,
      url: path,
      title: `${doc.title} · ${legalConfig.brand}`,
      description: doc.description,
    },
    twitter: {
      card: "summary",
      title: `${doc.title} · ${legalConfig.brand}`,
      description: doc.description,
    },
  };
}
