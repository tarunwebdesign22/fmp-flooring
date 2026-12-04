const DEFAULT_STRAPI_URL = "http://127.0.0.1:1337";

export function getStrapiUrl() {
  return (process.env.STRAPI_URL || DEFAULT_STRAPI_URL).replace(/\/$/, "");
}

/**
 * @param {string} path - API path without /api prefix
 */
export async function strapiGet(path) {
  const url = `${getStrapiUrl()}/api/${path.replace(/^\//, "")}`;
  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Strapi request failed: ${response.status} ${response.statusText} (${url})`);
  }

  return response.json();
}