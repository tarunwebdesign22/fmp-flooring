import JsonLd from "@/components/JsonLd";
import { withCanonical } from "@/lib/site";
import pageSchema from "@/lib/seo/schema/one-day-shower-remodel.json";
import OneDayShowerRemodelView from "@/components/bathroom/OneDayShowerRemodelView";
import { getBathroomPage } from "@/lib/strapi/bathroom-page";
import { bathroomPagesFallback } from "@/data/bathroom-pages-fallback";

export const dynamic = "force-dynamic";

const defaultMetadata = {
  title: bathroomPagesFallback.oneDay.seoTitle,
  description: bathroomPagesFallback.oneDay.seoDescription,
};

async function baseGenerateMetadata() {
  const page = await getBathroomPage("one-day-shower-remodel");
  return {
    title: page.seoTitle || defaultMetadata.title,
    description: page.seoDescription || defaultMetadata.description,
  };
}

async function OneDayShowerRemodelPage() {
  const { content } = await getBathroomPage("one-day-shower-remodel");
  return <OneDayShowerRemodelView content={content} />;
}

/* FS-13: self-referencing canonical (SITE_URL) */
export async function generateMetadata(props) {
  return withCanonical(await baseGenerateMetadata(props), "/one-day-shower-remodel");
}

/* FS-13: JSON-LD from the SEO doc (lib/seo/schema/one-day-shower-remodel.json) */
export default function OneDayShowerRemodelPageWithSchema(props) {
  return (
    <>
      <JsonLd data={pageSchema} />
      <OneDayShowerRemodelPage {...props} />
    </>
  );
}
