import EducationalVideosSection from "@/components/homev2/EducationalVideosSection";

import { getVideosContent } from "@/lib/cms/pages";
export const revalidate = 300;

export async function generateMetadata() {
  const { metadata } = await getVideosContent();
  return metadata;
}

export default async function EducationalVideosPage() {
  const { educationalVideosContent } = await getVideosContent();
  return (
    <main className="flex flex-1 flex-col">
      <EducationalVideosSection content={educationalVideosContent} />
    </main>
  );
}
