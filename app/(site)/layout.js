import AreasWeServeSection from "@/components/AreasWeServeSection";
import Footer from "@/components/homev2/Footer";
import Header from "@/components/homev2/Header";
import { getSiteLayout } from "@/lib/cms/pages";

export default async function SiteLayout({ children }) {
  const { header, footer, areas } = await getSiteLayout();
  return (
    <>
      <Header {...header} />
      {children}
      <AreasWeServeSection {...areas} />
      <Footer settings={footer} />
    </>
  );
}
