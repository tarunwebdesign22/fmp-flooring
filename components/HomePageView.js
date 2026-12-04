import dynamic from "next/dynamic";
import FederalMarquee from "@/components/homev2/FederalMarquee";
import HeroSectionCopy from "@/components/homev2/HeroSectionCopy";
import FlooringWindowSection from "@/components/homev2/FlooringWindowSection";
import CategoryCardsSection from "@/components/homev2/CategoryCardsSection";
import FeaturedProjectsSection from "@/components/homev2/FeaturedProjectsSection";
import FederalContractorSection from "@/components/homev2/FederalContractorSection";
import ServicesSection from "@/components/homev2/ServicesSection";
import ProcessSection from "@/components/homev2/ProcessSection";
import MeetTheFounderSection from "@/components/homev2/MeetTheFounderSection";
import HighlightsWhyChooseSection from "@/components/homev2/HighlightsWhyChooseSection";
import ComparisonSection from "@/components/homev2/ComparisonSection";

const HowWeManageProjectsSection = dynamic(() =>
  import("@/components/homev2/HowWeManageProjectsSection"),
);
const ExploreVideosSection = dynamic(() => import("@/components/homev2/ExploreVideosSection"));
const GoogleReviewsSection = dynamic(() => import("@/components/homev2/GoogleReviewsSection"));
const BrandsSection = dynamic(() => import("@/components/homev2/BrandsSection"));
const BeforeAfterSection = dynamic(() => import("@/components/homev2/BeforeAfterSection"));
const MeetOurTeamSection = dynamic(() => import("@/components/homev2/MeetOurTeamSection"));
const TestimonialsSection = dynamic(() => import("@/components/TestimonialsSection"));
const OffersSliderSection = dynamic(() => import("@/components/OffersSliderSection"));
const LatestProjectsSection = dynamic(() => import("@/components/homev2/LatestProjectsSection"));
const EducationalResourcesSection = dynamic(() =>
  import("@/components/homev2/EducationalResourcesSection"),
);
const EducationalVideosSection = dynamic(() =>
  import("@/components/homev2/EducationalVideosSection"),
);
const QuoteCtaSection = dynamic(() => import("@/components/homev2/QuoteCtaSection"));
const FaqSection = dynamic(() => import("@/components/homev2/FaqSection"));
const CtaSection = dynamic(() => import("@/components/homev2/CtaSection"));

export default function HomePageView({ cms, staticSections }) {
  const pick = (cmsKey, staticKey) =>
    cms?.[cmsKey]?.length ? cms[cmsKey] : staticSections[staticKey];

  const heroContent = pick("heroContent", "heroContent");
  const federalContent = pick("federalContent", "federalContent");
  const flooringWindowContent = pick("flooringWindowContent", "flooringWindowContent");
  const categoryCardsContent = pick("categoryCardsContent", "categoryCardsContent");
  const featuredProjectsContent = pick("featuredProjectsContent", "featuredProjectsContent");
  const processContent = pick("processContent", "processContent");
  const servicesContent = pick("servicesContent", "servicesContent");
  const founderContent = pick("founderContent", "founderContent");
  const featuresContent = pick("featuresContent", "featuresContent");
  const whyChooseContent = pick("whyChooseContent", "whyChooseContent");
  const howWeManageProjectsContent = pick("howWeManageProjectsContent", "howWeManageProjectsContent");
  const videosContent = pick("videosContent", "videosContent");
  const googleReviewsContent = pick("googleReviewsContent", "googleReviewsContent");
  const brandsContent = pick("brandsContent", "brandsContent");
  const beforeAfterContent = pick("beforeAfterContent", "beforeAfterContent");
  const teamContent = pick("teamContent", "teamContent");
  const testimonialsContent = pick("testimonialsContent", "testimonialsContent");
  const offersContent = pick("offersContent", "offersContent");
  const latestProjectsContent = pick("latestProjectsContent", "latestProjectsContent");
  const educationalResourcesContent = pick(
    "educationalResourcesContent",
    "educationalResourcesContent",
  );
  const educationalVideosContent = pick("educationalVideosContent", "educationalVideosContent");
  const quoteCtaContent = pick("quoteCtaContent", "quoteCtaContent");
  const faqContent = pick("faqContent", "faqContent");
  const ctaContent = pick("ctaContent", "ctaContent");

  const marqueeItems = federalContent?.[0]?.marqueeItems;

  return (
    <main className="flex flex-1 flex-col">
      <FederalMarquee items={marqueeItems} />
      <HeroSectionCopy content={heroContent} />
      <FlooringWindowSection content={flooringWindowContent} />
      <CategoryCardsSection content={categoryCardsContent} />
      <FeaturedProjectsSection content={featuredProjectsContent} />
      <FederalContractorSection content={federalContent} />
      <ServicesSection content={servicesContent} />
      <ProcessSection content={processContent} />
      <MeetTheFounderSection content={founderContent} />
      <HighlightsWhyChooseSection content={featuresContent} />
      <ComparisonSection content={whyChooseContent} />
      <HowWeManageProjectsSection content={howWeManageProjectsContent} />
      <ExploreVideosSection content={videosContent} />
      <GoogleReviewsSection content={googleReviewsContent} />
      <BrandsSection content={brandsContent} />
      <BeforeAfterSection content={beforeAfterContent} />
      <MeetOurTeamSection content={teamContent} />
      <TestimonialsSection content={testimonialsContent} />
      <OffersSliderSection content={offersContent} />
      <FederalMarquee items={marqueeItems} />
      <LatestProjectsSection content={latestProjectsContent} />
      <EducationalResourcesSection content={educationalResourcesContent} />
      <EducationalVideosSection content={educationalVideosContent} />
      <QuoteCtaSection content={quoteCtaContent} />
      <FaqSection content={faqContent} />
      <FederalMarquee items={marqueeItems} />
      <CtaSection content={ctaContent} />
    </main>
  );
}