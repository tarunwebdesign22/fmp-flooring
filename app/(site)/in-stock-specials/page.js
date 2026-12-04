import CloseoutProductsSection from "@/components/CloseoutProductsSection";
import CtaSection from "@/components/CtaSection";
import FaqSection from "@/components/FaqSection";
import FederalMarquee from "@/components/FederalMarquee";
import FinanceBannerSection from "@/components/FinanceBannerSection";
import GoogleReviewsSection from "@/components/homev2/GoogleReviewsSection";
import ServicePageHero from "@/components/ServicePageHero";
import TestimonialsSection from "@/components/TestimonialsSection";
import { getInStockContent } from "@/lib/cms/pages";
import { getCloseoutCatalog } from "@/lib/strapi/closeout";

export const revalidate = 300;

export async function generateMetadata() {
  const { metadata } = await getInStockContent();
  return metadata;
}

function PromoStrip({ promo }) {
  if (!promo) return null;
  return (
    <section className="bg-blue py-4 sm:py-5">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 px-6 text-center sm:flex-row sm:gap-3 sm:px-8 lg:px-10">
        <span className="text-lg" aria-hidden="true">
          {promo.emoji}
        </span>
        <p className="text-sm font-bold uppercase tracking-wide text-white sm:text-base">
          {promo.textBefore}{" "}
          <span className="text-[#fdbf3e]">{promo.textHighlight}</span>
        </p>
      </div>
    </section>
  );
}

export default async function InStockSpecialsPage() {
  const [
    {
      heroContent,
      promoStripContent,
      financeBannerContent,
      faqContent,
      testimonialsContent,
      googleReviewsContent,
      ctaContent,
    },
    catalog,
  ] = await Promise.all([getInStockContent(), getCloseoutCatalog()]);

  return (
    <main className="flex flex-1 flex-col">
      <ServicePageHero content={heroContent} />
      <FederalMarquee />
      <PromoStrip promo={promoStripContent[0]} />
      <CloseoutProductsSection collections={catalog.collections} products={catalog.products} />
      <FinanceBannerSection content={financeBannerContent} />
      <FaqSection content={faqContent} />
      <TestimonialsSection content={testimonialsContent} />
      <GoogleReviewsSection content={googleReviewsContent} />
      <FederalMarquee />
      <CtaSection content={ctaContent} />
    </main>
  );
}
