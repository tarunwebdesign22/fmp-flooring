import { notFound } from "next/navigation";
import CommercialProjectDetailPage from "@/components/CommercialProjectDetailPage";
import { getCommercialProjectBySlug } from "@/data/commercial-project-details";
import { getProjectBySlug } from "@/lib/strapi/project";

export const dynamic = "force-dynamic";

// 30782f9 project data (text + full photo set) wins; CMS-only detail rows are appended.
async function loadProject(slug) {
  const legacy = getCommercialProjectBySlug(slug);
  let cms = null;
  try {
    cms = await getProjectBySlug("commercial", slug);
  } catch {
    cms = null;
  }
  if (!legacy) return cms;
  if (!cms) return legacy;
  const labels = new Set((legacy.details || []).map((d) => d.label));
  const extra = (cms.details || []).filter((d) => d?.label && d?.value && !labels.has(d.label));
  return { ...legacy, details: [...(legacy.details || []), ...extra] };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await loadProject(slug);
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
  const project = await loadProject(slug);
  if (!project) notFound();
  return <CommercialProjectDetailPage project={project} />;
}
