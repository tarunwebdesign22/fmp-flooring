import { strapiGet } from "./client";
import { bathroomPagesFallback } from "@/data/bathroom-pages-fallback";

const ENDPOINTS = {
  "custom-bathroom-remodel": "custom-bathroom-remodel-page",
  "one-day-shower-remodel": "one-day-shower-remodel-page",
  "bathroom-gallery": "bathroom-gallery-page",
};

const FALLBACK_KEYS = {
  "custom-bathroom-remodel": "custom",
  "one-day-shower-remodel": "oneDay",
  "bathroom-gallery": "gallery",
};

function mergeDeep(base, patch) {
  if (!patch || typeof patch !== "object") return base;
  const out = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    if (value && typeof value === "object" && !Array.isArray(value) && base?.[key]) {
      out[key] = mergeDeep(base[key], value);
    } else if (value !== undefined && value !== null) {
      out[key] = value;
    }
  }
  return out;
}

export async function getBathroomPage(routeSlug) {
  const apiPath = ENDPOINTS[routeSlug];
  const fbKey = FALLBACK_KEYS[routeSlug];
  const fallback = fbKey ? bathroomPagesFallback[fbKey] : null;

  if (!apiPath) {
    return {
      seoTitle: fallback?.seoTitle,
      seoDescription: fallback?.seoDescription,
      content: fallback || {},
    };
  }

  try {
    const json = await strapiGet(apiPath);
    const data = json?.data;
    const cmsContent = data?.content && typeof data.content === "object" ? data.content : {};
    const merged = fallback ? mergeDeep(fallback, cmsContent) : cmsContent;

    return {
      seoTitle: data?.seoTitle || fallback?.seoTitle,
      seoDescription: data?.seoDescription || fallback?.seoDescription,
      content: merged,
    };
  } catch (error) {
    console.error(`[bathroom-page] ${routeSlug}`, error);
    return {
      seoTitle: fallback?.seoTitle,
      seoDescription: fallback?.seoDescription,
      content: fallback || {},
    };
  }
}