import { getHomepage } from "./homepage";
import { educationalVideosContent as fallbackContent } from "@/data/educational-videos-fallback";

function flattenHomeVideos(videosSection) {
  const section = Array.isArray(videosSection) ? videosSection[0] : videosSection;
  if (!section) return null;

  const tabs = section.tabs || [];
  const videos = tabs.flatMap((tab) => tab.videos || []);
  if (!videos.length) return null;

  return [
    {
      eyebrow: section.eyebrow || "Watch & Learn",
      title: section.title || "Educational Videos",
      description:
        section.description ||
        "Short videos covering flooring tips, product education, and installation insights.",
      buttonText: section.buttonText || "View Our Youtube Channel",
      buttonHref: section.buttonHref || "https://www.youtube.com/@furnishmyplace4954",
      videos: videos.map((v) => ({
        title: v.title,
        src: v.src,
        poster: v.poster,
        duration: v.duration || "Video",
      })),
    },
  ];
}

export async function getEducationalVideosContent() {
  try {
    const home = await getHomepage();
    const fromHome = flattenHomeVideos(home?.videosContent);
    if (fromHome) return fromHome;
  } catch (error) {
    console.error("[educational-videos]", error);
  }
  return fallbackContent;
}