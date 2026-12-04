import { strapiGet } from "./client";
import { textItems, textValue } from "./helpers";

function mapAreas(areasWeServe) {
  if (!areasWeServe) return null;
  const areas = (areasWeServe.areas || [])
    .map((area) => {
      if (typeof area === "string") return { name: area, zips: [] };
      const name = area.name || textValue(area);
      if (!name) return null;
      const zips = area.zips ? textItems(area.zips) : [];
      return { name, zips };
    })
    .filter(Boolean);
  return {
    eyebrow: areasWeServe.eyebrow,
    title: areasWeServe.title,
    description: areasWeServe.description,
    backgroundImage: areasWeServe.backgroundImage,
    areas: areas.length ? areas : undefined,
  };
}

function mapFooter(footer) {
  if (!footer) return null;
  return {
    logo: footer.logo,
    blurb: footer.blurb,
    facebookUrl: footer.facebookUrl,
    instagramUrl: footer.instagramUrl,
    youtubeUrl: footer.youtubeUrl,
    address: footer.address,
    phone: footer.phone,
    phoneHref: footer.phoneHref,
    email: footer.email,
    serviceLinks: footer.serviceLinks,
    usefulLinks: footer.usefulLinks,
    proSolutionsLinks: footer.proSolutionsLinks,
    certifications: footer.certifications,
    copyrightName: footer.copyrightName,
    developerName: footer.developerName,
    developerHref: footer.developerHref,
  };
}

function mapNavLinks(links) {
  return (links || [])
    .map((link) => ({
      label: link.label,
      href: link.href,
      square: link.square,
    }))
    .filter((link) => link.label && link.href);
}

function mapHeader(header) {
  if (!header) return null;
  return {
    logo: header.logo,
    ctaLabel: header.ctaLabel,
    ctaHref: header.ctaHref,
    primaryLinks: mapNavLinks(header.primaryLinks),
    resourceLinks: mapNavLinks(header.resourceLinks),
  };
}

export async function getSiteSettings() {
  try {
    const json = await strapiGet("site-setting");
    const data = json?.data;
    if (!data) return null;
    return {
      header: mapHeader(data.header),
      footer: mapFooter(data.footer),
      areasWeServe: mapAreas(data.areasWeServe),
    };
  } catch (error) {
    console.error("[site-setting] Strapi unavailable", error);
    return null;
  }
}