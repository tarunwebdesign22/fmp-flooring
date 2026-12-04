import dynamic from "next/dynamic";
import FederalMarquee from "@/components/homev2/FederalMarquee";
import HeroSectionCopy from "@/components/homev2/HeroSectionCopy";
import FlooringWindowSection from "@/components/homev2/FlooringWindowSection";
import CategoryCardsSection from "@/components/homev2/CategoryCardsSection";
import FeaturedProjectsSection from "@/components/homev2/FeaturedProjectsSection";
import { resolveLocalImage } from "@/lib/local-image";
import { useStaticText } from "@/lib/keep-cms-images";
// Swap CMS /images paths that are missing from /public (e.g. 58-Before.webp ->
// 58-Before.jpg) so no homepage image 404s.
function fixLocalImages(value) {
  if (Array.isArray(value)) return value.map(fixLocalImages);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fixLocalImages(v)]));
  }
  return typeof value === "string" && value.startsWith("/images/") ? resolveLocalImage(value) : value;
}

const HowWeManageProjectsSection = dynamic(() =>
  import("@/components/homev2/HowWeManageProjectsSection"),
);
const ExploreVideosSection = dynamic(() => import("@/components/homev2/ExploreVideosSection"));
const GoogleReviewsSection = dynamic(() => import("@/components/homev2/GoogleReviewsSection"));
const BrandsSection = dynamic(() => import("@/components/homev2/BrandsSection"));
const BeforeAfterSection = dynamic(() => import("@/components/homev2/BeforeAfterSection"));
const OffersSliderSection = dynamic(() => import("@/components/OffersSliderSection"));
const EducationalResourcesSection = dynamic(() =>
  import("@/components/homev2/EducationalResourcesSection"),
);
const FaqSection = dynamic(() => import("@/components/homev2/FaqSection"));
const CtaSection = dynamic(() => import("@/components/homev2/CtaSection"));

export default function HomePageView({ cms, staticSections }) {
  // Text and ticker come from commit 30782f9. Image paths stay on the current
  // (Strapi or live) values so the hero background and other photos do not change.
  const text = (key) => fixLocalImages(useStaticText(staticSections[key], cms?.[key]));
  const heroContent = (() => {
    const next = text("heroContent");
    const cmsHero = cms?.heroContent?.[0];
    const images = cmsHero?.backgroundImages?.length
      ? cmsHero.backgroundImages
      : cmsHero?.backgroundImage
        ? [cmsHero.backgroundImage]
        : null;
    if (!next?.[0] || !images) return next;
    return [{ ...next[0], backgroundImage: images[0], backgroundImages: images }];
  })();
  const federalContent = staticSections.federalContent;
  const flooringWindowContent = text("flooringWindowContent");
  const categoryCardsContent = text("categoryCardsContent");
  const featuredProjectsContent = text("featuredProjectsContent");
  const howWeManageProjectsContent = text("howWeManageProjectsContent");
  const videosContent = text("videosContent");
  const googleReviewsContent = text("googleReviewsContent");
  const brandsContent = text("brandsContent");
  const beforeAfterContent = text("beforeAfterContent");
  const offersContent = text("offersContent");
  const educationalResourcesContent = text("educationalResourcesContent");
  const faqContent = text("faqContent");
  const ctaContent = text("ctaContent");
  // Screenshot order: 0 % Financing, In-Home Free Estimate, Federal & State..., Direct Importer...
  const marqueeItems = [
    "0 % Financing",
    "In-Home Free Estimate",
    "Federal & State Flooring Solutions",
    "Direct Importer & Distributor – No Middlemen",
  ];

  return (
    <main className="flex flex-1 flex-col">
      <FederalMarquee items={marqueeItems} />
      <HeroSectionCopy content={heroContent} />
      <FlooringWindowSection content={flooringWindowContent} />
      <CategoryCardsSection content={categoryCardsContent} />
      <FeaturedProjectsSection content={featuredProjectsContent} />
      <HowWeManageProjectsSection content={howWeManageProjectsContent} />
      <ExploreVideosSection content={videosContent} />
      <GoogleReviewsSection content={googleReviewsContent} />
      <BrandsSection content={brandsContent} />
      <BeforeAfterSection content={beforeAfterContent} />
      <OffersSliderSection content={offersContent} />
      <FederalMarquee items={marqueeItems} />
      <EducationalResourcesSection content={educationalResourcesContent} />
      <FaqSection content={faqContent} />
      <FederalMarquee items={marqueeItems} />
      <CtaSection content={ctaContent} />
    </main>
  );
}
