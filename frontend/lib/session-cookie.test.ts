import { describe, expect, it } from "vitest";

import {
  clearedSessionCookie,
  readMirroredSessionCookie,
  serializeSessionCookie,
} from "./session-cookie";

describe("mirrored session cookie", () => {
  it("extracts the session value and expiry from upstream headers", () => {
    expect(
      readMirroredSessionCookie([
        "other=1; Path=/",
        "mockoraa_session=abc123; Path=/; HttpOnly; SameSite=none; Secure; Expires=Wed, 02 Dec 2026 10:00:00 GMT",
      ]),
    ).toEqual({
      value: "abc123",
      expires: "Expires=Wed, 02 Dec 2026 10:00:00 GMT",
    });
  });

  it("ignores responses that do not set the session cookie", () => {
    expect(readMirroredSessionCookie(["other=1; Path=/"])).toBeNull();
  });

  it("ignores a cleared session cookie", () => {
    expect(
      readMirroredSessionCookie([
        "mockoraa_session=; Path=/; Max-Age=0",
      ]),
    ).toBeNull();
  });

  it("rebuilds the copy for this origin without the API's Domain", () => {
    const cookie = serializeSessionCookie({
      value: "abc123",
      expires: "Expires=Wed, 02 Dec 2026 10:00:00 GMT",
    });

    expect(cookie).toBe(
      "mockoraa_session=abc123; Path=/; HttpOnly; SameSite=Lax; Expires=Wed, 02 Dec 2026 10:00:00 GMT",
    );
    expect(cookie).not.toContain("Domain=");
    expect(cookie).not.toContain("SameSite=None");
  });

  it("expires the copy on sign-out", () => {
    expect(clearedSessionCookie()).toBe(
      "mockoraa_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0",
    );
  });
});
