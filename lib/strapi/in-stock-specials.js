import { strapiGet } from "./client";
import { inStockSpecialsFallback } from "@/data/in-stock-specials-fallback";
import { logStrapiLoaderError } from "./log-strapi-loader-error";
import { mapServiceHeroToView } from "./map-service-hero";

function wrapSingle(obj) {
  if (!obj || typeof obj !== "object") return null;
  return [obj];
}

function mapPage(data) {
  if (!data) return null;
  return {
    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,
    heroContent: mapServiceHeroToView(data.hero),
    promoStrip: data.promoStrip,
    financeBannerContent: data.financeBanner ? wrapSingle(data.financeBanner) : null,
    faqContent: data.faq ? wrapSingle(data.faq) : null,
    testimonialsContent: data.testimonials ? wrapSingle(data.testimonials) : null,
    googleReviewsContent: data.googleReviews ? wrapSingle(data.googleReviews) : null,
    ctaContent: data.cta ? wrapSingle(data.cta) : null,
  };
}

function merge(primary, fallback) {
  if (Array.isArray(primary) && primary.length) return primary;
  return fallback;
}

export async function getInStockSpecialsPage() {
  try {
    const json = await strapiGet("in-stock-specials-page");
    const mapped = mapPage(json?.data);
    if (!mapped?.heroContent?.length) return { ...inStockSpecialsFallback };
    return {
      seoTitle: mapped.seoTitle || inStockSpecialsFallback.seoTitle,
      seoDescription: mapped.seoDescription || inStockSpecialsFallback.seoDescription,
      heroContent: merge(mapped.heroContent, inStockSpecialsFallback.heroContent),
      promoStrip: mapped.promoStrip || inStockSpecialsFallback.promoStrip,
      financeBannerContent: merge(
        mapped.financeBannerContent,
        inStockSpecialsFallback.financeBannerContent,
      ),
      faqContent: merge(mapped.faqContent, inStockSpecialsFallback.faqContent),
      testimonialsContent: merge(
        mapped.testimonialsContent,
        inStockSpecialsFallback.testimonialsContent,
      ),
      googleReviewsContent: merge(
        mapped.googleReviewsContent,
        inStockSpecialsFallback.googleReviewsContent,
      ),
      ctaContent: merge(mapped.ctaContent, inStockSpecialsFallback.ctaContent),
    };
  } catch (error) {
    logStrapiLoaderError("in-stock-specials", error);
    return { ...inStockSpecialsFallback };
  }
}