import type { Metadata } from "next";

import { privacySections } from "@/components/legal/documents/privacy-policy";
import { LegalLayout } from "@/components/legal/legal-layout";
import { getLegalDoc, legalMetadata } from "@/lib/legal";

const doc = getLegalDoc("privacy");

export const metadata: Metadata = legalMetadata("privacy");

export default function PrivacyPolicyPage() {
  return <LegalLayout doc={doc} sections={privacySections} />;
}
