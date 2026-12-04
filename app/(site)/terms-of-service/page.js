import LegalPageView from "@/components/LegalPageView";
import { getTermsOfUse, mergeLegal, termsFallback } from "@/lib/strapi/legal";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const cms = await getTermsOfUse();
  const page = mergeLegal(cms, termsFallback);
  return {
    title: page.seoTitle,
    description: page.seoDescription,
  };
}

export default async function TermsOfServicePage() {
  const cms = await getTermsOfUse();
  const page = mergeLegal(cms, termsFallback);
  return <LegalPageView page={page} documentTitle="Terms of Use" />;
}