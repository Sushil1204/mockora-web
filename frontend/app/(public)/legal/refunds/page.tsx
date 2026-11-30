import type { Metadata } from "next";

import { refundSections } from "@/components/legal/documents/refund-policy";
import { LegalLayout } from "@/components/legal/legal-layout";
import { getLegalDoc, legalMetadata } from "@/lib/legal";

const doc = getLegalDoc("refunds");

export const metadata: Metadata = legalMetadata("refunds");

export default function RefundsPage() {
  return <LegalLayout doc={doc} sections={refundSections} />;
}
