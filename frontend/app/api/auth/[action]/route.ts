import { NextResponse } from "next/server";

import {
  clearedSessionCookie,
  readMirroredSessionCookie,
  serializeSessionCookie,
} from "@/lib/session-cookie";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1"
).replace(/\/$/, "");

// Only the endpoints that create or destroy a session. Everything else keeps
// calling the API directly; this route exists solely so the session cookie
// also exists on this origin for server renders.
const AUTH_ACTIONS = new Set(["login", "register", "logout"]);

function jsonError(
  status: number,
  code: string,
  message: string,
): NextResponse {
  return NextResponse.json(
    { error: { code, message, details: {} } },
    { status, headers: { "cache-control": "no-store" } },
  );
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ action: string }> },
): Promise<NextResponse> {
  const { action } = await params;

  if (!AUTH_ACTIONS.has(action)) {
    return jsonError(404, "NOT_FOUND", "Unknown sign-in action.");
  }

  const body = action === "logout" ? undefined : await request.text();
  const cookie = request.headers.get("cookie");

  let upstream: Response;

  try {
    upstream = await fetch(`${API_URL}/auth/${action}`, {
      method: "POST",
      headers: {
        ...(body ? { "content-type": "application/json" } : {}),
        ...(cookie ? { cookie } : {}),
      },
      body,
      cache: "no-store",
    });
  } catch {
    return jsonError(
      502,
      "API_UNREACHABLE",
      "We could not reach the sign-in service. Please try again.",
    );
  }

  const payload = upstream.status === 204 ? null : await upstream.text();

  const response = new NextResponse(payload, {
    status: upstream.status,
    headers: {
      "cache-control": "no-store",
      ...(payload
        ? {
            "content-type":
              upstream.headers.get("content-type") ?? "application/json",
          }
        : {}),
    },
  });

  if (upstream.ok) {
    const session = readMirroredSessionCookie(upstream.headers.getSetCookie());

    if (session) {
      response.headers.append(
        "set-cookie",
        serializeSessionCookie(session),
      );
    }
  }

  if (action === "logout") {
    response.headers.append("set-cookie", clearedSessionCookie());
  }

  return response;
}
