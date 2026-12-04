import { getStrapiUrl, strapiGet } from "./client";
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
    clearance:
      row.clearance ??
      closeoutProducts.find((p) => p.id === row.slug)?.clearance ??
      false,
  };
}

export async function getCloseoutCatalog() {
  try {
    const [collectionsJson, productsJson] = await Promise.all([
      strapiGet("closeout-collections?pagination[pageSize]=100&sort=sortOrder:asc"),
      strapiGet("closeout-products?pagination[pageSize]=500&sort=sortOrder:asc"),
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

export async function getCloseoutProductBySlug(slug) {
  try {
    const json = await strapiGet(
      `closeout-products?filters[slug][$eq]=${encodeURIComponent(slug)}&pagination[pageSize]=1`,
    );
    const row = json?.data?.[0];
    if (row) return mapProduct(row);
  } catch (error) {
    console.error(`[closeout] product ${slug}`, error);
  }
  const fallback = closeoutProducts.find((p) => p.id === slug);
  return fallback ? mapProduct({ ...fallback, slug }) : null;
}

const productDetailModules = {
  rotation: () => import("@/data/products/rotation.js").then((m) => m.rotationProduct),
};

export async function getCloseoutProductDetail(slug) {
  const card = await getCloseoutProductBySlug(slug);
  if (!card) return null;

  let detailContent = null;
  try {
    const json = await strapiGet(
      `closeout-products?filters[slug][$eq]=${encodeURIComponent(slug)}&pagination[pageSize]=1`,
    );
    detailContent = json?.data?.[0]?.detailContent || null;
  } catch (error) {
    console.error(`[closeout] detail ${slug}`, error);
  }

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