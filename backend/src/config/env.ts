import { z } from "zod";

export const envSchema = z
  .object({
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
    PORT: z.coerce.number().int().positive().default(4000),
    DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
    FRONTEND_URL: z.string().url().default("http://localhost:3000"),
    TRUST_PROXY: z.enum(["true", "false"]).default("false"),
    SESSION_COOKIE_NAME: z.string().min(1).default("mockoraa_session"),
    SESSION_TTL_DAYS: z.coerce.number().int().positive().default(30),
    SESSION_COOKIE_SECURE: z.enum(["true", "false"]).optional(),
    PAYMENT_PROVIDER: z.enum(["mock", "razorpay"]).default("mock"),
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
  })
  .superRefine((config, context) => {
    if (config.PAYMENT_PROVIDER !== "razorpay") {
      return;
    }

    const required = [
      "RAZORPAY_KEY_ID",
      "RAZORPAY_KEY_SECRET",
      "RAZORPAY_WEBHOOK_SECRET",
    ] as const;

    for (const key of required) {
      if (!config[key]) {
        context.addIssue({
          code: "custom",
          path: [key],
          message: `${key} is required when PAYMENT_PROVIDER=razorpay`,
        });
      }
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
