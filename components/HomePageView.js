import dynamic from "next/dynamic";
import FederalMarquee from "@/components/homev2/FederalMarquee";
import HeroSectionCopy from "@/components/homev2/HeroSectionCopy";
import FlooringWindowSection from "@/components/homev2/FlooringWindowSection";
import CategoryCardsSection from "@/components/homev2/CategoryCardsSection";
import FeaturedProjectsSection from "@/components/homev2/FeaturedProjectsSection";
import { resolveLocalImage } from "@/lib/local-image";
import {
  mergeCategoryCards,
  mergeFaqSection,
  mergeSectionList,
} from "@/lib/merge-legacy-lists";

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
  const pick = (cmsKey, staticKey) =>
    cms?.[cmsKey]?.length ? fixLocalImages(cms[cmsKey]) : staticSections[staticKey];

  const heroContent = pick("heroContent", "heroContent");
  const federalContent = pick("federalContent", "federalContent");
  const flooringWindowContent = pick("flooringWindowContent", "flooringWindowContent");
  const categoryCardsContent = fixLocalImages(
    mergeCategoryCards(cms?.categoryCardsContent, staticSections.categoryCardsContent),
  );
  const featuredProjectsContent = fixLocalImages(
    mergeSectionList(cms?.featuredProjectsContent, staticSections.featuredProjectsContent, "projects"),
  );
  const howWeManageProjectsContent = pick("howWeManageProjectsContent", "howWeManageProjectsContent");
  // 30782f9 used ExploreVideosSection here as "Educational Videos" with a single tab
  // (the tab bar is hidden when there is only one). Strapi homepage.videos currently has
  // Showroom / Warehouse / Installations / Testimonials, which that commit did not show.
  // Keep the 30782f9 content and design in this slot.
  const videosContent = staticSections.videosContent;
  const googleReviewsContent = pick("googleReviewsContent", "googleReviewsContent");
  const brandsContent = fixLocalImages(
    mergeSectionList(cms?.brandsContent, staticSections.brandsContent, "logos"),
  );
  const beforeAfterContent = fixLocalImages(
    mergeSectionList(cms?.beforeAfterContent, staticSections.beforeAfterContent, "projects"),
  );
  const offersContent = pick("offersContent", "offersContent");
  const educationalResourcesContent = pick(
    "educationalResourcesContent",
    "educationalResourcesContent",
  );
  const faqContent = mergeFaqSection(cms?.faqContent, staticSections.faqContent);
  const ctaContent = pick("ctaContent", "ctaContent");

  const marqueeItems = federalContent?.[0]?.marqueeItems;

  // Section set and order intentionally match commit 30782f9 (approved design).
  // Sections main added (federal contractor, services, process, founder, highlights,
  // comparison, team, testimonials, latest projects, EducationalVideosSection, quote CTA)
  // are not rendered. 30782f9 Educational Videos is ExploreVideosSection in this position.
  // CMS data for the unused sections is still loaded so they can be re-enabled later.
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
