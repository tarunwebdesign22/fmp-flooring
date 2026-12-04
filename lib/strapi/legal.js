import { strapiGet } from "./client";
import { textItems } from "./helpers";
import { privacyPolicyFallback, termsOfUseFallback } from "@/data/legal-page-fallback";

function mapLegalBlocks(blocks) {
  return (blocks || []).map((block) => ({
    heading: block.heading,
    paragraphs: textItems(block.paragraphs),
    bullets: textItems(block.bullets),
    closingParagraphs: textItems(block.closingParagraphs),
  }));
}

function mapLegal(data) {
  if (!data) return null;
  return {
    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,
    hero: data.hero,
    blocks: mapLegalBlocks(data.blocks),
  };
}

export function mergeLegal(cms, fallback) {
  const hero = { ...fallback.hero, ...(cms?.hero || {}) };
  const blocks = cms?.blocks?.length ? cms.blocks : fallback.blocks;
  return {
    seoTitle: cms?.seoTitle || fallback.seoTitle,
    seoDescription: cms?.seoDescription || fallback.seoDescription,
    hero,
    blocks,
  };
}

export async function getPrivacyPolicy() {
  try {
    const json = await strapiGet("privacy-policy");
    return mapLegal(json?.data);
  } catch (error) {
    console.error("[legal] privacy-policy", error);
    return null;
  }
}

export async function getTermsOfUse() {
  try {
    const json = await strapiGet("terms-of-use");
    return mapLegal(json?.data);
  } catch (error) {
    console.error("[legal] terms-of-use", error);
    return null;
  }
}

export const privacyFallback = privacyPolicyFallback;
export const termsFallback = termsOfUseFallback;