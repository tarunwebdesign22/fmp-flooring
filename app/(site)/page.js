import JsonLd from "@/components/JsonLd";
import { withCanonical } from "@/lib/site";
import pageSchema from "@/lib/seo/schema/home.json";
import dynamic from "next/dynamic";
import FederalMarquee from "@/components/homev2/FederalMarquee";
import HeroSectionCopy from "@/components/homev2/HeroSectionCopy";
import FlooringWindowSection from "@/components/homev2/FlooringWindowSection";
import CategoryCardsSection from "@/components/homev2/CategoryCardsSection";
import FeaturedProjectsSection from "@/components/homev2/FeaturedProjectsSection";
import FederalContractorSection from "@/components/homev2/FederalContractorSection";
import ProcessSection from "@/components/homev2/ProcessSection";
import ServicesSection from "@/components/homev2/ServicesSection";
import { blogPosts } from "@/data/blog-posts";

import { getHomeContent } from "@/lib/cms/pages";
const MeetTheFounderSection = dynamic(() => import("@/components/homev2/MeetTheFounderSection"));
const HighlightsWhyChooseSection = dynamic(() =>
  import("@/components/homev2/HighlightsWhyChooseSection"),
);
const HowWeManageProjectsSection = dynamic(() =>
  import("@/components/homev2/HowWeManageProjectsSection"),
);
const ExploreVideosSection = dynamic(() => import("@/components/homev2/ExploreVideosSection"));
const GoogleReviewsSection = dynamic(() => import("@/components/homev2/GoogleReviewsSection"));
const BrandsSection = dynamic(() => import("@/components/homev2/BrandsSection"));
const FacebookFeedSection = dynamic(() => import("@/components/homev2/FacebookFeedSection"));
const BeforeAfterSection = dynamic(() => import("@/components/homev2/BeforeAfterSection"));
const MeetOurTeamSection = dynamic(() => import("@/components/homev2/MeetOurTeamSection"));
const OffersSliderSection = dynamic(() => import("@/components/OffersSliderSection"));
const LatestProjectsSection = dynamic(() => import("@/components/homev2/LatestProjectsSection"));
const EducationalResourcesSection = dynamic(() =>
  import("@/components/homev2/EducationalResourcesSection"),
);
const TestimonialsSection = dynamic(() => import("@/components/homev2/TestimonialsSection"));
const FaqSection = dynamic(() => import("@/components/homev2/FaqSection"));
const CtaSection = dynamic(() => import("@/components/homev2/CtaSection"));

export const revalidate = 300;

async function baseGenerateMetadata() {
  const { metadata } = await getHomeContent();
  return metadata;
}

async function Home() {
  const { heroContent, ctaContent, servicesContent, whyFmpContent, howWeManageProjectsContent, founderContent, teamContent, processContent, brandsContent, flooringWindowContent, categoryCardsContent, featuredProjectsContent, federalContent, videosContent, faqContent, testimonialsContent, googleReviewsContent, facebookFeedContent, latestProjectsContent, beforeAfterContent, whyBuyDirectContent, educationalResourcesContent, offersContent, workShowcaseContent } = await getHomeContent();
  return (
    <main className="flex flex-1 flex-col">
      <FederalMarquee items={federalContent[0].marqueeItems} />
      {/* <HeroSection content={heroContent} /> */}
      <HeroSectionCopy content={heroContent} />
      <FlooringWindowSection content={flooringWindowContent} />
      <CategoryCardsSection content={categoryCardsContent} />
      {/* <ServicesSection content={servicesContent} /> */}
      <FeaturedProjectsSection content={featuredProjectsContent} />
      {/* <FederalContractorSection content={federalContent} /> */}
      {/* <ProcessSection content={processContent} /> */}
      
      
      {/* <MeetTheFounderSection content={founderContent} /> */}
      {/* <HighlightsWhyChooseSection content={whyFmpContent} /> */}
      <HowWeManageProjectsSection content={howWeManageProjectsContent} />
      <ExploreVideosSection content={videosContent} />
      <GoogleReviewsSection content={googleReviewsContent} />
      <BrandsSection content={brandsContent} />
      {/* <FacebookFeedSection content={facebookFeedContent} /> */}
      <BeforeAfterSection content={beforeAfterContent} />
      {/* <MeetOurTeamSection content={teamContent} /> */}
      <OffersSliderSection content={offersContent} />
      <FederalMarquee items={federalContent[0].marqueeItems} />
      {/* <ComparisonSection content={whyBuyDirectContent} /> */}
      
      {/* Hidden for now: Our Latest Flooring Projects */}
      {/* <LatestProjectsSection content={latestProjectsContent} /> */}
      {/* <ImageGallerySection content={workShowcaseContent} /> */}
      <EducationalResourcesSection content={educationalResourcesContent} />
      {/*<TestimonialsSection content={testimonialsContent} />*/}
      <FaqSection content={faqContent} />
      <FederalMarquee items={federalContent[0].marqueeItems} />
      <CtaSection content={ctaContent} />
      
    </main>
  );
}

/* FS-13: self-referencing canonical (SITE_URL) */
export async function generateMetadata(props) {
  return withCanonical(await baseGenerateMetadata(props), "/");
}

/* FS-13: JSON-LD from the SEO doc (lib/seo/schema/home.json) */
export default function HomeWithSchema(props) {
  return (
    <>
      <JsonLd data={pageSchema} />
      <Home {...props} />
    </>
  );
}
