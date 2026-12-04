import CustomBathroomRemodelView from "@/components/bathroom/CustomBathroomRemodelView";
import { getBathroomPage } from "@/lib/strapi/bathroom-page";
import { bathroomPagesFallback } from "@/data/bathroom-pages-fallback";

export const dynamic = "force-dynamic";

const defaultMetadata = {
  title: bathroomPagesFallback.custom.seoTitle,
  description: bathroomPagesFallback.custom.seoDescription,
};

export async function generateMetadata() {
  const page = await getBathroomPage("custom-bathroom-remodel");
  return {
    title: page.seoTitle || defaultMetadata.title,
    description: page.seoDescription || defaultMetadata.description,
  };
}

export default async function CustomBathroomRemodelPage() {
  const { content } = await getBathroomPage("custom-bathroom-remodel");
  return <CustomBathroomRemodelView content={content} />;
}