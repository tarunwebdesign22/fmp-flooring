import { strapiGet } from "./client";
import { textItems } from "./helpers";
import { aboutPageFallback } from "@/data/about-page-fallback";

function mapAbout(data) {
  if (!data) return null;

  return {
    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,
    hero: data.hero,
    intro: data.intro
      ? {
          ...data.intro,
          paragraphs: textItems(data.intro.paragraphs),
        }
      : null,
    stats: data.stats,
    highlights: data.highlights,
    brands: data.brands
      ? {
          eyebrow: data.brands.eyebrow,
          headline: data.brands.headline,
          headlineAccent: data.brands.headlineAccent,
          description: data.brands.description,
          logos: data.brands.logos || [],
        }
      : null,
    team: data.team
      ? {
          eyebrow: data.team.eyebrow,
          headline: data.team.headline,
          headlineAccent: data.team.headlineAccent,
          description: data.team.description,
          members: data.team.members || [],
        }
      : null,
    bottomCta: data.bottomCta,
  };
}

export function mergeAbout(cms) {
  const fb = aboutPageFallback;
  const hero = { ...fb.hero, ...(cms?.hero || {}) };
  const intro = {
    ...fb.intro,
    ...(cms?.intro || {}),
    paragraphs: cms?.intro?.paragraphs?.length ? cms.intro.paragraphs : fb.intro.paragraphs,
  };
  const stats = cms?.stats?.length ? cms.stats : fb.stats;
  const highlights = {
    eyebrow: cms?.highlights?.eyebrow || fb.highlights.eyebrow,
    title: cms?.highlights?.title || fb.highlights.title,
    items: cms?.highlights?.items?.length ? cms.highlights.items : fb.highlights.items,
  };
  const brandsContent = cms?.brands
    ? [cms.brands]
    : [
        {
          eyebrow: fb.brands.eyebrow,
          headline: fb.brands.headline,
          headlineAccent: fb.brands.headlineAccent,
          description: fb.brands.description,
          logos: fb.brands.logos,
        },
      ];
  const teamContent = cms?.team
    ? [cms.team]
    : [
        {
          eyebrow: fb.team.eyebrow,
          headline: fb.team.headline,
          headlineAccent: fb.team.headlineAccent,
          description: fb.team.description,
          members: fb.team.members,
        },
      ];
  const bottomCta = { ...fb.bottomCta, ...(cms?.bottomCta || {}) };

  return {
    seoTitle: cms?.seoTitle || fb.seoTitle,
    seoDescription: cms?.seoDescription || fb.seoDescription,
    hero,
    intro,
    stats,
    highlights,
    brandsContent,
    teamContent,
    bottomCta,
  };
}

export async function getAboutPage() {
  try {
    const json = await strapiGet("about");
    return mapAbout(json?.data);
  } catch (error) {
    console.error("[about] Strapi unavailable", error);
    return null;
  }
}