/**
 * Log mapper/fetch failures without implying Strapi is down.
 * In development, includes the stack so silent fallbacks are obvious.
 */
export function logStrapiLoaderError(label, error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[${label}] Strapi loader failed — using fallback. ${message}`);
  if (process.env.NODE_ENV === "development" && error instanceof Error && error.stack) {
    console.error(error.stack);
  }
}