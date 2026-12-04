/**
 * Staged rollout flag for Strapi-driven content.
 *
 * CMS_CONTENT_SECTIONS is a comma-separated list read on the server:
 *   ""     (unset) -> every page renders its built-in 30782f9 content (data/pages/*)
 *   "all"          -> every section below reads Strapi first
 *   "site,home"    -> only those sections read Strapi
 *
 * Sections: site (header/footer/areas), home, services, about, videos,
 * listings (commercial/residential page text), projects (cards + detail pages),
 * instock (in-stock page text), products (closeout badges + product page SEO).
 */
export const CMS_SECTIONS = [
  "site",
  "home",
  "services",
  "about",
  "videos",
  "listings",
  "projects",
  "instock",
  "products",
];

function enabledList() {
  return String(process.env.CMS_CONTENT_SECTIONS || "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

export function cmsSectionEnabled(section) {
  const list = enabledList();
  return list.includes("all") || list.includes(section);
}
