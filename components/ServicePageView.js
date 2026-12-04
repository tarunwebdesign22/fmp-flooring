import CommercialProjectsSection from "@/components/CommercialProjectsSection";
import CtaSection from "@/components/CtaSection";
import FaqSection from "@/components/FaqSection";
import FederalMarquee from "@/components/FederalMarquee";
import FinanceBannerSection from "@/components/FinanceBannerSection";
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
import TestimonialsSection from "@/components/TestimonialsSection";
import { servicePages30782f9Fallback } from "@/data/service-pages-30782f9-fallback";

const hasItems = (content, key = "items") => Boolean(content?.[0]?.[key]?.length);

export default function ServicePageView({ page }) {
  if (!page) return null;

  // Section set/order matches commit 30782f9. CMS content wins; where Strapi has no
  // data for a 30782f9 section, fall back to that commit's content.
  const legacy = servicePages30782f9Fallback[page.slug] || {};

  const financeBannerContent =
    page.intro?.[0]?.offer != null
      ? [
          {
            ...(legacy.financeBannerContent?.[0] || {}),
            backgroundImage:
              page.benefits?.[0]?.backgroundImage ||
              legacy.financeBannerContent?.[0]?.backgroundImage ||
              "/images/finance-banner-001.webp",
            offer: page.intro[0].offer,
          },
        ]
      : legacy.financeBannerContent || null;

  const testimonialsContent = page.install?.[0]?.testimonial
    ? [
        {
          ...(legacy.testimonialsContent?.[0] || {}),
          items: [
            {
              quote: page.install[0].testimonial,
              author: page.install[0].testimonialAuthor,
            },
          ],
        },
      ]
    : legacy.testimonialsContent || null;

  const offersContent = hasItems(page.offers, "offers") ? page.offers : legacy.offersContent || null;

  const commercialProjectsContent = hasItems(page.commercialProjects)
    ? page.commercialProjects
    : legacy.commercialProjectsContent || null;

  return (
    <main className="flex flex-1 flex-col">
      {page.hero ? <ServicePageHero content={page.hero} /> : null}
      <FederalMarquee />
      {page.intro ? <ServiceIntroSection content={page.intro} /> : null}
      {financeBannerContent ? <FinanceBannerSection content={financeBannerContent} /> : null}
      {page.benefits ? <ServiceBenefitsSection content={page.benefits} /> : null}
      {page.highlights ? <ServiceHighlightsStrip content={page.highlights} /> : null}
      {offersContent ? <OffersSliderSection content={offersContent} /> : null}
      {page.tips ? <ServiceTipsSection content={page.tips} /> : null}
      {page.applications ? <ServiceApplicationsSection content={page.applications} /> : null}
      {page.compare ? <ServiceCompareSection content={page.compare} /> : null}
      {page.install ? <ServiceInstallSection content={page.install} /> : null}
      {commercialProjectsContent ? (
        <CommercialProjectsSection content={commercialProjectsContent} />
      ) : null}
      {testimonialsContent ? <TestimonialsSection content={testimonialsContent} /> : null}
      {page.faq ? <FaqSection content={page.faq} /> : null}
      <FederalMarquee />
      {page.cta ? <CtaSection content={page.cta} /> : null}
    </main>
  );
}