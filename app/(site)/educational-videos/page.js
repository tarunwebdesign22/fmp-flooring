import EducationalVideosSection from "@/components/homev2/EducationalVideosSection";

export const metadata = {
  title: "Educational Videos | FMP Flooring",
  description:
    "Watch short flooring tips, product education, and installation insights from FMP Flooring.",
};

const educationalVideosContent = [
  {
    eyebrow: "Watch & Learn",
    title: "Educational Videos",
    description:
      "Short videos covering flooring tips, product education, and installation insights to help you make confident decisions.",
    buttonText: "View Our Youtube Channel",
    buttonHref: "https://www.youtube.com/@furnishmyplace4954",
    videos: [
      {
        title: "Video 1",
        src: "/videos/video-1.mp4",
        duration: "Video",
      },
      {
        title: "Video 2",
        src: "/videos/video-2.mp4",
        duration: "Video",
      },
      {
        title: "Video 3",
        src: "/videos/video-3.mp4",
        duration: "Video",
      },
      {
        title: "Video 4",
        src: "/videos/video-4.mp4",
        poster: "/images/educational-videos/showroom-consultation.webp",
        duration: "Video",
      },
      {
        title: "Video 5",
        src: "/videos/video-5.mp4",
        duration: "Video",
      },
      {
        title: "Video 6",
        src: "/videos/video-6.mp4",
        duration: "Video",
      },
    ],
  },
];

export default function EducationalVideosPage() {
  return (
    <main className="flex flex-1 flex-col">
      <EducationalVideosSection content={educationalVideosContent} />
    </main>
  );
}
