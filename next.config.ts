import type { NextConfig } from "next";

// Host-specific variables are resolved once at BUILD time and inlined through `env`:
// Netlify's CONTEXT / URL are reliable at build but not guaranteed inside Netlify functions
// (server-rendered and revalidated pages run there), so nothing below is read at runtime.
const isProductionDeploy =
  process.env.VERCEL_ENV === "production" || process.env.CONTEXT === "production";

// Canonical origin, in order: NEXT_PUBLIC_SITE_URL (custom domain), Vercel production domain,
// Netlify site URL, then localhost for local builds.
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.URL) return process.env.URL;
  return "http://localhost:3000";
}

const nextConfig: NextConfig = {
  env: {
    IS_PRODUCTION_DEPLOY: String(isProductionDeploy),
    SITE_URL: resolveSiteUrl().replace(/\/+$/, ""),
  },
};

export default nextConfig;
