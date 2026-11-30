import path from "node:path";

import type { NextConfig } from "next";

// When the API is hosted on a different site (for example Netlify frontend and
// Render backend), proxying it through this origin makes the session cookie
// first-party. Browsers block third-party cookies, so a cross-site cookie is
// rejected even with SameSite=None. Set API_PROXY_TARGET to the API's origin
// (no path) to enable the proxy; leave it unset for local development.
const apiProxyTarget = process.env.API_PROXY_TARGET?.replace(/\/$/, "");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async rewrites() {
    if (!apiProxyTarget) {
      return [];
    }

    return [
      {
        source: "/api/v1/:path*",
        destination: `${apiProxyTarget}/api/v1/:path*`,
      },
    ];
  },
  turbopack: {
    // The repository root also has a lockfile for repo-wide tooling, so pin
    // the workspace root explicitly instead of relying on inference.
    root: path.resolve(".."),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
