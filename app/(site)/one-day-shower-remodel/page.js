import OneDayShowerRemodelView from "@/components/bathroom/OneDayShowerRemodelView";
import { getBathroomPage } from "@/lib/strapi/bathroom-page";
import { bathroomPagesFallback } from "@/data/bathroom-pages-fallback";

export const dynamic = "force-dynamic";

const defaultMetadata = {
  title: bathroomPagesFallback.oneDay.seoTitle,
  description: bathroomPagesFallback.oneDay.seoDescription,
};

export async function generateMetadata() {
  const page = await getBathroomPage("one-day-shower-remodel");
  return {
    title: page.seoTitle || defaultMetadata.title,
    description: page.seoDescription || defaultMetadata.description,
  };
}

export default async function OneDayShowerRemodelPage() {
  const { content } = await getBathroomPage("one-day-shower-remodel");
  return <OneDayShowerRemodelView content={content} />;
}