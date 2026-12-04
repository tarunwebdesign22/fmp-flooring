import EducationalVideosSection from "@/components/homev2/EducationalVideosSection";
import { getEducationalVideosContent } from "@/lib/strapi/educational-videos";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const content = await getEducationalVideosContent();
  const section = content[0] || {};
  return {
    title: "Educational Videos | FMP Flooring",
    description:
      section.description ||
      "Watch short flooring tips, product education, and installation insights from FMP Flooring.",
  };
}

export default async function EducationalVideosPage() {
  const educationalVideosContent = await getEducationalVideosContent();
  return (
    <main className="flex flex-1 flex-col">
      <EducationalVideosSection content={educationalVideosContent} />
    </main>
  );
}