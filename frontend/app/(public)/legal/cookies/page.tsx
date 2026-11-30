import type { Metadata } from "next";

import { cookieSections } from "@/components/legal/documents/cookie-policy";
import { LegalLayout } from "@/components/legal/legal-layout";
import { getLegalDoc, legalMetadata } from "@/lib/legal";

const doc = getLegalDoc("cookies");

export const metadata: Metadata = legalMetadata("cookies");

export default function CookiePolicyPage() {
  return <LegalLayout doc={doc} sections={cookieSections} />;
}
