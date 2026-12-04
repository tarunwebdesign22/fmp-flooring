import { createRequire } from "module";

const require = createRequire(import.meta.url);
const { servicePagesSeed } = require("@/data/service-pages-data.js");

export function getServicePageFallback(slug) {
  return servicePagesSeed.find((entry) => entry.slug === slug) ?? null;
}

export function getAllServicePageFallbackSlugs() {
  return servicePagesSeed.map((entry) => entry.slug);
}