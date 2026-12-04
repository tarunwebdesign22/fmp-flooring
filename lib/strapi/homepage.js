import { strapiGet } from "./client";
import { homePageFallback } from "@/data/home-page-fallback";
import { getGoogleReviewsContent } from "./google-reviews";
import { logStrapiLoaderError } from "./log-strapi-loader-error";

function values(list) {
  return (list || []).map((item) => (typeof item === "string" ? item : item?.value)).filter(Boolean);
}

function mapHeroDescription(description) {
  if (!Array.isArray(description) || !description.length) return [];
  if (typeof description[0] === "object" && description[0]?.text != null) return description;
  return values(description).map((text) => ({ text }));
}

function mapHero(hero) {
  if (!hero) return null;
  return [
    {
      backgroundImage: hero.backgroundImage,
      backgroundImages: (hero.backgroundImages || [])
        .map((img) => img?.url || img)
        .filter(Boolean),
      badge: hero.badge,
      title: hero.title,
      titleHighlight: hero.titleHighlight,
      description: mapHeroDescription(hero.description),
      ctas: hero.ctas || [],
      form: {
        title: hero.formTitle,
        description: hero.formDescription,
        buttonText: hero.formButtonText,
        services: values(hero.formServices),
      },
      stats: hero.stats || [],
    },
  ];
}

function mapFederal(federal) {
  if (!federal) return null;
  return [
    {
      marqueeItems: values(federal.marqueeItems),
      headlineBlue: federal.headlineBlue,
      headlineTeal: federal.headlineTeal,
      description: federal.description,
      buttonText: federal.buttonText,
      buttonHref: federal.buttonHref,
      sectors: federal.sectors || [],
    },
  ];
}

function wrapSingle(obj) {
  if (!obj || typeof obj !== "object") return null;
  return [obj];
}

function mapBeforeAfter(beforeAfter) {
  if (!beforeAfter) return null;
  return [
    {
      eyebrow: beforeAfter.eyebrow,
      title: beforeAfter.title,
      tagline: beforeAfter.tagline,
      paragraphs: values(beforeAfter.paragraphs),
      buttonText: beforeAfter.buttonText,
      buttonHref: beforeAfter.buttonHref,
      projects: beforeAfter.projects || [],
    },
  ];
}

function mapFeatures(features) {
  if (!features) return null;
  const points = features.cards || features.points || features.items || [];
  return [
    {
      eyebrow: features.eyebrow,
      title: features.title,
      description: features.description,
      points,
      trustLine: features.trustLine,
      trustNote:
        features.trustNote ||
        (features.trustNoteEyebrow || features.trustNoteText
          ? { eyebrow: features.trustNoteEyebrow, text: features.trustNoteText }
          : undefined),
    },
  ];
}

function mapWhyChoose(whyChoose) {
  if (!whyChoose) return null;
  if (whyChoose.rows?.length) {
    return [
      {
        eyebrow: whyChoose.eyebrow,
        title: whyChoose.title,
        description: whyChoose.description,
        featureLabel: whyChoose.featureLabel,
        traditionalLabel: whyChoose.traditionalLabel,
        directLabel: whyChoose.directLabel,
        rows: whyChoose.rows,
        footnote: whyChoose.footnote,
      },
    ];
  }
  if (whyChoose.eyebrow || whyChoose.title || whyChoose.description || whyChoose.footnote) {
    return [pickWhyChooseHeader(whyChoose)];
  }
  return null;
}

function pickWhyChooseHeader(whyChoose) {
  return {
    eyebrow: whyChoose.eyebrow,
    title: whyChoose.title,
    description: whyChoose.description,
    featureLabel: whyChoose.featureLabel,
    traditionalLabel: whyChoose.traditionalLabel,
    directLabel: whyChoose.directLabel,
    rows: [],
    footnote: whyChoose.footnote,
  };
}

function mapHomepageDocument(data) {
  if (!data) return null;
  return {
    seoTitle: data.seoTitle || homePageFallback.seoTitle,
    seoDescription: data.seoDescription || homePageFallback.seoDescription,
    heroContent: mapHero(data.hero),
    federalContent: mapFederal(data.federal),
    processContent: wrapSingle(data.process),
    servicesContent: wrapSingle(data.services),
    quoteCtaContent: wrapSingle(data.quoteCta),
    founderContent: wrapSingle(data.founder),
    featuresContent: mapFeatures(data.features),
    howWeManageProjectsContent: wrapSingle(data.howWeManageProjects),
    videosContent: wrapSingle(data.videos),
    brandsContent: wrapSingle(data.brands),
    beforeAfterContent: mapBeforeAfter(data.beforeAfter),
    teamContent: wrapSingle(data.team),
    offersContent: wrapSingle(data.offers),
    whyChooseContent: mapWhyChoose(data.whyChoose),
    latestProjectsContent: wrapSingle(data.latestProjects),
    educationalResourcesContent: wrapSingle(data.educationalResources),
    educationalVideosContent: wrapSingle(data.educationalVideos),
    testimonialsContent: wrapSingle(data.testimonials),
    faqContent: wrapSingle(data.faq),
    ctaContent: wrapSingle(data.cta),
    flooringWindowContent: wrapJsonSection(data.flooringWindow),
    categoryCardsContent: wrapJsonSection(data.categoryCards),
    featuredProjectsContent: wrapJsonSection(data.featuredProjects),
  };
}

function mergeSection(cmsSection, fallbackSection) {
  if (Array.isArray(cmsSection) && cmsSection.length) return cmsSection;
  return fallbackSection;
}

function wrapJsonSection(value) {
  if (!value) return null;
  return Array.isArray(value) ? value : [value];
}

export async function getHomepage() {
  try {
    const [json, googleReviewsContent] = await Promise.all([
      strapiGet("homepage"),
      getGoogleReviewsContent(),
    ]);
    const mapped = mapHomepageDocument(json?.data);
    if (!mapped?.heroContent?.length) {
      return { ...homePageFallback };
    }
    return {
      seoTitle: mapped.seoTitle || homePageFallback.seoTitle,
      seoDescription: mapped.seoDescription || homePageFallback.seoDescription,
      heroContent: mergeSection(mapped.heroContent, homePageFallback.heroContent),
      federalContent: mergeSection(mapped.federalContent, homePageFallback.federalContent),
      processContent: mergeSection(mapped.processContent, homePageFallback.processContent),
      servicesContent: mergeSection(mapped.servicesContent, homePageFallback.servicesContent),
      quoteCtaContent: mergeSection(mapped.quoteCtaContent, homePageFallback.quoteCtaContent),
      founderContent: mergeSection(mapped.founderContent, homePageFallback.founderContent),
      featuresContent: mergeSection(mapped.featuresContent, homePageFallback.featuresContent),
      howWeManageProjectsContent: mergeSection(
        mapped.howWeManageProjectsContent,
        homePageFallback.howWeManageProjectsContent,
      ),
      videosContent: mergeSection(mapped.videosContent, homePageFallback.videosContent),
      brandsContent: mergeSection(mapped.brandsContent, homePageFallback.brandsContent),
      beforeAfterContent: mergeSection(mapped.beforeAfterContent, homePageFallback.beforeAfterContent),
      teamContent: mergeSection(mapped.teamContent, homePageFallback.teamContent),
      offersContent: mergeSection(mapped.offersContent, homePageFallback.offersContent),
      whyChooseContent: mergeSection(mapped.whyChooseContent, homePageFallback.whyChooseContent),
      latestProjectsContent: mergeSection(
        mapped.latestProjectsContent,
        homePageFallback.latestProjectsContent,
      ),
      educationalResourcesContent: mergeSection(
        mapped.educationalResourcesContent,
        homePageFallback.educationalResourcesContent,
      ),
      educationalVideosContent: mergeSection(
        mapped.educationalVideosContent,
        homePageFallback.educationalVideosContent,
      ),
      testimonialsContent: mergeSection(
        mapped.testimonialsContent,
        homePageFallback.testimonialsContent,
      ),
      faqContent: mergeSection(mapped.faqContent, homePageFallback.faqContent),
      ctaContent: mergeSection(mapped.ctaContent, homePageFallback.ctaContent),
      flooringWindowContent: mergeSection(
        mapped.flooringWindowContent,
        homePageFallback.flooringWindowContent,
      ),
      categoryCardsContent: mergeSection(
        mapped.categoryCardsContent,
        homePageFallback.categoryCardsContent,
      ),
      featuredProjectsContent: mergeSection(
        mapped.featuredProjectsContent,
        homePageFallback.featuredProjectsContent,
      ),
      googleReviewsContent: mergeSection(
        googleReviewsContent,
        homePageFallback.googleReviewsContent,
      ),
    };
  } catch (error) {
    logStrapiLoaderError("homepage", error);
    return { ...homePageFallback };
  }
}