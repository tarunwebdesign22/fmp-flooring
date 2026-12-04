import AreasWeServeSection from "@/components/AreasWeServeSection";
import Footer from "@/components/homev2/Footer";
import Header from "@/components/homev2/Header";
import { getSiteSettings } from "@/lib/strapi/site-settings";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }) {
  const settings = await getSiteSettings();

  return (
    <>
      <Header
        logoSrc={settings?.header?.logo}
        ctaLabel={settings?.header?.ctaLabel}
        ctaHref={settings?.header?.ctaHref}
        primaryLinks={settings?.header?.primaryLinks}
        resourceLinks={settings?.header?.resourceLinks}
      />
      {children}
      <AreasWeServeSection {...(settings?.areasWeServe || {})} />
      <Footer settings={settings?.footer} />
    </>
  );
}