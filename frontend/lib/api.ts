// Absolute API origin, used by both the browser and server renders. When the API
// is on a different site than this app the session cookie must be
// SameSite=None; Secure (see SESSION_COOKIE_SAME_SITE in the API's config).
export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1"
).replace(/\/$/, "");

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

  return readResponse<T>(response);
}

export type AuthAction = "login" | "register" | "logout";

/**
 * Sign-in, sign-up, and sign-out go through this app's own origin so the route
 * handler can mirror the API's session cookie onto this domain. Server renders
 * read that copy; without it they cannot see the cross-site API cookie and
 * treat every visitor as signed out. Any other request should use
 * `apiRequest`, which talks to the API directly.
 */
export async function authRequest<T>(
  action: AuthAction,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);

  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`/api/auth/${action}`, {
    ...options,
    headers,
    credentials: "include",
  });

  return readResponse<T>(response);
}

async function readResponse<T>(response: Response): Promise<T> {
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
