import type { Metadata } from "next";

import { grievanceSections } from "@/components/legal/documents/grievance";
import { LegalLayout } from "@/components/legal/legal-layout";
import { getLegalDoc, legalMetadata } from "@/lib/legal";

const doc = getLegalDoc("grievance");

export const metadata: Metadata = legalMetadata("grievance");

export default function GrievancePage() {
  return <LegalLayout doc={doc} sections={grievanceSections} />;
}
