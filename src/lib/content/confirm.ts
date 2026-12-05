import { TO_CONFIRM, type Confirmable } from "./types";

// "À confirmer" markers stay visible locally, on Vercel previews and on Netlify deploy previews /
// branch deploys so the client can review what is missing; production on either host hides them
// so visitors never see an unfinished site.
// IS_PRODUCTION_DEPLOY is resolved at build time in next.config.ts (VERCEL_ENV / Netlify CONTEXT)
// because Netlify's CONTEXT is not guaranteed at runtime. SHOW_TO_CONFIRM is still read at runtime.
export const showToConfirm =
  process.env.SHOW_TO_CONFIRM === "1" || process.env.IS_PRODUCTION_DEPLOY !== "true";

export function isConfirmed<T>(value: Confirmable<T>): value is T {
  return value !== TO_CONFIRM;
}

export function isVisible<T>(value: Confirmable<T>): boolean {
  return isConfirmed(value) || showToConfirm;
}
