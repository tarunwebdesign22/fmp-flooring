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
import { resolveLocalImage } from "@/lib/local-image";
import { mergeFaqSection, mergeSectionList } from "@/lib/merge-legacy-lists";
import { getServicePageFallback } from "@/lib/strapi/service-page-data";
import { mapFallbackToPage } from "@/lib/strapi/service-page";

const hasItems = (content, key = "items") => Boolean(content?.[0]?.[key]?.length);

function withImageFallbacks(page, legacy) {
  const pick = (list, index) => (list?.length ? list[index % list.length] : undefined);
  const out = { ...page };

  if (page.hero?.[0]?.slides) {
    out.hero = [
      {
        ...page.hero[0],
        slides: page.hero[0].slides.map((slide, i) => ({
          ...slide,
          backgroundImage: resolveLocalImage(
            slide.backgroundImage,
            pick(legacy.heroImages?.slides, i)?.backgroundImage,
          ),
        })),
      },
    ];
  }
  if (page.intro?.[0]?.images) {
    out.intro = [
      {
        ...page.intro[0],
        images: page.intro[0].images.map((img, i) => ({
          ...img,
          src: resolveLocalImage(img.src, pick(legacy.introImages?.images, i)?.src),
        })),
      },
    ];
  }
  if (page.benefits?.[0]) {
    out.benefits = [
      {
        ...page.benefits[0],
        backgroundImage: resolveLocalImage(
          page.benefits[0].backgroundImage,
          legacy.benefitsImages?.backgroundImage,
        ),
      },
    ];
  }
  if (page.tips?.[0]?.backgroundImage) {
    out.tips = [
      {
        ...page.tips[0],
        backgroundImage: resolveLocalImage(page.tips[0].backgroundImage, legacy.tipsImages?.backgroundImage),
      },
    ];
  }
  if (page.install?.[0]) {
    out.install = [
      { ...page.install[0], image: resolveLocalImage(page.install[0].image, legacy.installImages?.image) },
    ];
  }
  if (page.cta?.[0]?.backgroundImage) {
    out.cta = [
      { ...page.cta[0], backgroundImage: resolveLocalImage(page.cta[0].backgroundImage, legacy.ctaImages?.backgroundImage) },
    ];
  }
  if (page.offers?.[0]?.offers) {
    const legacyOffers = legacy.offersContent?.[0]?.offers;
    out.offers = [
      {
        ...page.offers[0],
        offers: page.offers[0].offers.map((offer, i) => ({
          ...offer,
          image: resolveLocalImage(offer.image, pick(legacyOffers, i)?.image),
        })),
      },
    ];
  }
  if (page.commercialProjects?.[0]?.items) {
    const legacyItems = legacy.commercialProjectsContent?.[0]?.items;
    out.commercialProjects = [
      {
        ...page.commercialProjects[0],
        items: page.commercialProjects[0].items.map((item, i) => ({
          ...item,
          image: resolveLocalImage(item.image, pick(legacyItems, i)?.image),
        })),
      },
    ];
  }
  return out;
}

export default function ServicePageView({ page: cmsPage }) {
  if (!cmsPage) return null;

  // Section set/order matches commit 30782f9. CMS content wins; where Strapi has no
  // data for a 30782f9 section, fall back to that commit's content.
  const legacy = servicePages30782f9Fallback[cmsPage.slug] || {};
  const page = withImageFallbacks(cmsPage, legacy);
  const seed = mapFallbackToPage(getServicePageFallback(cmsPage.slug));
  page.faq = mergeFaqSection(page.faq, seed?.faq);
  page.benefits = mergeSectionList(page.benefits, seed?.benefits, "items");
  page.highlights = mergeSectionList(page.highlights, seed?.highlights, "items");
  if (page.applications || seed?.applications) {
    page.applications = mergeSectionList(page.applications, seed?.applications, "items");
  }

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