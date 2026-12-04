import { strapiGet } from "./client";

function pick(obj, keys) {
  const out = {};
  for (const key of keys) {
    if (obj?.[key] !== undefined && obj?.[key] !== null) out[key] = obj[key];
  }
  return out;
}

function mapContact(data) {
  if (!data) return null;

  return {
    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,
    hero: data.hero ? pick(data.hero, ["eyebrow", "title", "description", "breadcrumbLabel"]) : null,
    details: data.details
      ? pick(data.details, ["title", "address", "phone", "phoneHref", "email"])
      : null,
    form: data.form ? pick(data.form, ["title", "description"]) : null,
  };
}

export async function getContactPage() {
  try {
    const json = await strapiGet("contact");
    return mapContact(json?.data);
  } catch (error) {
    console.error("[contact] Strapi unavailable", error);
    return null;
  }
}