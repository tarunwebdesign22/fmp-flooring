import AreasWeServeSection from "@/components/AreasWeServeSection";
import Footer from "@/components/homev2/Footer";
import Header from "@/components/homev2/Header";

export const dynamic = "force-dynamic";

export default function SiteLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <AreasWeServeSection />
      <Footer />
    </>
  );
}
