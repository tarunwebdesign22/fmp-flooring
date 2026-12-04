import { notFound } from "next/navigation";
import CommercialProjectDetailPage from "@/components/CommercialProjectDetailPage";
import { getResidentialProjectBySlug } from "@/data/residential-project-details";
import { getProjectBySlug } from "@/lib/strapi/project";

export const dynamic = "force-dynamic";

// 30782f9 project data (text + full photo set) wins; CMS-only detail rows are appended.
async function loadProject(slug) {
  const legacy = getResidentialProjectBySlug(slug);
  let cms = null;
  try {
    cms = await getProjectBySlug("residential", slug);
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
  const project = await loadProject(slug);
  if (!project) notFound();
  return <CommercialProjectDetailPage project={project} />;
}
