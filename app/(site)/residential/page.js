import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { withCanonical } from "@/lib/site";
import { residentialSchema, RESIDENTIAL_PATH } from "@/lib/seo/residential";
import ResidentialProjectsGallery from "@/components/ResidentialProjectsGallery";
import QuoteCtaSection from "@/components/homev2/QuoteCtaSection";

import { getListingContent, getProjectCards } from "@/lib/cms/pages";
export const revalidate = 300;

async function baseGenerateMetadata() {
  const { metadata } = await getListingContent("residential");
  return metadata;
}

async function ResidentialProjectsPage() {
  const [{ heroContent, galleryIntroContent, quoteCtaContent }, projects] = await Promise.all([
    getListingContent("residential"),
    getProjectCards("residential"),
  ]);
  const hero = heroContent[0] || {};
  return (
    <main className="flex flex-1 flex-col bg-white">
      <section className="relative isolate overflow-hidden bg-blue py-14 text-white sm:py-16 lg:py-[70px]">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(42,188,175,0.22),transparent_46%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#fdbf3e]">
            {hero.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-white/90 sm:text-lg">
            {hero.description}
          </p>
          <nav aria-label="Breadcrumb" className="mt-6 text-sm text-white/70">
            <Link href="/" className="transition-colors hover:text-[#fdbf3e]">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-white">{hero.breadcrumbLabel}</span>
          </nav>
        </div>
      </section>

      <ResidentialProjectsGallery projects={projects} intro={galleryIntroContent[0]} />

      <div className="pb-10 sm:pb-14">
        <QuoteCtaSection content={quoteCtaContent} />
      </div>
    </main>
  );
}

/* FS-15: self-referencing canonical (SITE_URL, no trailing slash). Pagination is client-side, so every view keeps /residential. */
export async function generateMetadata(props) {
  return withCanonical(await baseGenerateMetadata(props), RESIDENTIAL_PATH);
}

/* FS-15: CollectionPage + ItemList (all listed projects) and BreadcrumbList, generated from the project data */
export default async function ResidentialProjectsPageWithSchema(props) {
  const projects = await getProjectCards("residential");
  const { collection, breadcrumb } = residentialSchema(projects);
  return (
    <>
      <JsonLd data={collection} />
      <JsonLd data={breadcrumb} />
      <ResidentialProjectsPage {...props} />
    </>
  );
}
