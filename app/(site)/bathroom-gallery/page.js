import JsonLd from "@/components/JsonLd";
import { withCanonical } from "@/lib/site";
import pageSchema from "@/lib/seo/schema/bathroom-gallery.json";
import Link from "next/link";
import BathroomGallery from "@/components/BathroomGallery";
import QuoteCtaSection from "@/components/homev2/QuoteCtaSection";
import { getBathroomPage } from "@/lib/strapi/bathroom-page";

export const dynamic = "force-dynamic";

async function baseGenerateMetadata() {
  const page = await getBathroomPage("bathroom-gallery");
  return {
    title: page.seoTitle || "Bathroom Gallery | FMP Flooring",
    description: page.seoDescription,
  };
}

async function BathroomGalleryPage() {
  const { content } = await getBathroomPage("bathroom-gallery");
  const hero = content?.hero || {};
  const quoteCtaContent = content?.quoteCta
    ? [content.quoteCta]
    : [
        {
          eyebrow: "Bathroom Remodeling",
          title: "Ready to Remodel Your Bathroom?",
          description:
            "From custom tile showers to complete bathroom renovations, our team delivers quality craftsmanship and a stress-free experience.",
          buttonText: "Request a Free Estimate",
          buttonHref: "/contact-us",
        },
      ];

  return (
    <main className="flex flex-1 flex-col bg-white">
      <section className="relative isolate overflow-hidden bg-blue py-14 text-white sm:py-16 lg:py-[70px]">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(42,188,175,0.22),transparent_46%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#fdbf3e]">
            {hero.eyebrow || "Bathroom Remodeling"}
          </p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
            {hero.title || "Bathroom Gallery"}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-white/90 sm:text-lg">
            {hero.description ||
              "Explore our completed bathroom remodeling projects and see the quality, detail, and craftsmanship we bring to every space."}
          </p>
          <nav aria-label="Breadcrumb" className="mt-6 text-sm text-white/70">
            <Link href="/" className="transition-colors hover:text-[#fdbf3e]">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            {hero.breadcrumbParentHref ? (
              <Link href={hero.breadcrumbParentHref} className="transition-colors hover:text-[#fdbf3e]">
                {hero.breadcrumbParentLabel || "Custom Bathroom Remodel"}
              </Link>
            ) : (
              <Link href="/custom-bathroom-remodel" className="transition-colors hover:text-[#fdbf3e]">
                Custom Bathroom Remodel
              </Link>
            )}
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-white">{hero.breadcrumbCurrent || "Bathroom Gallery"}</span>
          </nav>
        </div>
      </section>

      <BathroomGallery images={content?.galleryImages} />

      <div className="pb-10 sm:pb-14">
        <QuoteCtaSection content={quoteCtaContent} />
      </div>
    </main>
  );
}

/* FS-13: self-referencing canonical (SITE_URL) */
export async function generateMetadata(props) {
  return withCanonical(await baseGenerateMetadata(props), "/bathroom-gallery");
}

/* FS-13: JSON-LD from the SEO doc (lib/seo/schema/bathroom-gallery.json) */
export default function BathroomGalleryPageWithSchema(props) {
  return (
    <>
      <JsonLd data={pageSchema} />
      <BathroomGalleryPage {...props} />
    </>
  );
}
