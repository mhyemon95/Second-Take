export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2025-01-01";

/** True when a valid Sanity project id is configured. Otherwise the site uses the local demo fallback. */
export const isSanityConfigured = /^[a-z0-9-]+$/.test(projectId);

/** Seconds before cached CMS responses are refreshed even without a webhook. */
export const REVALIDATE_SECONDS = process.env.SANITY_REVALIDATE_SECRET ? 3600 : 60;
