import AreasWeServeSection from "@/components/AreasWeServeSection";
import Footer from "@/components/homev2/Footer";
import Header from "@/components/homev2/Header";
import { getSiteSettings } from "@/lib/strapi/site-settings";

export const dynamic = "force-dynamic";

// Drop empty CMS values so AreasWeServeSection keeps its 30782f9 defaults for them.
function nonEmpty(obj) {
  return Object.fromEntries(
    Object.entries(obj || {}).filter(([, value]) => value !== undefined && value !== null && value !== ""),
  );
}

export default async function SiteLayout({ children }) {
  const settings = await getSiteSettings();

  return (
    <>
      <Header logoSrc={settings?.header?.logo} />
      {children}
      <AreasWeServeSection {...nonEmpty(settings?.areasWeServe)} />
      <Footer settings={settings?.footer} />
    </>
  );
}