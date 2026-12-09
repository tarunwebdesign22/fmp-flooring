import JsonLd from "@/components/JsonLd";
import { withCanonical } from "@/lib/site";
import pageSchema from "@/lib/seo/schema/broadloom-carpet.json";
import CommercialProjectsSection from "@/components/CommercialProjectsSection";
import CtaSection from "@/components/CtaSection";
import FaqSection from "@/components/FaqSection";
import FederalMarquee from "@/components/FederalMarquee";
import FinanceBannerSection from "@/components/FinanceBannerSection";
import MailingListSection from "@/components/MailingListSection";
import OffersSliderSection from "@/components/OffersSliderSection";
import {
  ServiceBenefitsSection,
  ServiceHighlightsStrip,
  ServiceIntroSection,
} from "@/components/ServiceFlooringSections";
import ServicePageHero from "@/components/ServicePageHero";
import {
  ServiceApplicationsSection,
  ServiceCompareSection,
  ServiceInstallSection,
  ServiceTipsSection,
} from "@/components/ServicePageSections";
import HowWeManageProjectsSection from "@/components/homev2/HowWeManageProjectsSection";
import TestimonialsSection from "@/components/TestimonialsSection";

import { getServiceContent } from "@/lib/cms/pages";
// const mailingListContent = [
//   {
//     lineOne: "Join Our Mailing List Today &",
//     highlight: "GET $99 OFF",
//     lineTwo: "Your Next Install!",
//     placeholder: "Email*",
//     buttonText: "Subscribe",
//     successMessage: "Thanks for subscribing! Check your inbox soon.",
//   },
// ];

export const revalidate = 300;

async function baseGenerateMetadata() {
  const { metadata } = await getServiceContent("broadloom-carpet");
  return metadata;
}

async function CarpetBroadloomPage() {
  const { heroContent, introContent, simpleProcessContent, financeBannerContent, benefitsContent, highlightsContent, tipsContent, applicationsContent, compareContent, installContent, testimonialsContent, faqContent, offersContent, commercialProjectsContent, ctaContent } = await getServiceContent("broadloom-carpet");
  return (
    <main className="flex flex-1 flex-col">
      <ServicePageHero content={heroContent} />
      <FederalMarquee />
      <ServiceIntroSection content={introContent} />
      {/* <MailingListSection content={mailingListContent} /> */}
      {/* <HowWeManageProjectsSection content={simpleProcessContent} /> */}
      <FinanceBannerSection content={financeBannerContent} />
      <ServiceBenefitsSection content={benefitsContent} />
      <ServiceHighlightsStrip content={highlightsContent} />
      <OffersSliderSection content={offersContent} />
      <ServiceTipsSection content={tipsContent} />
      <ServiceApplicationsSection content={applicationsContent} />
      <ServiceCompareSection content={compareContent} />
      <ServiceInstallSection content={installContent} />
      <CommercialProjectsSection content={commercialProjectsContent} />
      <TestimonialsSection content={testimonialsContent} />
      <FaqSection content={faqContent} />
      <FederalMarquee />
      <CtaSection content={ctaContent} />
    </main>
  );
}

/* FS-13: self-referencing canonical (SITE_URL) */
export async function generateMetadata(props) {
  return withCanonical(await baseGenerateMetadata(props), "/broadloom-carpet");
}

/* FS-13: JSON-LD from the SEO doc (lib/seo/schema/broadloom-carpet.json) */
export default function CarpetBroadloomPageWithSchema(props) {
  return (
    <>
      <JsonLd data={pageSchema} />
      <CarpetBroadloomPage {...props} />
    </>
  );
}
