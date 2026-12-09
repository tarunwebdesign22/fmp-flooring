import JsonLd from "@/components/JsonLd";
import { withCanonical } from "@/lib/site";
import pageSchema from "@/lib/seo/schema/custom-bathroom-remodel.json";
import CustomBathroomRemodelView from "@/components/bathroom/CustomBathroomRemodelView";
import { getBathroomPage } from "@/lib/strapi/bathroom-page";
import { bathroomPagesFallback } from "@/data/bathroom-pages-fallback";

export const dynamic = "force-dynamic";

const defaultMetadata = {
  title: bathroomPagesFallback.custom.seoTitle,
  description: bathroomPagesFallback.custom.seoDescription,
};

async function baseGenerateMetadata() {
  const page = await getBathroomPage("custom-bathroom-remodel");
  return {
    title: page.seoTitle || defaultMetadata.title,
    description: page.seoDescription || defaultMetadata.description,
  };
}

async function CustomBathroomRemodelPage() {
  const { content } = await getBathroomPage("custom-bathroom-remodel");
  return <CustomBathroomRemodelView content={content} />;
}

/* FS-13: self-referencing canonical (SITE_URL) */
export async function generateMetadata(props) {
  return withCanonical(await baseGenerateMetadata(props), "/custom-bathroom-remodel");
}

/* FS-13: JSON-LD from the SEO doc (lib/seo/schema/custom-bathroom-remodel.json) */
export default function CustomBathroomRemodelPageWithSchema(props) {
  return (
    <>
      <JsonLd data={pageSchema} />
      <CustomBathroomRemodelPage {...props} />
    </>
  );
}
