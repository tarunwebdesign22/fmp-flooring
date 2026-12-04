/** Default (30782f9) header dropdowns; used when Strapi site-setting layoutContent.header is empty. */

export const defaultFlooringNavChildren = [
  { label: "Luxury Vinyl Plank", href: "/lvp" },
  { label: "Broadloom Carpet", href: "/broadloom-carpet" },
  { label: "Carpet Tile", href: "/carpet-tile" },
  { label: "Ceramic Flooring", href: "/ceramic" },
  { label: "Rubber", href: "/rubber" },
  { label: "Hardwood", href: "/hardwood" },
  { label: "Laminate", href: "/laminate" },
  { label: "VCT", href: "/vct" },
];

export const defaultResourceNavChildren = [
  { label: "About Us", href: "/about-us" },
  { label: "Blogs", href: "/blog" },
  { label: "Educational Videos", href: "/educational-videos" },
  { label: "Contact Us", href: "/contact-us" },
];

export const staticHeaderMenuSections = [
  {
    label: "Bathroom Remodeling",
    children: [
      { label: "Custom Bathroom Remodel", href: "/custom-bathroom-remodel" },
      { label: "One-Day Shower Remodel", href: "/one-day-shower-remodel" },
      { label: "Bathroom Gallery", href: "/bathroom-gallery" },
    ],
  },
  {
    label: "Projects",
    children: [
      { label: "Commercial Projects", href: "/commercial" },
      { label: "Residential Projects", href: "/residential" },
    ],
  },
];

export function buildHeaderMenu(primaryLinks, resourceLinks, menuSections) {
  const middleSections = menuSections?.length > 0 ? menuSections : staticHeaderMenuSections;
  const flooringChildren =
    primaryLinks?.length > 0 ? primaryLinks : defaultFlooringNavChildren;
  const resourceChildren =
    resourceLinks?.length > 0 ? resourceLinks : defaultResourceNavChildren;

  return [
    { label: "Flooring", children: flooringChildren },
    ...middleSections,
    { label: "Resources", children: resourceChildren },
    { label: "FAQ's", href: "/#faq" },
  ];
}