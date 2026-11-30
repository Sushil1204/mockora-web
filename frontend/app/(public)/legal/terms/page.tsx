import type { Metadata } from "next";

import { termsSections } from "@/components/legal/documents/terms";
import { LegalLayout } from "@/components/legal/legal-layout";
import { getLegalDoc, legalMetadata } from "@/lib/legal";

const doc = getLegalDoc("terms");

export const metadata: Metadata = legalMetadata("terms");

export default function TermsPage() {
  return <LegalLayout doc={doc} sections={termsSections} />;
}
