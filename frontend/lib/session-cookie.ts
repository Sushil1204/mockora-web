// The API is on a different site than this app, so the session cookie it sets
// belongs to the API's domain and this app's server never receives it. Server
// renders therefore need their own copy of the same cookie. The /api/auth/*
// route mirrors the API's cookie onto this origin; these helpers build and read
// that copy. Must match the API's SESSION_COOKIE_NAME.
export const SESSION_COOKIE_NAME =
  process.env.SESSION_COOKIE_NAME ?? "mockoraa_session";

export type MirroredSessionCookie = {
  value: string;
  expires: string | null;
};

/**
 * Extract the session cookie from an upstream response's Set-Cookie headers.
 *
 * Only the first matching header and the value/expiry are used: Domain is
 * dropped (the copy belongs to this origin) and the attributes are rebuilt by
 * `serializeSessionCookie`.
 */
export function readMirroredSessionCookie(
  setCookies: string[],
): MirroredSessionCookie | null {
  const prefix = `${SESSION_COOKIE_NAME}=`;
  const raw = setCookies.find((cookie) => cookie.startsWith(prefix));

  if (!raw) {
    return null;
  }

  const [pair, ...attributes] = raw.split(";").map((part) => part.trim());
  const value = pair.slice(prefix.length);

  if (!value) {
    return null;
  }

  const expires =
    attributes.find((attribute) => /^expires=/i.test(attribute)) ?? null;

  return { value, expires };
}

/**
 * Serialize this app's copy of the session cookie.
 *
 * The copy stays HttpOnly so page scripts cannot read it; it is same-site with
 * this app, so the stricter SameSite=Lax can be used even though the API's own
 * cookie must be None.
 */
export function serializeSessionCookie({
  value,
  expires,
}: MirroredSessionCookie): string {
  const parts = [
    `${SESSION_COOKIE_NAME}=${value}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
  ];

  if (expires) {
    parts.push(expires);
  }

  if (process.env.NODE_ENV === "production") {
    parts.push("Secure");
  }

  return parts.join("; ");
}

export function clearedSessionCookie(): string {
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=0",
  ];

  if (process.env.NODE_ENV === "production") {
    parts.push("Secure");
  }

  return parts.join("; ");
}
