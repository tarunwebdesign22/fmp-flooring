import { notFound } from "next/navigation";
import CommercialProjectDetailPage from "@/components/CommercialProjectDetailPage";
import { getProjectBySlug } from "@/lib/strapi/project";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug("commercial", slug);
  if (!project) {
    return { title: "Commercial Project | FMP Flooring" };
  }

  return {
    title:
      project.seoTitle || `${project.title} | Commercial Project | FMP Flooring`,
    description:
      project.seoDescription ||
      project.description ||
      `${project.title} commercial flooring project by FMP Flooring.`,
  };
}

export default async function CommercialProjectSlugPage({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug("commercial", slug);
  if (!project) notFound();
  return <CommercialProjectDetailPage project={project} />;
}