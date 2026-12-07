import { getStrapiUrl } from "./client";
import { cmsFetch } from "@/lib/cms/content";
import { cmsSectionEnabled } from "@/lib/cms/sections";
import { closeoutCollections, closeoutProducts } from "@/data/closeout-products";

function productImageUrl(product) {
  const media = product.image;
  const url =
    media?.url ||
    (Array.isArray(media) ? media[0]?.url : null) ||
    product.legacyImageUrl ||
    null;
  if (!url) return "/images/Hero-Image.jpg";
  return url.startsWith("http") ? url : `${getStrapiUrl()}${url}`;
}

function mapCollection(row) {
  return {
    id: row.slug,
    eyebrow: row.eyebrow,
    title: row.title,
    filterLabel: row.filterLabel || row.title,
    description: row.description,
    badge: row.badge,
    urgent: Boolean(row.urgent),
  };
}

/**
 * CLEARANCE / New badges. With the "products" CMS section on, Strapi's booleans win once
 * they are set (seeded); otherwise the 30782f9 values in data/closeout-products.js apply.
 */
function productBadges(row) {
  const fallback = closeoutProducts.find((p) => p.id === row.slug) || {};
  const useCms = cmsSectionEnabled("products");
  const pickFlag = (key) =>
    useCms && typeof row[key] === "boolean" ? row[key] : Boolean(fallback[key]);
  return { clearance: pickFlag("clearance"), isNew: pickFlag("isNew") };
}

/** Price cells (WP-style): [{ collection?, label?, value }]. Strapi wins once set; else the built-in data. */
function productPriceLines(row) {
  const fallback = closeoutProducts.find((p) => p.id === row.slug) || {};
  const cms = Array.isArray(row.priceLines)
    ? row.priceLines
        .filter((l) => l && l.value)
        .map((l) => ({ collection: l.collection || null, label: l.label || null, value: l.value }))
    : [];
  return cms.length ? cms : fallback.priceLines || [];
}

function mapProduct(row) {
  const image =
    row.legacyImageUrl ||
    (() => {
      const full = productImageUrl(row);
      if (full.startsWith("http")) {
        const base = getStrapiUrl();
        return full.startsWith(base) ? full.slice(base.length) : full;
      }
      return full;
    })();

  return {
    id: row.slug,
    name: row.name,
    image,
    specs: row.specs,
    tags: (row.tags || []).map((t) => (typeof t === "string" ? t : t?.value)).filter(Boolean),
    collections: (row.collections || []).map((c) => c.slug || c.id).filter(Boolean),
    detailHref: row.detailHref || `/flooring/${row.slug}`,
    stockName: row.stockName || row.name,
    priceLines: productPriceLines(row),
    ...productBadges(row),
  };
}

export async function getCloseoutCatalog() {
  try {
    const [collectionsJson, productsJson] = await Promise.all([
      cmsFetch("closeout-collections?pagination[pageSize]=100&sort=sortOrder:asc"),
      cmsFetch("closeout-products?pagination[pageSize]=500&sort=sortOrder:asc"),
    ]);
    const collections = (collectionsJson?.data || []).map(mapCollection);
    const products = (productsJson?.data || []).map(mapProduct);
    if (collections.length && products.length) {
      return { collections, products };
    }
  } catch (error) {
    console.error("[closeout] Strapi unavailable", error);
  }
  return { collections: closeoutCollections, products: closeoutProducts };
}

/**
 * One product row by slug. Uses the findOne route (`/closeout-products/:slug`), which matches
 * on slug; the list route ignores filters and would always return the first product.
 */
async function fetchProductRow(slug) {
  try {
    const json = await cmsFetch(`closeout-products/${encodeURIComponent(slug)}`);
    return json?.data || null;
  } catch (error) {
    console.error(`[closeout] product ${slug}`, error?.message || error);
    return null;
  }
}

export async function getCloseoutProductBySlug(slug) {
  const row = await fetchProductRow(slug);
  if (row) return mapProduct(row);
  const fallback = closeoutProducts.find((p) => p.id === slug);
  return fallback ? mapProduct({ ...fallback, slug }) : null;
}

const productDetailModules = {
  rotation: () => import("@/data/products/rotation.js").then((m) => m.rotationProduct),
};

export async function getCloseoutProductDetail(slug) {
  const row = await fetchProductRow(slug);
  const fallbackCard = closeoutProducts.find((p) => p.id === slug);
  const card = row ? mapProduct(row) : fallbackCard ? mapProduct({ ...fallbackCard, slug }) : null;
  if (!card) return null;

  const detailContent = row?.detailContent || null;

  let staticDetail = null;
  if (productDetailModules[slug]) {
    try {
      staticDetail = await productDetailModules[slug]();
    } catch {
      staticDetail = null;
    }
  }

  const base = staticDetail || {
    id: card.id,
    name: card.name,
    image: card.image,
    specs: card.specs,
    tags: card.tags,
    stockName: card.stockName,
  };

  const detail =
    detailContent && typeof detailContent === "object" ? detailContent : {};

  const resolvedTags = (tags) =>
    Array.isArray(tags)
      ? tags.map((t) => (typeof t === "string" ? t : t?.value)).filter(Boolean)
      : undefined;

  const product = {
    ...base,
    ...detail,
    id: card.id,
    name: card.name || detail.name || base.name,
    image: card.image || detail.image || base.image,
    specs: card.specs || detail.specs || base.specs,
    tags:
      resolvedTags(card.tags)?.length
        ? resolvedTags(card.tags)
        : resolvedTags(detail.tags)?.length
          ? resolvedTags(detail.tags)
          : base.tags,
    stockName: card.stockName || detail.stockName || base.stockName,
  };

  return { product, card };
}