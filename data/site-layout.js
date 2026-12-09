/* 30782f9 header, footer and service-area content. Built-in fallback for the site layout;
   seeded into Strapi site-setting.layoutContent by fmp-cms scripts/seed-30782f9. */
import {
  defaultFlooringNavChildren,
  defaultResourceNavChildren,
  staticHeaderMenuSections,
} from "@/lib/header-menu-fallback";

export const headerDefaults = {
  logoSrc: "/images/FMP-Flooring-fiNAL-lOGO-scaled.png",
  ctaLabel: "In Stock Specials",
  ctaHref: "/in-stock-specials",
  primaryLinks: defaultFlooringNavChildren,
  resourceLinks: defaultResourceNavChildren,
  menuSections: staticHeaderMenuSections,
};

export const footerDefaults = {
  logo: "/images/FMP-Flooring-fiNAL-lOGO-White-1-227x300.png",
  blurb: "We are a fully licensed, bonded, and insured flooring service provider trusted for a wide range of federal and state projects.",
  facebookUrl: "https://www.facebook.com/people/FMP-Flooring/100084480100386/",
  instagramUrl: "https://www.instagram.com/fmpflooring/",
  youtubeUrl: "https://www.youtube.com/@FMPFLOORINGLLC/shorts",
  address: "4013 Dearborn Pl, Concord, NC 28027, United States",
  phone: "+1 9802521648",
  phoneHref: "tel:+19802521648",
  email: "flooring@furnishmyplace.com",
  copyrightName: "FMP Flooring LLC",
  developerName: "Tech2Globe",
  developerHref: "https://tech2globe.com/",
  serviceLinks: [
  { label: "Carpet Broadloom", href: "/broadloom-carpet" },
  { label: "Carpet Tile Flooring", href: "/carpet-tile" },
  { label: "Ceramic Flooring", href: "/ceramic" },
  { label: "Custom Bathroom Remodel", href: "/custom-bathroom-remodel" },
  { label: "Rubber Flooring", href: "/rubber" },
  { label: "Hardwood Flooring", href: "/hardwood" },
  { label: "Laminate Flooring", href: "/laminate" },
  { label: "Luxury Vinyl Plank", href: "/lvp" },
  { label: "Vinyl Composition Tile", href: "/vct" },
],
  usefulLinks: [
  { label: "About us", href: "/about-us" },
  { label: "Commercial Projects", href: "/commercial" },
  { label: "Residential Projects", href: "/residential" },
  { label: "Contact us", href: "/contact-us" },
  { label: "In Stock Specials", href: "/in-stock-specials" },
  { label: "Blogs", href: "/blog" },
],
  proSolutionsLinks: [
  { label: "Residential Home Builders", href: "#" },
  { label: "Property Management", href: "#" },
  { label: "Real Estate Agents", href: "#" },
  { label: "Contractors & Trade Pros", href: "#" },
  { label: "Commercial Managers", href: "#" },
  { label: "Flooring & Carpet Outlets", href: "#" },
],
  certifications: [
  {
    src: "/images/certifications/Made-USA-150x150.webp",
    alt: "Made in USA",
  },
  {
    src: "/images/certifications/Licensed-Bonded-Insured-150x150.webp",
    alt: "Licensed, Bonded & Insured",
  },
  {
    src: "/images/certifications/Locally-Owned-150x150.webp",
    alt: "Locally Owned",
  },
  {
    src: "/images/certifications/minority-owned.webp",
    alt: "Minority Owned Business",
  },
  // {
  //   src: "/images/certifications/2-1-150x150.webp",
  //   alt: "Certification badge",
  // },
],
};

export const areasDefaults = {
  eyebrow: "FLOORING CONTRACTOR SERVICE AREAS",
  title: "Flooring & Remodeling Services in Concord, NC and Surrounding Areas",
  description: "FMP Flooring provides residential and commercial flooring solutions and bathroom remodeling services in Concord, NC. We also serve homeowners, businesses, contractors, and organizations across Charlotte, Kannapolis, Harrisburg, Huntersville, Mooresville and other communities in North Carolina and South Carolina.",
  areas: [
  { name: "Mocksville", zips: ["27028"] },
  { name: "Lexington", zips: ["27292", "27295"] },
  { name: "Statesville", zips: ["28625", "28677"] },
  { name: "Yadkinville", zips: ["27055"] },
  { name: "Winston-Salem", zips: ["27101", "27103", "27104", "27105", "27106", "27107", "27127"] },
  { name: "Clemmons", zips: ["27012"] },
  { name: "Kernersville", zips: ["27284"] },
  { name: "High Point", zips: ["27260", "27262", "27263", "27265"] },
  { name: "Greensboro", zips: ["27401", "27403", "27405", "27406", "27407", "27408", "27409", "27410", "27455"] },
  { name: "Mooresville", zips: ["28115", "28117"] },
  { name: "Troutman", zips: ["28166"] },
  { name: "Denver", zips: ["28037"] },
  { name: "Lincolnton", zips: ["28092", "28093"] },
  { name: "Gastonia", zips: ["28052", "28054", "28056"] },
  { name: "Belmont", zips: ["28012"] },
  { name: "Mount Holly", zips: ["28120"] },
  { name: "Dallas", zips: ["28034"] },
  { name: "Concord", zips: ["28025", "28027"] },
  { name: "Harrisburg", zips: ["28075"] },
  {
    name: "Charlotte",
    zips: [
      "28202", "28203", "28204", "28205", "28206", "28207", "28208", "28209",
      "28210", "28211", "28212", "28213", "28214", "28215", "28216", "28217",
      "28226", "28227", "28262", "28269", "28270", "28273", "28277", "28278",
    ],
  },
  { name: "Matthews", zips: ["28104", "28105"] },
  { name: "Pineville", zips: ["28134"] },
  { name: "Indian Trail", zips: ["28079"] },
  { name: "Waxhaw", zips: ["28173"] },
  { name: "Fort Mill", zips: ["29707", "29708", "29715"] },
  { name: "Tega Cay", zips: ["29708"] },
  { name: "Rock Hill", zips: ["29730", "29732"] },
  { name: "Lancaster", zips: ["29720"] },
  { name: "Albemarle", zips: ["28001"] },
  { name: "Locust", zips: ["28097"] },
  { name: "Oakboro", zips: ["28129"] },
  { name: "Denton", zips: ["27239"] },
  { name: "Thomasville", zips: ["27360"] },
  { name: "Archdale", zips: ["27263"] },
  { name: "Trinity", zips: ["27370"] },
  { name: "Asheboro", zips: ["27203", "27205"] },
],
  backgroundImage: null,
};

export const siteLayoutDefaults = {
  header: headerDefaults,
  footer: footerDefaults,
  areas: areasDefaults,
};
