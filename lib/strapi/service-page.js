import { strapiGet } from "./client";
import { logStrapiLoaderError } from "./log-strapi-loader-error";
import {
  getAllServicePageFallbackSlugs,
  getServicePageFallback,
} from "./service-page-data";
import { mapServiceHeroToView } from "./map-service-hero";

function pick(obj, keys) {
  const out = {};
  for (const key of keys) {
    if (obj?.[key] !== undefined && obj?.[key] !== null) out[key] = obj[key];
  }
  return out;
}

function values(list) {
  return (list || []).map((item) => (typeof item === "string" ? item : item?.value)).filter(Boolean);
}

function parseCompareValue(raw) {
  const s = String(raw).trim();
  if (s.toLowerCase() === "true") return true;
  if (s.toLowerCase() === "false") return false;
  return s;
}

function normalizeCompareCell(val) {
  if (val === null || val === undefined) return "";
  if (typeof val === "boolean") return val;
  if (typeof val === "object") {
    const nested = val.value ?? val.text ?? val.label;
    if (nested !== undefined && nested !== null) return parseCompareValue(nested);
  }
  return parseCompareValue(val);
}

function mapHero(hero) {
  return mapServiceHeroToView(hero);
}

function mapIntro(intro) {
  if (!intro) return null;
  return [
    {
      ...pick(intro, ["eyebrow", "title", "buttonText", "buttonHref"]),
      paragraphs: values(intro.paragraphs),
      images: (intro.images || []).map((img) => pick(img, ["src", "alt"])).filter((i) => i.src),
      offer: intro.offer,
    },
  ];
}

function mapBenefits(benefits) {
  if (!benefits) return null;
  return [
    {
      ...pick(benefits, ["eyebrow", "title", "backgroundImage"]),
      items: (benefits.items || []).map((item) => pick(item, ["icon", "title", "description"])),
    },
  ];
}

function mapHighlights(highlights) {
  if (!highlights) return null;
  return [
    {
      items: (highlights.items || []).map((item) => pick(item, ["icon", "line1", "line2"])),
    },
  ];
}

function tipToUiShape(raw) {
  const text = typeof raw === "string" ? raw : raw?.value ?? "";
  if (!text) return null;
  const nl = text.indexOf("\n");
  if (nl > 0) {
    return {
      title: text.slice(0, nl).trim(),
      description: text.slice(nl + 1).trim(),
    };
  }
  return { description: text };
}

function mapTips(tips) {
  if (!tips) return null;
  return [
    {
      ...pick(tips, ["eyebrow", "title", "description", "backgroundImage"]),
      tips: (tips.tips || [])
        .map((item) => {
          if (typeof item === "object" && item !== null && item.title) return item;
          return tipToUiShape(values([item])[0] ?? item);
        })
        .filter(Boolean),
    },
  ];
}

function mapApplications(applications) {
  if (!applications) return null;
  return [
    {
      ...pick(applications, ["eyebrow", "title", "description"]),
      items: values(applications.items),
    },
  ];
}

function mapCompare(compare) {
  if (!compare) return null;
  return [
    {
      ...pick(compare, ["eyebrow", "title", "featureLabel"]),
      columns: values(compare.columns),
      rows: (compare.rows || []).map((row) => ({
        feature: row.feature,
        values: (row.values || []).map((val) => normalizeCompareCell(val)),
      })),
    },
  ];
}

function mapInstall(install) {
  if (!install) return null;
  return [
    {
      ...pick(install, [
        "eyebrow",
        "title",
        "description",
        "servicesTitle",
        "image",
        "imageAlt",
        "testimonial",
        "testimonialAuthor",
      ]),
      services: values(install.services),
    },
  ];
}

function mapFaq(faq) {
  if (!faq) return null;
  return [
    {
      ...pick(faq, ["eyebrow", "title", "description"]),
      items: (faq.items || []).map((item) => pick(item, ["question", "answer"])),
    },
  ];
}

function mapOffers(offers) {
  if (!offers) return null;
  // OffersSliderSection (30782f9) expects { eyebrow, title, offers: [...] }.
  const list = offers.offers || offers.items || [];
  if (!list.length) return null;
  return [
    {
      ...pick(offers, ["eyebrow", "title"]),
      offers: list.map((item) =>
        pick(item, [
          "theme",
          "highlight",
          "title",
          "description",
          "buttonText",
          "buttonHref",
          "image",
          "imageAlt",
        ]),
      ),
    },
  ];
}

function mapCommercialProjects(commercialProjects) {
  if (!commercialProjects) return null;
  return [
    {
      ...pick(commercialProjects, ["eyebrow", "title"]),
      items: (commercialProjects.items || []).map((item) =>
        pick(item, ["title", "image", "badge", "buttonText", "href"]),
      ),
    },
  ];
}

function mapCta(cta) {
  if (!cta) return null;
  return [
    pick(cta, [
      "headlineWhite",
      "headlineTeal",
      "description",
      "phone",
      "phoneHref",
      "buttonText",
      "buttonHref",
      "backgroundImage",
    ]),
  ];
}

function mapProcess(processTitle, processDescription) {
  if (!processTitle && !processDescription) return null;
  return [{ title: processTitle, description: processDescription }];
}

export function mapFallbackToPage(entry) {
  if (!entry) return null;
  return {
    title: entry.title,
    slug: entry.slug,
    seoTitle: entry.seoTitle,
    seoDescription: entry.seoDescription,
    processTitle: entry.processTitle,
    processDescription: entry.processDescription,
    hero: mapHero({ ...entry.hero, formServices: entry.hero?.formServices }),
    intro: mapIntro(entry.intro),
    benefits: mapBenefits(entry.benefits),
    highlights: mapHighlights(entry.highlights),
    tips: mapTips(entry.tips),
    applications: mapApplications(entry.applications),
    compare: mapCompare(entry.compare),
    install: mapInstall(entry.install),
    faq: mapFaq(entry.faq),
    offers: mapOffers(entry.offers),
    commercialProjects: mapCommercialProjects(entry.commercialProjects),
    cta: mapCta(entry.cta),
    process: mapProcess(entry.processTitle, entry.processDescription),
  };
}

function mapCmsDocument(data) {
  if (!data) return null;
  return mapFallbackToPage({
    title: data.title,
    slug: data.slug,
    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,
    processTitle: data.processTitle,
    processDescription: data.processDescription,
    hero: data.hero,
    intro: data.intro,
    benefits: data.benefits,
    highlights: data.highlights,
    tips: data.tips,
    applications: data.applications,
    compare: data.compare,
    install: data.install,
    faq: data.faq,
    offers: data.offers,
    commercialProjects: data.commercialProjects,
    cta: data.cta,
  });
}

export async function getServicePage(slug) {
  if (!slug || slug === "example-service-page") return null;

  try {
    const json = await strapiGet(`service-pages/${encodeURIComponent(slug)}`);
    try {
      const mapped = mapCmsDocument(json?.data);
      if (mapped?.hero) return mapped;
    } catch (mapError) {
      logStrapiLoaderError(`service-page:${slug}`, mapError);
    }
  } catch (error) {
    const cmsMissing =
      error instanceof Error &&
      (error.message.includes("404") || error.message.includes("not found"));
    if (!cmsMissing) {
      logStrapiLoaderError(`service-page:${slug}`, error);
    }
  }

  return mapFallbackToPage(getServicePageFallback(slug));
}

export async function getServicePageSlugs() {
  try {
    const json = await strapiGet("service-pages?fields[0]=slug");
    const rows = Array.isArray(json?.data) ? json.data : [];
    const slugs = rows
      .map((row) => row.slug)
      .filter((s) => s && s !== "example-service-page");
    if (slugs.length) return slugs;
  } catch (error) {
    console.error("[service-page] Failed to list slugs", error);
  }
  return getAllServicePageFallbackSlugs();
}