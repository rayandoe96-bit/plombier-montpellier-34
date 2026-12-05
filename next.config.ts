import type { NextConfig } from "next";

// Host-specific variables are resolved once at BUILD time and inlined through `env`:
// Netlify's CONTEXT / URL are reliable at build but not guaranteed inside Netlify functions
// (server-rendered and revalidated pages run there), so nothing below is read at runtime.
const isProductionDeploy =
  process.env.VERCEL_ENV === "production" || process.env.CONTEXT === "production";

// The one public address of the site: canonical, sitemap, robots and schema all use it.
// In order: NEXT_PUBLIC_SITE_URL (custom domain), the Vercel production address on any Vercel
// build, Netlify's main site URL on any Netlify build, then localhost for local builds.
const vercelProductionUrl = "https://devarenne-plomberie-chauffage.vercel.app";

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit;
  if (process.env.VERCEL) return vercelProductionUrl;
  if (process.env.NETLIFY && process.env.URL) return process.env.URL;
  return "http://localhost:3000";
}

const siteUrl = resolveSiteUrl().replace(/\/+$/, "");
const canonicalHost = new URL(siteUrl).host;

const nextConfig: NextConfig = {
  env: {
    IS_PRODUCTION_DEPLOY: String(isProductionDeploy),
    SITE_URL: siteUrl,
  },
  // Vercel production answers on a single host: any other one (deployment URLs) gets a
  // permanent redirect so Google sees one copy of the site. Previews keep their own URLs.
  // Netlify serves production on its main URL already; nothing to redirect there.
  async redirects() {
    if (process.env.VERCEL_ENV !== "production") return [];
    return [
      {
        source: "/:path*",
        missing: [{ type: "host", value: canonicalHost }],
        destination: `${siteUrl}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
