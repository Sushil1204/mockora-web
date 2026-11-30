import type { INestApplication } from "@nestjs/common";
import cookieParser from "cookie-parser";
import type { NextFunction, Request, Response } from "express";
import helmet from "helmet";

import { AllExceptionsFilter } from "./common/filters/all-exceptions.filter";
import { requestContext } from "./common/observability/request-context.middleware";
import { parseFrontendOrigins } from "./config/env";

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

/**
 * SameSite=None makes the session cookie available on cross-site requests, so
 * unsafe requests must prove they come from an allowed origin. Browsers send
 * Origin on every cross-origin POST/PUT/PATCH/DELETE and cannot forge it;
 * requests without an Origin header come from non-browser clients, which do
 * not carry ambient cookies and are not a CSRF vector.
 */
function csrfOriginGuard(allowedOrigins: string[]) {
  return (request: Request, response: Response, next: NextFunction): void => {
    if (SAFE_METHODS.has(request.method)) {
      next();
      return;
    }

    const origin = request.get("origin");

    if (!origin || allowedOrigins.includes(origin)) {
      next();
      return;
    }

    response.status(403).json({
      error: {
        code: "CSRF_ORIGIN_REJECTED",
        message: "Request origin is not allowed.",
        details: {},
      },
    });
  };
}

export function configureApp(app: INestApplication): void {
  app.setGlobalPrefix("api/v1");

  if (process.env.TRUST_PROXY === "true") {
    app.getHttpAdapter().getInstance().set("trust proxy", 1);
  }

  app.use(requestContext);
  app.use(helmet());
  app.use(cookieParser());

  // API responses are per-session or live data. Prefixes the API may be
  // proxied through (for example a CDN or Netlify rewrite) must not cache
  // them, or an authenticated response could be served to another visitor.
  app.use((_request: Request, response: Response, next: NextFunction) => {
    response.setHeader("Cache-Control", "no-store");
    next();
  });

  const allowedOrigins = parseFrontendOrigins(process.env.FRONTEND_URL);

  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
  });
  app.use(csrfOriginGuard(allowedOrigins));
  app.useGlobalFilters(new AllExceptionsFilter());
}
