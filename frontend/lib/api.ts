const publicApiUrl = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1"
).replace(/\/$/, "");

// The browser must go through this app's origin so the session cookie stays
// first-party, but server-side code should not: fetching the public URL from
// the server loops out to the CDN, back through the proxy, and on to the API,
// which roughly doubles the latency of every server render. When the proxy
// target is configured, reach the API host directly from the server instead.
const directApiUrl = process.env.API_PROXY_TARGET
  ? `${process.env.API_PROXY_TARGET.replace(/\/$/, "")}/api/v1`
  : null;

export const API_URL =
  typeof window === "undefined" && directApiUrl ? directApiUrl : publicApiUrl;

export type ApiErrorBody = {
  error?: {
    code?: string;
    message?: string;
    details?: Record<string, unknown>;
  };
};

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: string,
    readonly details: Record<string, unknown> = {},
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);

  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    credentials: "include",
  });

  if (response.status === 204) {
    return undefined as T;
  }

  const payload = (await response.json().catch(() => null)) as
    (T & ApiErrorBody) | null;

  if (!response.ok) {
    throw new ApiError(
      payload?.error?.message ?? "Something went wrong. Please try again.",
      response.status,
      payload?.error?.code ?? "REQUEST_FAILED",
      payload?.error?.details ?? {},
    );
  }

  return payload as T;
}
