import { notFound } from "next/navigation";
import CloseoutProductDetailPage from "@/components/CloseoutProductDetailPage";
import { getCloseoutProductDetail } from "@/lib/strapi/closeout";

export const dynamic = "force-dynamic";

const defaultTestimonials = [
  {
    eyebrow: "Testimonials",
    title: "What Our Customers Say",
    backgroundImage: "/images/laminate-reviews.webp",
    items: [
      {
        quote:
          "A wide range of LVP vinyl plank flooring options on FMP Flooring LLC exceeded my expectations.",
        author: "Verified Customer",
      },
    ],
  },
];

const defaultCta = [
  {
    headlineWhite: "Get a Free",
    headlineTeal: "Flooring Quote",
    description: "Our team is ready to help you choose the right in-stock flooring for your project.",
    phone: "+1 9802521648",
    phoneHref: "tel:+19802521648",
    buttonText: "Get My Free Estimate",
    buttonHref: "/estimate",
    backgroundImage: "/images/lvp-banner.webp",
  },
];

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const detail = await getCloseoutProductDetail(slug);
  if (!detail) return { title: "Product | FMP Flooring" };
  const { product } = detail;
  return {
    title: product.seoTitle || `${product.name} | FMP Flooring`,
    description:
      product.seoDescription || product.specs || `Shop ${product.name} from FMP Flooring in-stock specials.`,
  };
}

export default async function CloseoutProductPage({ params }) {
  const { slug } = await params;
  const detail = await getCloseoutProductDetail(slug);
  if (!detail?.product) notFound();

  const { product } = detail;
  const testimonialsContent = product.testimonialsContent || defaultTestimonials;
  const ctaContent = product.ctaContent || defaultCta;

  return (
    <CloseoutProductDetailPage
      product={product}
      testimonialsContent={testimonialsContent}
      ctaContent={ctaContent}
    />
  );
}