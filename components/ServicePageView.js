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
  ServiceProcessIntroSection,
  ServiceTipsSection,
} from "@/components/ServicePageSections";
import TestimonialsSection from "@/components/TestimonialsSection";

export default function ServicePageView({ page }) {
  if (!page) return null;

  const financeBannerContent =
    page.intro?.[0]?.offer != null
      ? [
          {
            backgroundImage: page.benefits?.[0]?.backgroundImage || "/images/finance-banner-001.webp",
            offer: page.intro[0].offer,
          },
        ]
      : null;

  const testimonialsContent = page.install?.[0]?.testimonial
    ? [
        {
          quote: page.install[0].testimonial,
          author: page.install[0].testimonialAuthor,
        },
      ]
    : null;

  return (
    <main className="flex flex-1 flex-col">
      {page.hero ? <ServicePageHero content={page.hero} /> : null}
      <FederalMarquee />
      {page.intro ? <ServiceIntroSection content={page.intro} /> : null}
      {financeBannerContent ? <FinanceBannerSection content={financeBannerContent} /> : null}
      {page.benefits ? <ServiceBenefitsSection content={page.benefits} /> : null}
      {page.highlights ? <ServiceHighlightsStrip content={page.highlights} /> : null}
      {page.process ? <ServiceProcessIntroSection content={page.process} /> : null}
      {page.offers ? <OffersSliderSection content={page.offers} /> : null}
      {page.tips ? <ServiceTipsSection content={page.tips} /> : null}
      {page.applications ? <ServiceApplicationsSection content={page.applications} /> : null}
      {page.compare ? <ServiceCompareSection content={page.compare} /> : null}
      {page.install ? <ServiceInstallSection content={page.install} /> : null}
      {page.commercialProjects ? (
        <CommercialProjectsSection content={page.commercialProjects} />
      ) : null}
      {testimonialsContent ? <TestimonialsSection content={testimonialsContent} /> : null}
      {page.faq ? <FaqSection content={page.faq} /> : null}
      <FederalMarquee />
      {page.cta ? <CtaSection content={page.cta} /> : null}
    </main>
  );
}