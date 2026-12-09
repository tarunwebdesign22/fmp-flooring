"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { youtubeThumbnailCandidates } from "@/lib/youtube-thumbnails";

function PlayIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const FALLBACK_POSTER = "/images/Hero-Image.jpg";

function hasCustomPoster(poster) {
  return Boolean(poster?.includes("/educational-videos/"));
}

function LocalVideoCard({ video, onPlay }) {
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
          alt={video.title || "Video thumbnail"}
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

function YouTubeVideoCard({ video, onPlay }) {
  const candidates = video.poster
    ? [video.poster, FALLBACK_POSTER]
    : video.youtubeId
      ? [...youtubeThumbnailCandidates(video.youtubeId), FALLBACK_POSTER]
      : [FALLBACK_POSTER];
  const [posterIndex, setPosterIndex] = useState(0);
  const poster = candidates[posterIndex] || FALLBACK_POSTER;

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
    <article className="group overflow-hidden rounded-xl bg-white shadow-[0_6px_24px_rgba(34,30,83,0.08)]">
      <button
        type="button"
        onClick={() => onPlay(video)}
        className="relative block aspect-[9/16] w-full overflow-hidden bg-blue/10 text-left"
        aria-label={`Play ${video.title}`}
      >
        <Image
          src={poster}
          alt={video.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          onError={handlePosterError}
        />
        <span className="absolute inset-0 flex items-center justify-center bg-blue/25 transition-colors group-hover:bg-blue/35">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#fdbf3e] text-blue shadow-md">
            <PlayIcon />
          </span>
        </span>
        {video.duration ? (
          <span className="absolute right-2 bottom-2 rounded bg-black/75 px-2 py-0.5 text-[11px] font-semibold text-white">
            {video.duration}
          </span>
        ) : null}
      </button>

      <div className="px-4 py-3.5">
        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-blue">
          {video.title}
        </h3>
      </div>
    </article>
  );
}

function VideoModal({ video, onClose }) {
  useEffect(() => {
    if (!video) return undefined;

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

  const isLocal = Boolean(video.src);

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
          isLocal
            ? "flex max-h-[85vh] w-full max-w-lg items-center justify-center sm:max-w-md"
            : "flex max-h-[85vh] w-full max-w-md items-center justify-center"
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

        {isLocal ? (
          <video
            src={encodeURI(video.src)}
            poster={video.poster ? encodeURI(video.poster) : undefined}
            controls
            autoPlay
            playsInline
            className="max-h-[85vh] w-full object-contain"
          />
        ) : (
          <div className="aspect-[9/16] w-full max-w-md max-h-[85vh]">
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default function EducationalVideosSection({ content }) {
  const section = content?.[0];
  const [activeVideo, setActiveVideo] = useState(null);

  if (!section) return null;

  const videos = section.videos || [];
  const usesLocalVideos = videos.some((video) => Boolean(video.src));

  return (
    <section className="bg-white py-14 sm:py-16 lg:py-[70px]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="mb-8 text-center sm:mb-10">
          {section.eyebrow ? (
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-teal">
              {section.eyebrow}
            </p>
          ) : null}
          <h2 className="mt-3 text-3xl font-bold text-blue sm:text-4xl">{section.title}</h2>
          <span className="mx-auto mt-3 block h-1 w-16 bg-teal" aria-hidden="true" />
          {section.description ? (
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-blue/70">
              {section.description}
            </p>
          ) : null}
        </div>

        <ul
          className={
            usesLocalVideos
              ? "grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 lg:gap-4"
              : "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
          }
        >
          {videos.map((video, index) => (
            <li key={`${video.title}-${video.src || video.youtubeId}-${index}`}>
              {video.src ? (
                <LocalVideoCard video={video} onPlay={setActiveVideo} />
              ) : (
                <YouTubeVideoCard video={video} onPlay={setActiveVideo} />
              )}
            </li>
          ))}
        </ul>

        {section.buttonText && section.buttonHref ? (
          <div className="mt-10 text-center">
            <Link
              href={section.buttonHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-teal px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-blue hover:text-white"
            >
              {section.buttonText}
              <ArrowIcon />
            </Link>
          </div>
        ) : null}
      </div>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}
