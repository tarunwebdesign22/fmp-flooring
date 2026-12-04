import { notFound } from "next/navigation";
import CommercialProjectDetailPage from "@/components/CommercialProjectDetailPage";
import { getProjectDetail } from "@/lib/cms/pages";

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectDetail("commercial", slug);
  if (!project) {
    return { title: "Commercial Project | FMP Flooring" };
  }
  return {
    title: `${project.title} | Commercial Project | FMP Flooring`,
    description:
      project.description ||
      `${project.title} commercial flooring project by FMP Flooring.`,
  };
}

export default async function CommercialProjectSlugPage({ params }) {
  const { slug } = await params;
  const project = await getProjectDetail("commercial", slug);
  if (!project) notFound();
  return <CommercialProjectDetailPage project={project} />;
}
