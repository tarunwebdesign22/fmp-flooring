import { notFound } from "next/navigation";
import { unstable_noStore as noStore } from "next/cache";
import ServicePageView from "@/components/ServicePageView";
import { getServicePage } from "@/lib/strapi/service-page";

export function createCmsServicePage(slug) {
  async function generateMetadata() {
    const page = await getServicePage(slug);
    if (!page) notFound();
    return {
      title: page.seoTitle || `${page.title} | FMP Flooring`,
      description: page.seoDescription || undefined,
    };
  }

  async function Page() {
    noStore();
    const page = await getServicePage(slug);
    if (!page) notFound();
    return <ServicePageView page={page} />;
  }

  return { generateMetadata, Page };
}