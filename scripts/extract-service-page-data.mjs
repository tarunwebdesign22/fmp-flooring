/**
 * Evaluates service page.js const blocks from git HEAD and prints JSON for one slug.
 * Usage: node scripts/extract-service-page-data.mjs lvp
 */
import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";
import vm from "vm";

const require = createRequire(import.meta.url);
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const slug = process.argv[2];
if (!slug) {
  console.error("Usage: node extract-service-page-data.mjs <slug>");
  process.exit(1);
}

const gitPath = `app/(site)/${slug}/page.js`;
let src;
try {
  src = execSync(`git -C "${root}" show HEAD:"${gitPath}"`, { encoding: "utf8" });
} catch {
  console.error(`Failed to read HEAD:${gitPath}`);
  process.exit(1);
}

const metadataMatch = src.match(
  /export const metadata = \{[\s\S]*?title:\s*"([^"]*)"[\s\S]*?description:\s*\n?\s*"([^"]*)"[\s\S]*?\};/,
);
const seoTitle = metadataMatch?.[1] ?? "";
const seoDescription = metadataMatch?.[2] ?? "";

let body = src
  .replace(/^import[\s\S]*?from[\s\S]*?;\s*\n/gm, "")
  .replace(/export const metadata = \{[\s\S]*?\};\s*\n/, "")
  .replace(/export default function[\s\S]*$/m, "");

const flooringProcess = require(path.join(root, "data", "flooring-process-content.js"));

const keys = [
  "heroContent",
  "introContent",
  "simpleProcessContent",
  "financeBannerContent",
  "benefitsContent",
  "highlightsContent",
  "tipsContent",
  "applicationsContent",
  "compareContent",
  "installContent",
  "testimonialsContent",
  "faqContent",
  "offersContent",
  "commercialProjectsContent",
  "ctaContent",
];

const wrapped = `(function(createFlooringProcessContent) {
${body}
return { ${keys.join(", ")} };
})`;

const sandbox = {
  console,
  createFlooringProcessContent: flooringProcess.createFlooringProcessContent,
};
vm.createContext(sandbox);
let data;
try {
  data = vm.runInContext(`${wrapped}(createFlooringProcessContent)`, sandbox, {
    filename: `${slug}/page.js`,
    timeout: 15000,
  });
} catch (err) {
  console.error(`VM eval failed for ${slug}:`, err.message);
  process.exit(1);
}

const pick = (arr) => (Array.isArray(arr) ? arr[0] : arr);

function mapHero(hero) {
  if (!hero) return null;
  const h = pick(hero);
  return {
    breadcrumbs: h.breadcrumbs,
    slides: (h.slides || []).map((slide) => {
      const f = slide.financing || {};
      return {
        slideId: slide.id || slide.slideId,
        backgroundImage: slide.backgroundImage,
        eyebrow: f.eyebrow,
        title: f.title,
        titleBefore: f.titleBefore,
        titleHighlightValue: f.titleHighlightValue,
        titleAfter: f.titleAfter,
        description: f.description,
        buttonText: f.buttonText,
        buttonHref: f.buttonHref,
        footnote: f.footnote,
        benefits: f.benefits || [],
      };
    }),
    formTitle: h.form?.title,
    formDescription: h.form?.description,
    formButtonText: h.form?.buttonText,
    defaultService: h.form?.defaultService,
    formServices: h.form?.services || [],
  };
}

function mapIntro(intro) {
  const i = pick(intro);
  if (!i) return null;
  return {
    eyebrow: i.eyebrow,
    title: i.title,
    paragraphs: i.paragraphs,
    images: i.images,
    buttonText: i.buttonText,
    buttonHref: i.buttonHref,
    offer: i.offer,
  };
}

function mapBenefits(b) {
  const x = pick(b);
  if (!x) return null;
  return {
    eyebrow: x.eyebrow,
    title: x.title,
    backgroundImage: x.backgroundImage,
    items: x.items,
  };
}

function mapHighlights(h) {
  const x = pick(h);
  if (!x) return null;
  return { items: x.items || x };
}

function mapTips(t) {
  const x = pick(t);
  if (!x) return null;
  return {
    eyebrow: x.eyebrow,
    title: x.title,
    description: x.description,
    backgroundImage: x.backgroundImage,
    tips: x.tips,
  };
}

function mapApplications(a) {
  const x = pick(a);
  if (!x) return null;
  return {
    eyebrow: x.eyebrow,
    title: x.title,
    description: x.description,
    items: x.items,
  };
}

function mapCompare(c) {
  const x = pick(c);
  if (!x) return null;
  return {
    eyebrow: x.eyebrow,
    title: x.title,
    featureLabel: x.featureLabel,
    columns: x.columns,
    rows: x.rows,
  };
}

function mapInstall(i) {
  const x = pick(i);
  if (!x) return null;
  return {
    eyebrow: x.eyebrow,
    title: x.title,
    description: x.description,
    servicesTitle: x.servicesTitle,
    services: x.services,
    image: x.image,
    imageAlt: x.imageAlt,
    testimonial: x.testimonial,
    testimonialAuthor: x.testimonialAuthor,
  };
}

function mapFaq(f) {
  const x = pick(f);
  if (!x) return null;
  return { title: x.title, items: x.items };
}

function mapOffers(o) {
  const x = pick(o);
  if (!x) return null;
  return {
    eyebrow: x.eyebrow,
    title: x.title,
    offers: x.offers,
  };
}

function mapCommercial(cp) {
  const x = pick(cp);
  if (!x) return null;
  return {
    eyebrow: x.eyebrow,
    title: x.title,
    description: x.description,
    projects: x.projects,
    buttonText: x.buttonText,
    buttonHref: x.buttonHref,
  };
}

function mapCta(c) {
  const x = pick(c);
  if (!x) return null;
  return {
    eyebrow: x.eyebrow,
    title: x.title,
    description: x.description,
    phone: x.phone,
    phoneHref: x.phoneHref,
    buttonText: x.buttonText,
    buttonHref: x.buttonHref,
    backgroundImage: x.backgroundImage,
  };
}

const processBlock = pick(data.simpleProcessContent)?.[0] || pick(data.simpleProcessContent);

const titleFromHero =
  pick(data.heroContent)?.slides?.[0]?.financing?.titleHighlightValue ||
  pick(data.heroContent)?.slides?.[0]?.financing?.title ||
  slug;

const entry = {
  title: titleFromHero.split(" in ")[0].replace(/ Flooring.*/, "") || slug,
  slug,
  seoTitle,
  seoDescription,
  processTitle: processBlock?.title,
  processDescription: processBlock?.subtitle || processBlock?.description,
  hero: mapHero(data.heroContent),
  intro: mapIntro(data.introContent),
  benefits: mapBenefits(data.benefitsContent),
  highlights: mapHighlights(data.highlightsContent),
  tips: mapTips(data.tipsContent),
  applications: mapApplications(data.applicationsContent),
  compare: mapCompare(data.compareContent),
  install: mapInstall(data.installContent),
  faq: mapFaq(data.faqContent),
  offers: mapOffers(data.offersContent),
  commercialProjects: mapCommercial(data.commercialProjectsContent),
  cta: mapCta(data.ctaContent),
};

const TITLES = {
  lvp: "Luxury Vinyl Plank",
  hardwood: "Hardwood",
  laminate: "Laminate",
  rubber: "Rubber Flooring",
  ceramic: "Ceramic Flooring",
  "carpet-tile": "Carpet Tile",
  "broadloom-carpet": "Broadloom Carpet",
  vct: "VCT Flooring",
};
if (TITLES[slug]) entry.title = TITLES[slug];

process.stdout.write(JSON.stringify(entry, null, 2));