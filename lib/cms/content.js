import { getStrapiUrl } from "@/lib/strapi/client";
import { cmsSectionEnabled } from "./sections";

/** Seconds between background refreshes of Strapi content (ISR). */
export const CMS_REVALIDATE_SECONDS = 300;
const CMS_TIMEOUT_MS = 4000;

export async function cmsFetch(path) {
  const url = `${getStrapiUrl()}/api/${String(path).replace(/^\//, "")}`;
  const response = await fetch(url, {
    next: { revalidate: CMS_REVALIDATE_SECONDS, tags: ["cms"] },
    signal: AbortSignal.timeout(CMS_TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`Strapi ${response.status} ${response.statusText} (${url})`);
  }
  return response.json();
}

export function hasValue(value) {
  if (value === null || value === undefined) return false;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value).length > 0;
  if (typeof value === "string") return value.trim() !== "";
  return true;
}

/**
 * Section-level fallback: every key of `fallback` takes the Strapi value when it is
 * present and non-empty, otherwise the built-in value. Keys unknown to the page are ignored.
 */
export function mergeContent(fallback, cms) {
  const out = { ...fallback };
  if (!cms || typeof cms !== "object" || Array.isArray(cms)) return out;
  for (const key of Object.keys(fallback)) {
    if (key === "metadata") continue;
    if (hasValue(cms[key])) out[key] = cms[key];
  }
  return out;
}

/** Fetch one Strapi entry for a section; null when the section is off or Strapi fails. */
export async function loadCmsEntry(section, path) {
  if (!cmsSectionEnabled(section)) return null;
  try {
    const json = await cmsFetch(path);
    const data = json?.data;
    return (Array.isArray(data) ? data[0] : data) || null;
  } catch (error) {
    console.error(`[cms] ${section}: ${path} unavailable, using built-in content.`, error?.message || error);
    return null;
  }
}

export function mergeMetadata(fallbackMetadata, entry) {
  const metadata = { ...(fallbackMetadata || {}) };
  if (hasValue(entry?.seoTitle)) metadata.title = entry.seoTitle;
  if (hasValue(entry?.seoDescription)) metadata.description = entry.seoDescription;
  return metadata;
}

/**
 * Page content for a section: Strapi `field` JSON merged over the built-in fallback.
 * Returns { ...sections, metadata }.
 */
export async function getPageContent({ section, path, fallback, field = "pageContent" }) {
  const entry = await loadCmsEntry(section, path);
  return {
    ...mergeContent(fallback, entry?.[field]),
    metadata: mergeMetadata(fallback.metadata, entry),
  };
}
