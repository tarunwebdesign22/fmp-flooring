import { strapiGet } from "./client";
import { textItems } from "./helpers";

function mapGoogleReviews(block) {
  if (!block) return null;
  return [
    {
      eyebrow: block.eyebrow,
      title: block.title,
      rating: block.rating,
      reviewCount: block.reviewCount,
      description: block.description,
      viewAllHref: block.viewAllHref,
      writeReviewHref: block.writeReviewHref,
      reviews: (block.reviews || []).map((r) => ({
        author: r.author,
        date: r.date,
        rating: r.rating,
        avatarColor: r.avatarColor,
        text: r.text,
      })),
    },
  ];
}

export async function getGoogleReviewsContent() {
  try {
    const json = await strapiGet("in-stock-specials-page?populate[googleReviews][populate][reviews]=*");
    const block = json?.data?.googleReviews;
    const mapped = mapGoogleReviews(block);
    if (mapped?.length) return mapped;
  } catch (error) {
    console.error("[google-reviews]", error);
  }
  return null;
}

export function mapMarqueeItems(items) {
  return textItems(items);
}