/**
 * Public base URL used for canonical links and JSON-LD (FS-13).
 * Change it in one place: set SITE_URL in the environment (e.g. .env.production).
 */
export const SITE_URL = (process.env.SITE_URL || "https://fmpflooring.com").replace(/\/+$/, "");

/** Absolute URL on SITE_URL. The homepage keeps its trailing slash; other paths have none. */
export function siteUrl(path = "/") {
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Adds a self-referencing canonical to existing page metadata. */
export function withCanonical(metadata, path) {
  return {
    ...(metadata || {}),
    alternates: { ...(metadata?.alternates || {}), canonical: siteUrl(path) },
  };
}
