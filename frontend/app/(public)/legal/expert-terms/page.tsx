import type { Metadata } from "next";

import { expertTermsSections } from "@/components/legal/documents/expert-terms";
import { LegalLayout } from "@/components/legal/legal-layout";
import { getLegalDoc, legalMetadata } from "@/lib/legal";

const doc = getLegalDoc("expert-terms");

export const metadata: Metadata = legalMetadata("expert-terms");

export default function ExpertTermsPage() {
  return <LegalLayout doc={doc} sections={expertTermsSections} />;
}
