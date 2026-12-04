import LegalPageView from "@/components/LegalPageView";
import {
  getPrivacyPolicy,
  mergeLegal,
  privacyFallback,
} from "@/lib/strapi/legal";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const cms = await getPrivacyPolicy();
  const page = mergeLegal(cms, privacyFallback);
  return {
    title: page.seoTitle,
    description: page.seoDescription,
  };
}

export default async function PrivacyPolicyPage() {
  const cms = await getPrivacyPolicy();
  const page = mergeLegal(cms, privacyFallback);
  return <LegalPageView page={page} documentTitle="Privacy Policy" />;
}