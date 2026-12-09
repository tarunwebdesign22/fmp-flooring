import { cache } from "react";
import { cmsFetch } from "./content";
import { cmsSectionEnabled } from "./sections";
import { mediaField, textValue } from "@/lib/strapi/helpers";
import { commercialProjects } from "@/data/commercial-projects";
import { residentialProjects } from "@/data/residential-projects";
import { getCommercialProjectBySlug } from "@/data/commercial-project-details";
import { getResidentialProjectBySlug } from "@/data/residential-project-details";

const BASE_PATH = { commercial: "/commercial", residential: "/residential" };
const SECTION_LINK = {
  residential: { sectionLabel: "Residential Projects", sectionHref: "/residential" },
};

function staticCards(type) {
  return type === "residential" ? residentialProjects : commercialProjects;
}

function staticDetail(type, slug) {
  return type === "residential"
    ? getResidentialProjectBySlug(slug)
    : getCommercialProjectBySlug(slug);
}

function mapCard(row, type) {
  const card = {
    title: row.listTitle || row.title,
    image: row.listImage || row.image || "/images/Hero-Image.jpg",
  };
  if (row.badge) card.badge = row.badge;
  if (row.imageAlt) card.imageAlt = row.imageAlt;
  if (row.hasDetailPage !== false) card.href = `${BASE_PATH[type]}/${row.slug}`;
  return card;
}

/** Local image paths (seeded from 30782f9) win; uploaded gallery media is used when no paths are set. */
function galleryFrom(row) {
  const paths = (row.galleryPaths || []).map((item) => item?.url).filter(Boolean);
  if (paths.length) return paths;
  return (row.gallery || []).map((item) => mediaField(item)).filter(Boolean);
}

function mapDetail(row, type) {
  const images = galleryFrom(row);
  return {
    slug: row.slug,
    title: row.title,
    listTitle: row.listTitle || row.title,
    description: row.description || "",
    details: (row.details || [])
      .map((d) => ({ label: d.label, value: typeof d.value === "string" ? d.value : textValue(d.value) }))
      .filter((d) => d.label),
    image: row.image || mediaField(row.cover) || images[0] || "/images/Hero-Image.jpg",
    images,
    href: `${BASE_PATH[type]}/${row.slug}`,
    ...(SECTION_LINK[type] || {}),
  };
}

async function fetchProjectRow(type, slug) {
  const json = await cmsFetch(
    `projects?filters[type][$eq]=${type}&filters[slug][$eq]=${encodeURIComponent(slug)}` +
      "&populate[details]=true&populate[galleryPaths]=true&populate[gallery]=true&populate[cover]=true" +
      "&pagination[pageSize]=1",
  );
  return json?.data?.[0] || null;
}

/** Listing cards in 30782f9 order (Strapi sortOrder). */
export const getProjectCards = cache(async (type) => {
  if (!cmsSectionEnabled("projects")) return staticCards(type);
  try {
    const json = await cmsFetch(
      `projects?filters[type][$eq]=${type}&sort[0]=sortOrder:asc&sort[1]=id:asc&pagination[pageSize]=500`,
    );
    const rows = (json?.data || []).filter((row) => row.showInListing !== false);
    if (rows.length) return rows.map((row) => mapCard(row, type));
  } catch (error) {
    console.error(`[cms] projects list ${type} unavailable, using built-in content.`, error?.message || error);
  }
  return staticCards(type);
});

/**
 * Project detail. CMS section on: Strapi row (gallery media, else galleryPaths).
 * Off: 30782f9 data plus any CMS-only detail rows (e.g. Estimate Budget), as before.
 */
export const getProjectDetail = cache(async (type, slug) => {
  const legacy = staticDetail(type, slug);
  let row = null;
  try {
    row = await fetchProjectRow(type, slug);
  } catch (error) {
    console.error(`[cms] project ${type}/${slug} unavailable, using built-in content.`, error?.message || error);
  }

  if (cmsSectionEnabled("projects") && row && (row.galleryPaths?.length || row.gallery?.length)) {
    return mapDetail(row, type);
  }
  if (!legacy) return row ? mapDetail(row, type) : null;
  if (!row) return legacy;
  const labels = new Set((legacy.details || []).map((d) => d.label));
  const extra = (row.details || [])
    .map((d) => ({ label: d.label, value: typeof d.value === "string" ? d.value : textValue(d.value) }))
    .filter((d) => d.label && d.value && !labels.has(d.label));
  return { ...legacy, details: [...(legacy.details || []), ...extra] };
});
