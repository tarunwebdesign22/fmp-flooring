import JsonLd from "@/components/JsonLd";
import { withCanonical } from "@/lib/site";
import pageSchema from "@/lib/seo/schema/educational-videos.json";
import EducationalVideosSection from "@/components/homev2/EducationalVideosSection";

import { getVideosContent } from "@/lib/cms/pages";
export const revalidate = 300;

async function baseGenerateMetadata() {
  const { metadata } = await getVideosContent();
  return metadata;
}

async function EducationalVideosPage() {
  const { educationalVideosContent } = await getVideosContent();
  return (
    <main className="flex flex-1 flex-col">
      <EducationalVideosSection content={educationalVideosContent} />
    </main>
  );
}

/* FS-13: self-referencing canonical (SITE_URL) */
export async function generateMetadata(props) {
  return withCanonical(await baseGenerateMetadata(props), "/educational-videos");
}

/* FS-13: JSON-LD from the SEO doc (lib/seo/schema/educational-videos.json) */
export default function EducationalVideosPageWithSchema(props) {
  return (
    <>
      <JsonLd data={pageSchema} />
      <EducationalVideosPage {...props} />
    </>
  );
}
