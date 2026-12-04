import { strapiGet } from "./client";

const blogPageFallback = {
  seoTitle: "Flooring Blog | Guides, Tips & Trends | FMP Flooring",
  seoDescription:
    "Explore flooring guides, LVP tips, design trends, and expert advice from FMP Flooring — helping you choose smarter for homes and commercial spaces.",
  heroEyebrow: "Latest Insights",
  heroTitle: "Flooring Guides, Tips & Design Trends",
  heroDescription:
    "Expert flooring advice, product guides, and design inspiration from the FMP Flooring team.",
  listingEyebrow: "Our Blog",
  listingTitle: "Educational Resources",
  listingDescription:
    "Browse articles on LVP, hardwood, carpet, tile, and commercial flooring — written to help you plan smarter projects.",
};

export function mergeBlogPage(cms) {
  return { ...blogPageFallback, ...(cms || {}) };
}

export async function getBlogPageSettings() {
  try {
    const json = await strapiGet("blog-page");
    return json?.data || null;
  } catch (error) {
    console.error("[blog-page] Strapi unavailable", error);
    return null;
  }
}