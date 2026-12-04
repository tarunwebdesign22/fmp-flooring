import { notFound } from "next/navigation";
import CloseoutProductDetailPage from "@/components/CloseoutProductDetailPage";
import { getCloseoutProductDetail } from "@/lib/strapi/closeout";
import rotationPage from "@/data/pages/flooring-rotation";

export const dynamic = "force-dynamic";

const slug = "rotation";

const testimonialsContent = [
  {
    eyebrow: "Testimonials",
    title: "What Our Customers Say",
    backgroundImage: "/images/laminate-reviews.webp",
    items: [
      {
        quote:
          "A wide range of LVP vinyl plank flooring options on FMP Flooring LLC exceeded my expectations. I could easily find the perfect flooring for my home. I was able to make informed decisions through the detailed product information and reviews on their website.",
        author: "Verified Customer",
      },
      {
        quote:
          "I am more than happy to express that my new waterproof vinyl plank flooring amazingly transformed my space. I can't thank FMP Flooring LLC enough for offering such a versatile and unparalleled collection of luxury vinyl plank flooring.",
        author: "Verified Customer",
      },
      {
        quote:
          "Unable to find the best luxury vinyl plank flooring options for your space? I was too, unless FMP Flooring LLC impressed me with a variety of waterproof vinyl flooring. The quality they offer cannot be matched.",
        author: "Verified Customer",
      },
    ],
  },
];

const ctaContent = [
  {
    headlineWhite: "Get a Free",
    headlineTeal: "Luxury Vinyl Plank Flooring Quote",
    description:
      "Upgrade your space with beautiful, durable luxury vinyl plank flooring. Whether you need waterproof LVP for your home or commercial luxury vinyl plank, our team is ready to help.",
    phone: "+1 9802521648",
    phoneHref: "tel:+19802521648",
    buttonText: "Get My Free Estimate",
    buttonHref: "/estimate",
    backgroundImage: "/images/lvp-banner.webp",
  },
];

export async function generateMetadata() {
  const detail = await getCloseoutProductDetail(slug);
  const product = detail?.product || {};
  // 30782f9 title/description unless Strapi detailContent sets seoTitle/seoDescription.
  return {
    title: product.seoTitle || rotationPage.metadata.title,
    description: product.seoDescription || rotationPage.metadata.description,
  };
}

export default async function RotationProductPage() {
  const detail = await getCloseoutProductDetail(slug);
  if (!detail?.product) notFound();
  const { product } = detail;
  return (
    <CloseoutProductDetailPage
      product={product}
      testimonialsContent={product.testimonialsContent || testimonialsContent}
      ctaContent={product.ctaContent || ctaContent}
    />
  );
}