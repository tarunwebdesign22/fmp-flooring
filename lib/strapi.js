const STRAPI_URL = (process.env.STRAPI_URL || "http://127.0.0.1:1337").replace(/\/$/, "");

async function fetchStrapi(path) {
  const response = await fetch(`${STRAPI_URL}${path}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Strapi request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Old WordPress media (https://fmpflooring.com/wp-content/uploads/...) now 404s.
// Strapi has uploaded copies for every post/block, so only use legacy URLs as a last
// resort and never point at wp-content.
export function isLegacyWpUrl(url) {
  return typeof url === "string" && /\/wp-content\/uploads\//.test(url);
}

function getImageUrl(post) {
  const media = post.featuredImage;
  const image = Array.isArray(media) ? media[0] : media;
  const url =
    image?.url ||
    image?.data?.attributes?.url ||
    (isLegacyWpUrl(post.legacyImageUrl) ? null : post.legacyImageUrl) ||
    null;

  if (!url) return "/images/Hero-Image.jpg";
  return url.startsWith("http") ? url : `${STRAPI_URL}${url}`;
}

function formatBlogPost(post) {
  const date = post.publishedOn || post.publishedAt || "";
  const dateLabel = date
    ? new Date(`${date.slice(0, 10)}T00:00:00`).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "";

  return {
    ...post,
    href: `/blog/${post.slug}`,
    image: getImageUrl(post),
    date: date.slice(0, 10),
    dateLabel,
  };
}

export async function getPublishedBlogPosts() {
  const allPosts = [];
  let page = 1;
  let pageCount = 1;

  do {
    const params = new URLSearchParams({
      "pagination[page]": String(page),
      "pagination[pageSize]": "200",
      populate: "*",
      sort: "publishedOn:desc",
    });

    const result = await fetchStrapi(`/api/blog-posts?${params.toString()}`);
    allPosts.push(...(result.data || []));
    pageCount = result.meta?.pagination?.pageCount || 1;
    page += 1;
  } while (page <= pageCount);

  return allPosts.map(formatBlogPost);
}

export async function getBlogPostBySlug(slug) {
  const params = new URLSearchParams({
    "filters[slug][$eq]": slug,
    populate: "*",
  });

  const result = await fetchStrapi(`/api/blog-posts?${params.toString()}`);
  const post = result.data?.[0];

  return post ? formatBlogPost(post) : null;
}

export { STRAPI_URL };
