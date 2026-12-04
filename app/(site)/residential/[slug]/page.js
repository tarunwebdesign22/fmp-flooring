import { notFound } from "next/navigation";
import CommercialProjectDetailPage from "@/components/CommercialProjectDetailPage";
import { getProjectBySlug } from "@/lib/strapi/project";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug("residential", slug);
  if (!project) {
    return { title: "Residential Project | FMP Flooring" };
  }

  return {
    title:
      project.seoTitle || `${project.title} | Residential Project | FMP Flooring`,
    description:
      project.seoDescription ||
      project.description ||
      `${project.title} residential flooring project by FMP Flooring.`,
  };
}

export default async function ResidentialProjectSlugPage({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug("residential", slug);
  if (!project) notFound();
  return <CommercialProjectDetailPage project={project} />;
}