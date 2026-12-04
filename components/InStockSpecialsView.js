import { mergeFaqSection, mergeSectionList } from "@/lib/merge-legacy-lists";
import { inStockSpecialsFallback } from "@/data/in-stock-specials-fallback";
import CloseoutProductsSection from "@/components/CloseoutProductsSection";
import CtaSection from "@/components/CtaSection";
import FaqSection from "@/components/FaqSection";
import FederalMarquee from "@/components/FederalMarquee";
import FinanceBannerSection from "@/components/FinanceBannerSection";
import GoogleReviewsSection from "@/components/homev2/GoogleReviewsSection";
import ServicePageHero from "@/components/ServicePageHero";
import TestimonialsSection from "@/components/TestimonialsSection";

function PromoStrip({ promo }) {
  if (!promo) return null;
  return (
    <section className="bg-blue py-4 sm:py-5">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 px-6 text-center sm:flex-row sm:gap-3 sm:px-8 lg:px-10">
        <span className="text-lg" aria-hidden="true">
          {promo.emoji || "🎁"}
        </span>
        <p className="text-sm font-bold uppercase tracking-wide text-white sm:text-base">
          {promo.textBefore}{" "}
          <span className="text-[#fdbf3e]">{promo.textHighlight}</span>
        </p>
      </div>
    </section>
  );
}

export default function InStockSpecialsView({ page, collections, products }) {
  const faqContent = mergeFaqSection(page.faqContent, inStockSpecialsFallback.faqContent);
  const testimonialsContent = mergeSectionList(
    page.testimonialsContent,
    inStockSpecialsFallback.testimonialsContent,
    "items",
  );
  return (
    <main className="flex flex-1 flex-col">
      <ServicePageHero content={page.heroContent} />
      <FederalMarquee />
      <PromoStrip promo={page.promoStrip} />
      <CloseoutProductsSection collections={collections} products={products} />
      <FinanceBannerSection content={page.financeBannerContent} />
      <FaqSection content={faqContent} />
      <TestimonialsSection content={testimonialsContent} />
      <GoogleReviewsSection content={page.googleReviewsContent} />
      <FederalMarquee />
      <CtaSection content={page.ctaContent} />
    </main>
  );
}