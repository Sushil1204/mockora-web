import type { Metadata } from "next";

import { communityGuidelinesSections } from "@/components/legal/documents/community-guidelines";
import { LegalLayout } from "@/components/legal/legal-layout";
import { getLegalDoc, legalMetadata } from "@/lib/legal";

const doc = getLegalDoc("community-guidelines");

export const metadata: Metadata = legalMetadata("community-guidelines");

export default function CommunityGuidelinesPage() {
  return (
    <LegalLayout doc={doc} sections={communityGuidelinesSections} />
  );
}
