import type { NextConfig } from "next";

// Where the Express API lives. Locally: localhost:4000. On Vercel (Phase 7): the Render URL.
const API_URL = process.env.API_URL ?? "http://localhost:4000";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Proxy /api/* to Express, so the browser only ever talks to ONE origin.
  // Benefits: no CORS preflights, and the httpOnly auth cookie (Phase 3) is
  // first-party, so we don't need SameSite=None cross-site cookies.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API_URL}/api/:path*` }];
  },
};

export default nextConfig;
