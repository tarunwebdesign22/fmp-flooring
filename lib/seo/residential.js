/**
 * FS-15: residential projects page SEO (doc "Residential Projects Page – SEO Implementation").
 * URLs use SITE_URL (lib/site.js) with no trailing slash, e.g. https://fmpflooring.com/residential.
 */
import { siteUrl } from "@/lib/site";

export const RESIDENTIAL_PATH = "/residential";


/** Path of a project's detail page without a trailing slash, or null when it has none. */
function projectPath(project) {
  if (typeof project?.href === "string" && project.href.startsWith("/")) {
    return project.href.replace(/\/+$/, "");
  }
  if (project?.slug) return `${RESIDENTIAL_PATH}/${project.slug}`;
  return null;
}

/** CollectionPage + ItemList for all listed projects, and the BreadcrumbList (two blocks, as in the doc). */
export function residentialSchema(projects = []) {
  const page = siteUrl(RESIDENTIAL_PATH);
  const items = projects.map((project, index) => {
    const path = projectPath(project);
    return {
      "@type": "ListItem",
      position: index + 1,
      ...(path ? { url: siteUrl(path) } : {}),
      name: project.title,
    };
  });
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${page}#webpage`,
    url: page,
    name: "Residential Projects | FMP Flooring",
    description:
      "Explore FMP Flooring residential projects across the Carolinas — beautiful flooring installed with craftsmanship and care.",
    isPartOf: {
      "@type": "WebSite",
      name: "FMP Flooring",
      url: siteUrl("/"),
    },
    about: {
      "@type": "Thing",
      name: "Residential Flooring Projects",
    },
    mainEntity: {
      "@type": "ItemList",
      name: "FMP Flooring Residential Project Gallery",
      numberOfItems: items.length,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: items,
    },
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Residential Projects", item: page },
    ],
  };
  return { collection, breadcrumb };
}
