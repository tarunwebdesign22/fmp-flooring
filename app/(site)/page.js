import {
  beforeAfterContent,
  brandsContent,
  categoryCardsContent,
  ctaContent,
  educationalResourcesContent,
  faqContent,
  federalContent,
  flooringWindowContent,
  featuredProjectsContent,
  founderContent,
  googleReviewsContent,
  heroContent,
  howWeManageProjectsContent,
  latestProjectsContent,
  offersContent,
  processContent,
  servicesContent,
  teamContent,
  testimonialsContent,
  videosContent,
  whyBuyDirectContent,
  whyFmpContent,
} from "@/data/home-page-content";
import { educationalVideosContent } from "@/data/educational-videos-fallback";
import HomePageView from "@/components/HomePageView";
import { getHomepage } from "@/lib/strapi/homepage";

export async function generateMetadata() {
  const cms = await getHomepage();
  return {
    title:
      cms?.seoTitle ||
      "Flooring & Bathroom Remodeling in Concord, NC | FMP Flooring",
    description:
      cms?.seoDescription ||
      "Explore hardwood, carpet, luxury vinyl plank, tile and commercial flooring solutions in Concord, NC. FMP Flooring also offers professional bathroom and shower remodeling services.",
  };
}

export default async function Home() {
  const cms = await getHomepage();
  return (
    <HomePageView
      cms={cms}
      staticSections={{
        heroContent,
        federalContent,
        flooringWindowContent,
        categoryCardsContent,
        featuredProjectsContent,
        processContent,
        servicesContent,
        quoteCtaContent: null,
        founderContent,
        featuresContent: whyFmpContent,
        howWeManageProjectsContent,
        videosContent,
        googleReviewsContent,
        brandsContent,
        beforeAfterContent,
        teamContent,
        testimonialsContent,
        offersContent,
        whyChooseContent: whyBuyDirectContent,
        latestProjectsContent,
        educationalResourcesContent,
        educationalVideosContent,
        faqContent,
        ctaContent,
      }}
    />
  );
}

export const dynamic = "force-dynamic";