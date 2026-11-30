import { cookies } from "next/headers";
import { cache } from "react";

import { API_URL } from "./api";
import type { PublicUser } from "./types";

const fetchServerApiCached = cache(
  async (path: string): Promise<unknown | null> => {
    const cookieStore = await cookies();
    const cookie = cookieStore.toString();

    try {
      const response = await fetch(`${API_URL}${path}`, {
        headers: cookie ? { cookie } : undefined,
        cache: "no-store",
      });

      if (!response.ok) {
        return null;
      }

      return (await response.json()) as unknown;
    } catch {
      return null;
    }
  },
);

/**
 * Fetch API data for the current request's session.
 *
 * Memoised per render, so a layout, its pages and the header can each ask for
 * the session (or the same notifications summary) without paying for another
 * round trip to the API.
 */
export function fetchServerApi<T>(path: string): Promise<T | null> {
  return fetchServerApiCached(path) as Promise<T | null>;
}

export const getCurrentUser = cache(async (): Promise<PublicUser | null> => {
  const payload = await fetchServerApi<{ user: PublicUser }>("/me");
  return payload?.user ?? null;
});
