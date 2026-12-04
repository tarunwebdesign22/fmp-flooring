import { strapiGet } from "./client";
import { mediaField, mediaPath, textValue } from "./helpers";
import { commercialProjects } from "@/data/commercial-projects";
import { residentialProjects } from "@/data/residential-projects";
import {
  getAllCommercialProjectSlugs,
  getCommercialProjectBySlug,
} from "@/data/commercial-project-details";
import {
  getAllResidentialProjectSlugs,
  getResidentialProjectBySlug,
} from "@/data/residential-project-details";

function basePath(type) {
  return type === "residential" ? "/residential" : "/commercial";
}

function resolveListImage(row) {
  const fromMedia = mediaField(row.cardImage) || mediaField(row.cover);
  if (fromMedia) return fromMedia;
  return row.listImage || row.image || "/images/Hero-Image.jpg";
}

function resolveCoverImage(row) {
  const fromMedia = mediaField(row.cover) || mediaField(row.cardImage);
  if (fromMedia) return fromMedia;
  return row.image || row.listImage || "/images/Hero-Image.jpg";
}

function resolveGallery(row) {
  const fromMedia = (row.gallery || [])
    .map((item) => mediaField(item) || (item?.url ? mediaPath(item.url) : null))
    .filter(Boolean);
  if (fromMedia.length) return fromMedia;
  const cover = resolveCoverImage(row);
  return cover ? [cover] : [];
}

function mapDetail(row, type) {
  const slug = row.slug;
  return {
    slug,
    title: row.title,
    listTitle: row.listTitle || row.title,
    description: row.description || "",
    details: (row.details || []).map((d) => ({
      label: d.label,
      value: typeof d.value === "string" ? d.value : textValue(d.value),
    })),
    image: resolveCoverImage(row),
    images: resolveGallery(row),
    href: `${basePath(type)}/${slug}`,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
  };
}

function mapListCard(row, type) {
  const slug = row.slug;
  return {
    title: row.listTitle || row.title,
    image: resolveListImage(row),
    badge: row.badge || undefined,
    href: slug ? `${basePath(type)}/${slug}` : undefined,
  };
}

export async function getProjectList(type) {
  try {
    const json = await strapiGet(
      `projects?filters[type][$eq]=${type}&pagination[pageSize]=500&sort=sortOrder:asc`,
    );
    const rows = json?.data || [];
    if (rows.length) return rows.map((row) => mapListCard(row, type));
  } catch (error) {
    console.error(`[project] list ${type} Strapi unavailable`, error);
  }
  return type === "residential" ? residentialProjects : commercialProjects;
}

export async function getProjectBySlug(type, slug) {
  try {
    const json = await strapiGet(`projects/${encodeURIComponent(slug)}`);
    const row = json?.data;
    if (row && row.type === type) return mapDetail(row, type);
  } catch (error) {
    console.error(`[project] detail ${type}/${slug} Strapi unavailable`, error);
  }
  return type === "residential"
    ? getResidentialProjectBySlug(slug)
    : getCommercialProjectBySlug(slug);
}

export async function getAllProjectSlugs(type) {
  try {
    const json = await strapiGet(
      `projects?filters[type][$eq]=${type}&pagination[pageSize]=500&fields[0]=slug`,
    );
    const slugs = (json?.data || []).map((r) => r.slug).filter(Boolean);
    if (slugs.length) return slugs;
  } catch (error) {
    console.error(`[project] slugs ${type}`, error);
  }
  return type === "residential"
    ? getAllResidentialProjectSlugs()
    : getAllCommercialProjectSlugs();
}