import InStockSpecialsView from "@/components/InStockSpecialsView";
import { getCloseoutCatalog } from "@/lib/strapi/closeout";
import { getInStockSpecialsPage } from "@/lib/strapi/in-stock-specials";

export async function generateMetadata() {
  const page = await getInStockSpecialsPage();
  return {
    title: page.seoTitle,
    description: page.seoDescription,
  };
}

export default async function InStockSpecialsPage() {
  const [page, catalog] = await Promise.all([getInStockSpecialsPage(), getCloseoutCatalog()]);
  return (
    <InStockSpecialsView
      page={page}
      collections={catalog.collections}
      products={catalog.products}
    />
  );
}

export const dynamic = "force-dynamic";