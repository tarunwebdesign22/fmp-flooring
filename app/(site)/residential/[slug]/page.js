import { notFound } from "next/navigation";
import CommercialProjectDetailPage from "@/components/CommercialProjectDetailPage";
import { getProjectDetail } from "@/lib/cms/pages";

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectDetail("residential", slug);
  if (!project) {
    return { title: "Residential Project | FMP Flooring" };
  }
  return {
    title: `${project.title} | Residential Project | FMP Flooring`,
    description:
      project.description ||
      `${project.title} residential flooring project by FMP Flooring.`,
  };
}

export default async function ResidentialProjectSlugPage({ params }) {
  const { slug } = await params;
  const project = await getProjectDetail("residential", slug);
  if (!project) notFound();
  return <CommercialProjectDetailPage project={project} />;
}
