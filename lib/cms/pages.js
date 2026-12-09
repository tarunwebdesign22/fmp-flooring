import { cache } from "react";
import { getPageContent } from "./content";
import {
  mergeYoutubeShortsIntoHomeContent,
  mergeYoutubeShortsIntoVideosPage,
} from "@/lib/youtube-shorts";
import { siteLayoutDefaults } from "@/data/site-layout";
import homePage from "@/data/pages/home";
import aboutPage from "@/data/pages/about-us";
import videosPage from "@/data/pages/educational-videos";
import commercialPage from "@/data/pages/commercial";
import residentialPage from "@/data/pages/residential";
import inStockPage from "@/data/pages/in-stock-specials";
import hardwood from "@/data/pages/services/hardwood";
import lvp from "@/data/pages/services/lvp";
import laminate from "@/data/pages/services/laminate";
import rubber from "@/data/pages/services/rubber";
import ceramic from "@/data/pages/services/ceramic";
import carpetTile from "@/data/pages/services/carpet-tile";
import broadloomCarpet from "@/data/pages/services/broadloom-carpet";
import vct from "@/data/pages/services/vct";

export { getProjectCards, getProjectDetail } from "./projects";

const servicePages = {
  hardwood,
  lvp,
  laminate,
  rubber,
  ceramic,
  "carpet-tile": carpetTile,
  "broadloom-carpet": broadloomCarpet,
  vct,
};

/** Header, footer and service areas (Strapi site-setting.layoutContent). */
export const getSiteLayout = cache(async () => {
  const { metadata, ...layout } = await getPageContent({
    section: "site",
    path: "site-setting",
    field: "layoutContent",
    fallback: siteLayoutDefaults,
  });
  return layout;
});

export const getHomeContent = cache(async () => {
  const content = await getPageContent({
    section: "home",
    path: "homepage",
    fallback: homePage,
  });
  return mergeYoutubeShortsIntoHomeContent(content);
});

export const getServiceContent = cache((slug) =>
  getPageContent({
    section: "services",
    path: `service-pages?filters[slug][$eq]=${encodeURIComponent(slug)}&pagination[pageSize]=1`,
    fallback: servicePages[slug],
  }),
);

export const getAboutContent = cache(() =>
  getPageContent({ section: "about", path: "about", fallback: aboutPage }),
);

export const getVideosContent = cache(async () => {
  const content = await getPageContent({
    section: "videos",
    path: "educational-videos-page",
    fallback: videosPage,
  });
  return mergeYoutubeShortsIntoVideosPage(content);
});

export const getListingContent = cache((type) =>
  getPageContent({
    section: "listings",
    path: type === "residential" ? "residential-page" : "commercial-page",
    fallback: type === "residential" ? residentialPage : commercialPage,
  }),
);

export const getInStockContent = cache(() =>
  getPageContent({ section: "instock", path: "in-stock-specials-page", fallback: inStockPage }),
);
