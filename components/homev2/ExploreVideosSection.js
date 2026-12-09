"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { youtubeThumbnailCandidates } from "@/lib/youtube-thumbnails";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const tabIcons = {
  showroom: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z" />
      <path d="M9 21v-7h6v7" />
      <path d="M7 10.5h10" />
    </svg>
  ),
  warehouse: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 10 12 4l9 6v11H3V10z" />
      <path d="M3 10h18" />
      <path d="M7 21v-6h4v6M13 21v-6h4v6" />
    </svg>
  ),
  installations: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M14.7 6.3a4 4 0 0 0-5.6 5.6L3 18l3 3 6.1-6.1a4 4 0 0 0 5.6-5.6l-2.5 2.5-2.5-2.5 2.5-2.5z" />
      <path d="m16 3 5 5" />
    </svg>
  ),
  testimonials: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M21 12a8 8 0 0 1-8 8H7l-4 3v-4.5A8 8 0 1 1 21 12z" />
      <path d="M8 11h.01M12 11h.01M16 11h.01" />
    </svg>
  ),
};

function PlayIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5L8 5.5z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function ArrowIcon({ direction, size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === "prev" ? (
        <path d="M19 12H5M11 6l-6 6 6 6" />
      ) : (
        <path d="M5 12h14M13 6l6 6-6 6" />
      )}
    </svg>
  );
}

function MobileDotArrow({ direction, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous videos" : "Next videos"}
      className="flex h-9 w-9 shrink-0 items-center justify-center text-teal transition-colors hover:text-blue"
    >
      <ArrowIcon direction={direction} />
    </button>
  );
}

function getVideoSlidesToShow(width) {
  if (width < 640) return 2;
  if (width < 1024) return 3;
  return 4;
}

const FALLBACK_POSTER = "/images/Hero-Image.jpg";

/** Only explicit assets under educational-videos/ use a still; others use MP4 frame previews. */
function hasCustomPoster(poster) {
  return Boolean(poster?.includes("/educational-videos/"));
}

function VideoCard({ video, onPlay }) {
  const videoRef = useRef(null);
  const frameReadyRef = useRef(false);
  const [failed, setFailed] = useState(false);
  const [frameReady, setFrameReady] = useState(false);
  const customPoster = hasCustomPoster(video.poster);
  const [posterSrc, setPosterSrc] = useState(
    customPoster ? video.poster : FALLBACK_POSTER,
  );
  const usePosterImage = customPoster;

  useEffect(() => {
    frameReadyRef.current = false;
    setFailed(false);
    setFrameReady(false);
    setPosterSrc(hasCustomPoster(video.poster) ? video.poster : FALLBACK_POSTER);
  }, [video.src, video.poster]);

  useEffect(() => {
    if (usePosterImage || failed || frameReady) return undefined;
    const id = window.setTimeout(() => {
      frameReadyRef.current = true;
      setFrameReady(true);
    }, 4000);
    return () => window.clearTimeout(id);
  }, [failed, frameReady, usePosterImage, video.src]);

  const markReady = () => {
    videoRef.current?.pause();
    frameReadyRef.current = true;
    setFrameReady(true);
  };

  const seekToThumbnail = () => {
    const el = videoRef.current;
    if (!el || frameReadyRef.current) return;
    if (el.readyState < 1) return;

    try {
      const target =
        Number.isFinite(el.duration) && el.duration > 0
          ? Math.min(0.25, Math.max(0.05, el.duration * 0.02))
          : 0.15;

      if (el.currentTime >= target - 0.01) {
        markReady();
        return;
      }

      el.currentTime = target;
    } catch {
      // Retry on canplay / loadeddata
    }
  };

  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      className="group relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-blue/10 text-left shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
      aria-label={`Play video ${video.title || ""}`}
    >
      {usePosterImage || failed ? (
        <Image
          src={posterSrc}
          alt={video.posterAlt || video.title || "Video thumbnail"}
          fill
          className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          onError={() => {
            if (posterSrc !== FALLBACK_POSTER) {
              setPosterSrc(FALLBACK_POSTER);
            }
          }}
        />
      ) : (
        <>
          {!frameReady ? (
            <span className="absolute inset-0 animate-pulse bg-blue/15" aria-hidden="true" />
          ) : null}
          <video
            ref={videoRef}
            src={encodeURI(video.src)}
            muted
            playsInline
            preload="auto"
            onLoadedMetadata={seekToThumbnail}
            onLoadedData={seekToThumbnail}
            onCanPlay={seekToThumbnail}
            onSeeked={markReady}
            onError={() => setFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-[opacity,transform] duration-300 group-hover:scale-105 ${
              frameReady ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden="true"
            tabIndex={-1}
          />
        </>
      )}

      <span className="absolute inset-0 flex items-center justify-center bg-blue/10 transition-colors group-hover:bg-blue/20">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/55 text-white shadow-md backdrop-blur-[1px] sm:h-14 sm:w-14">
          <PlayIcon />
        </span>
      </span>
    </button>
  );
}

function YouTubeShortCard({ video, onPlay }) {
  const candidates = video.poster
    ? [video.poster, FALLBACK_POSTER]
    : video.youtubeId
      ? [...youtubeThumbnailCandidates(video.youtubeId), FALLBACK_POSTER]
      : [FALLBACK_POSTER];
  const [posterIndex, setPosterIndex] = useState(0);
  const posterSrc = candidates[posterIndex] || FALLBACK_POSTER;

  useEffect(() => {
    setPosterIndex(0);
  }, [video.youtubeId, video.poster]);

  const handlePosterError = () => {
    setPosterIndex((prev) => {
      const next = prev + 1;
      return next < candidates.length ? next : prev;
    });
  };

  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      className="group relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-blue/10 text-left shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
      aria-label={`Play video ${video.title || ""}`}
    >
      <Image
        src={posterSrc}
        alt={video.title || "YouTube Short"}
        fill
        className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        onError={handlePosterError}
      />
      <span className="absolute inset-0 flex items-center justify-center bg-blue/10 transition-colors group-hover:bg-blue/20">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/55 text-white shadow-md backdrop-blur-[1px] sm:h-14 sm:w-14">
          <PlayIcon />
        </span>
      </span>
    </button>
  );
}

function ExploreVideoCard({ video, onPlay }) {
  if (video.youtubeId) {
    return <YouTubeShortCard video={video} onPlay={onPlay} />;
  }
  return <VideoCard video={video} onPlay={onPlay} />;
}

function videoCardKey(video, index) {
  return `${video.youtubeId || video.src || video.title}-${index}`;
}

function VideoModal({ video, onClose }) {
  useEffect(() => {
    if (!video) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [video, onClose]);

  if (!video) return null;

  const isYouTube = Boolean(video.youtubeId);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={video.title || "Video player"}
    >
      <div
        className={`relative overflow-hidden rounded-xl bg-black shadow-2xl ${
          isYouTube
            ? "flex max-h-[85vh] w-full max-w-md items-center justify-center"
            : "flex max-h-[85vh] w-full max-w-lg items-center justify-center sm:max-w-md"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
          aria-label="Close video"
        >
          <CloseIcon />
        </button>
        {isYouTube ? (
          <div className="aspect-[9/16] w-full max-h-[85vh]">
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
              title={video.title || "YouTube video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        ) : (
          <video
            src={encodeURI(video.src)}
            poster={video.poster ? encodeURI(video.poster) : undefined}
            controls
            autoPlay
            playsInline
            className="max-h-[85vh] w-full object-contain"
          />
        )}
      </div>
    </div>
  );
}

export default function ExploreVideosSection({ content }) {
  const section = content[0];
  const [activeTab, setActiveTab] = useState(section?.tabs?.[0]?.id || "showroom");
  const [activeVideo, setActiveVideo] = useState(null);
  const sliderRef = useRef(null);
  const [slidesToShow, setSlidesToShow] = useState(2);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const update = () => {
      setSlidesToShow(getVideoSlidesToShow(window.innerWidth));
    };
    update();
    setReady(true);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  if (!section) return null;

  const currentTab = section.tabs.find((tab) => tab.id === activeTab) || section.tabs[0];
  const videos = currentTab?.videos || [];
  const showTabs = section.tabs.length > 1;

  const settings = {
    dots: true,
    infinite: videos.length > slidesToShow,
    speed: 450,
    slidesToShow: Math.min(slidesToShow, Math.max(videos.length, 1)),
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    appendDots: (dots) => (
      <div className="explore-videos-dots">
        <div className="flex items-center justify-center gap-2">
          <MobileDotArrow
            direction="prev"
            onClick={() => sliderRef.current?.slickPrev()}
          />
          <ul className="!m-0 !flex !items-center !justify-center !p-0">{dots}</ul>
          <MobileDotArrow
            direction="next"
            onClick={() => sliderRef.current?.slickNext()}
          />
        </div>
      </div>
    ),
  };

  return (
    <section className="overflow-x-clip bg-[#eeecff] py-12 sm:py-16 lg:py-[70px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mx-auto mb-7 max-w-3xl text-center sm:mb-10">
          <h2 className="text-2xl font-bold text-blue sm:text-3xl lg:text-4xl">{section.title}</h2>

          <span className="mx-auto mt-3 block h-1 w-16 bg-teal" aria-hidden="true" />
          {section.description ? (
            <p className="mt-4 text-sm leading-6 text-blue/70 sm:mt-5 sm:text-[15px] sm:leading-7 md:text-base">
              {section.description}
            </p>
          ) : null}
        </div>

        {showTabs ? (
          <div
            role="tablist"
            aria-label="Video categories"
            className="mx-auto grid max-w-4xl grid-cols-2 overflow-hidden rounded-lg border border-teal sm:flex"
          >
            {section.tabs.map((tab, index) => {
              const isActive = tab.id === activeTab;
              const isRightCol = index % 2 === 1;
              const isBottomRow = index >= 2;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-2 px-3 py-3.5 text-xs font-bold uppercase tracking-wide transition-colors sm:flex-1 sm:gap-2.5 sm:px-4 sm:text-sm ${
                    isActive
                      ? "bg-[#fdbf3e] text-blue"
                      : "bg-white text-blue hover:bg-greylight"
                  } ${isRightCol ? "border-l border-teal" : ""} ${
                    isBottomRow ? "border-t border-teal sm:border-t-0" : ""
                  } ${index > 0 ? "sm:border-l sm:border-teal" : ""}`}
                >
                  <span className="shrink-0 text-blue">
                    {tabIcons[tab.icon] || tabIcons.showroom}
                  </span>
                  <span className="truncate text-[11px] sm:text-sm">{tab.label}</span>
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      <div className="relative mx-auto mt-7 max-w-7xl pb-10 sm:mt-10" role="tabpanel">
        <div className="explore-videos-slider w-full px-4 sm:px-6 lg:px-8 xl:px-10">
          {ready ? (
            <Slider key={`${activeTab}-${slidesToShow}`} ref={sliderRef} {...settings}>
              {videos.map((video, index) => (
                <div
                  key={`${currentTab.id}-${videoCardKey(video, index)}`}
                  className="px-1 pb-2"
                >
                  <ExploreVideoCard video={video} onPlay={setActiveVideo} />
                </div>
              ))}
            </Slider>
          ) : (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {videos.slice(0, 4).map((video, index) => (
                <ExploreVideoCard
                  key={`${currentTab.id}-${videoCardKey(video, index)}`}
                  video={video}
                  onPlay={setActiveVideo}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}
