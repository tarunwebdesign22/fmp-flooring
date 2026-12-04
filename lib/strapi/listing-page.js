import { strapiGet } from "./client";
import {
  commercialListingFallback,
  residentialListingFallback,
} from "@/data/projects-listing-fallback";

function mapQuoteCta(quoteCta) {
  if (!quoteCta) return null;
  return [
    {
      eyebrow: quoteCta.eyebrow,
      title: quoteCta.title,
      description: quoteCta.description,
      buttonText: quoteCta.buttonText,
      buttonHref: quoteCta.buttonHref,
    },
  ];
}

function mapListing(data, fallback) {
  const base = fallback;
  if (!data) return { ...base, quoteCtaContent: mapQuoteCta(base.quoteCta) };

  const hero = { ...base.hero, ...(data.hero || {}) };
  const gallery = { ...base.gallery, ...(data.gallery || {}) };
  const quoteCta = { ...base.quoteCta, ...(data.quoteCta || {}) };

  return {
    seoTitle: data.seoTitle || base.seoTitle,
    seoDescription: data.seoDescription || base.seoDescription,
    hero,
    gallery,
    quoteCta,
    quoteCtaContent: mapQuoteCta(quoteCta),
  };
}

export async function getCommercialListingPage() {
  try {
    const json = await strapiGet("commercial-page");
    return mapListing(json?.data, commercialListingFallback);
  } catch (error) {
    console.error("[listing] commercial-page", error);
    return mapListing(null, commercialListingFallback);
  }
}

export async function getResidentialListingPage() {
  try {
    const json = await strapiGet("residential-page");
    return mapListing(json?.data, residentialListingFallback);
  } catch (error) {
    console.error("[listing] residential-page", error);
    return mapListing(null, residentialListingFallback);
  }
}