// Canonical origin, resolved at build time in next.config.ts (no trailing slash):
// NEXT_PUBLIC_SITE_URL wins once a custom domain exists; otherwise Vercel's production domain,
// then Netlify's site URL, then localhost for local builds.
export const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";
