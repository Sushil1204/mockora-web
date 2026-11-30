import { z } from "zod";

const DEFAULT_FRONTEND_ORIGIN = "http://localhost:3000";

/**
 * Parse FRONTEND_URL into the exact origins allowed by CORS. Entries are
 * canonicalised with the URL parser so scheme and host casing, default ports,
 * and trailing slashes cannot cause a configured origin to silently mismatch
 * the browser's Origin header. Only plain http(s) origins are accepted: no
 * wildcards, credentials, paths, queries, or fragments.
 */
export function parseFrontendOrigins(raw: string | undefined): string[] {
  const value = raw === undefined ? DEFAULT_FRONTEND_ORIGIN : raw;
  const origins = new Set<string>();

  for (const entry of value.split(",")) {
    const candidate = entry.trim();
    if (!candidate) {
      continue;
    }

    let url: URL;
    try {
      url = new URL(candidate);
    } catch {
      throw new Error(`Invalid frontend origin: ${candidate}`);
    }

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error(`Frontend origin must use http or https: ${candidate}`);
    }
    if (url.username || url.password) {
      throw new Error(
        `Frontend origin must not contain credentials: ${candidate}`,
      );
    }
    if (url.pathname !== "/" || url.search || url.hash) {
      throw new Error(
        `Frontend origin must not contain a path, query, or fragment: ${candidate}`,
      );
    }

    origins.add(url.origin);
  }

  if (origins.size === 0) {
    throw new Error("At least one frontend origin is required");
  }

  return [...origins];
}

function isValidFrontendOrigins(value: string): boolean {
  try {
    parseFrontendOrigins(value);
    return true;
  } catch {
    return false;
  }
}

export const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  FRONTEND_URL: z
    .string()
    .default(DEFAULT_FRONTEND_ORIGIN)
    .refine(
      isValidFrontendOrigins,
      "FRONTEND_URL must be a comma-separated list of http(s) origins without paths, credentials, or wildcards",
    ),
  TRUST_PROXY: z.enum(["true", "false"]).default("false"),
  SESSION_COOKIE_NAME: z.string().min(1).default("mockoraa_session"),
  SESSION_TTL_DAYS: z.coerce.number().int().positive().default(30),
  SESSION_COOKIE_SECURE: z.enum(["true", "false"]).optional(),
  SESSION_COOKIE_SAME_SITE: z.enum(["lax", "strict", "none"]).optional(),
  RAZORPAY_KEY_ID: z.string().min(1).optional(),
  RAZORPAY_KEY_SECRET: z.string().min(1).optional(),
  RAZORPAY_WEBHOOK_SECRET: z.string().min(1).optional(),
  STREAM_API_KEY: z.string().min(1).optional(),
  STREAM_API_SECRET: z.string().min(1).optional(),
  STREAM_CALL_TYPE: z.string().min(1).default("default"),
  INTERVIEW_JOIN_EARLY_MINUTES: z.coerce
    .number()
    .int()
    .min(0)
    .max(240)
    .default(15),
  INTERVIEW_JOIN_CLOSE_GRACE_MINUTES: z.coerce
    .number()
    .int()
    .min(0)
    .max(240)
    .default(15),
}).superRefine((env, ctx) => {
  const secure =
    env.NODE_ENV === "production" || env.SESSION_COOKIE_SECURE === "true";

  // Browsers reject SameSite=None cookies that are not also Secure.
  if (env.SESSION_COOKIE_SAME_SITE === "none" && !secure) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["SESSION_COOKIE_SAME_SITE"],
      message:
        "SESSION_COOKIE_SAME_SITE=none requires secure cookies; set SESSION_COOKIE_SECURE=true or NODE_ENV=production",
    });
  }
});

export type AppEnv = z.infer<typeof envSchema>;

export function validateEnv(config: Record<string, unknown>): AppEnv {
  const result = envSchema.safeParse(config);

  if (!result.success) {
    const problems = result.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");

    throw new Error(`Invalid environment configuration: ${problems}`);
  }

  return result.data;
}
