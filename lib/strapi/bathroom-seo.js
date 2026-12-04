import { getBathroomPage } from "./bathroom-page";

export async function getBathroomPageSeo(routeSlug) {
  const page = await getBathroomPage(routeSlug);
  return {
    seoTitle: page.seoTitle,
    seoDescription: page.seoDescription,
    content: page.content,
  };
}