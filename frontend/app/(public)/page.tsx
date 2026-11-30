import type { Metadata } from "next";
import { cacheLife } from "next/cache";

import { LandingPage } from "@/components/landing/landing-page";
import { apiRequest } from "@/lib/api";
import type { PublicExpert, PublicExpertListResponse } from "@/lib/types";

const TITLE = "Mockoraa — Practise Real Interviews with Industry Experts";
const DESCRIPTION =
  "Prepare for your next career move with realistic mock interviews conducted by experienced industry professionals. Get personalised feedback and improve with confidence.";
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Mockoraa — Practise real interviews with industry experts",
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Mockoraa",
    url: "/",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

async function getFeaturedExperts(): Promise<PublicExpert[]> {
  // Cache the access so a slow API response cannot block the prerender of the
  // static marketing shell; Next revalidates the entry in the background.
  "use cache";
  cacheLife("minutes");

  try {
    const response = await apiRequest<PublicExpertListResponse>(
      "/experts?limit=3",
      { signal: AbortSignal.timeout(15_000) },
    );
    return response.experts.slice(0, 3);
  } catch {
    // The landing page still works while the API is unavailable.
    return [];
  }
}

export default async function Home() {
  const experts = await getFeaturedExperts();

  return <LandingPage experts={experts} />;
}
