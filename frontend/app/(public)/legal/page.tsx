import type { Metadata } from "next";

import { LegalIndex } from "@/components/legal/legal-index";

const TITLE = "Legal & trust";
const DESCRIPTION =
  "Mockoraa’s legal documents: privacy policy, terms and conditions, community guidelines, expert terms, cancellation and refunds, cookies and grievance redressal.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/legal" },
  openGraph: {
    type: "website",
    siteName: "Mockoraa",
    url: "/legal",
    title: `${TITLE} · Mockoraa`,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: `${TITLE} · Mockoraa`,
    description: DESCRIPTION,
  },
};

export default function LegalPage() {
  return <LegalIndex />;
}
