// The one public address of the site (canonical, sitemap, robots, schema), no trailing slash.
// Resolved at build time in next.config.ts: NEXT_PUBLIC_SITE_URL once a custom domain exists,
// otherwise the Vercel production address on Vercel, Netlify's site URL on Netlify, then
// localhost for local builds.
export const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";
