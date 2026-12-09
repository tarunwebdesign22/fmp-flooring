"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import LeadConnectorForm from "@/components/LeadConnectorForm";

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17.3 6.6 19.8l1-6.1L3.2 9.4l6.1-.9L12 3z" />
    </svg>
  );
}

function parseStatValue(value) {
  const raw = String(value).trim();
  const suffixMatch = raw.match(/([^0-9.,]+)$/);
  const suffix = suffixMatch ? suffixMatch[1] : "";
  const numericPart = raw.replace(/[^0-9.]/g, "");
  const target = Number(numericPart) || 0;
  const hasComma = raw.includes(",");
  return { target, suffix, hasComma };
}

function formatStatValue(current, hasComma, suffix) {
  const rounded = Math.round(current);
  const numberText = hasComma ? rounded.toLocaleString("en-US") : String(rounded);
  return `${numberText}${suffix}`;
}

function useCountUp(target, enabled, duration = 1600) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!enabled) {
      setValue(0);
      return undefined;
    }

    let frameId = 0;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setValue(target * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [enabled, target, duration]);

  return value;
}

function HeroStatItem({
  value,
  label,
  text,
  stars,
  animate,
  dividerClassName,
  className = "",
  variant,
}) {
  const isHighlight = variant === "highlight";
  const hasTextOnly = Boolean(text);
  const { target, suffix, hasComma } = parseStatValue(value || "0");
  const current = useCountUp(target, animate);
  const display = animate ? formatStatValue(current, hasComma, suffix) : value;

  return (
    <li
      className={`grid h-full grid-rows-[1fr_auto] justify-items-center bg-transparent px-1.5 py-3 text-center sm:px-4 sm:py-7 ${dividerClassName} ${className}`}
    >
      {hasTextOnly ? (
        <p
          className={`self-end text-sm font-bold leading-tight tracking-wide sm:text-lg lg:text-xl ${
            isHighlight ? "text-blue" : "text-teal"
          }`}
        >
          {text}
        </p>
      ) : (
        <p className="self-end text-lg font-bold leading-none tracking-tight text-teal sm:text-3xl lg:text-[2.3rem]">
          {display}
        </p>
      )}
      <div className="mt-1 flex w-full flex-col items-center justify-start sm:mt-2 lg:min-h-[2.5em]">
        {label ? (
          <p
            className={`text-[10px] font-bold leading-snug tracking-wide sm:text-sm ${
              isHighlight ? "text-teal" : "text-blue"
            }`}
          >
            {label}
          </p>
        ) : null}
        {stars && !hasTextOnly ? (
          <span
            className="mt-1 inline-flex items-center gap-0.5 text-[#fdbf3e] sm:mt-1.5"
            aria-label={`${stars} out of 5 stars`}
          >
            {Array.from({ length: stars }).map((_, i) => (
              <StarIcon key={i} />
            ))}
          </span>
        ) : null}
      </div>
    </li>
  );
}

function HeroStatsStrip({ items }) {
  const stripRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!items?.length) return null;

  const metrics = items.filter((item) => item.variant !== "highlight");
  const highlights = items.filter((item) => item.variant === "highlight");

  return (
    <div className="relative z-20 mt-2 mb-4 px-4 sm:mt-4 sm:px-6 lg:-mt-16 lg:-mb-16 lg:px-10">
      <div
        ref={stripRef}
        className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-white shadow-[0_10px_40px_rgba(34,30,83,0.18)]"
      >
        <div className="flex flex-col lg:flex-row lg:items-stretch">
          <ul className="grid flex-[3] grid-cols-3 bg-white">
            {metrics.map((item, index) => (
              <HeroStatItem
                key={item.label || item.text || `metric-${index}`}
                value={item.value}
                label={item.label}
                text={item.text}
                stars={item.stars}
                animate={inView}
                variant={item.variant}
                dividerClassName={index === 0 ? "" : "border-grey/60 border-l"}
              />
            ))}
          </ul>
          {highlights.length > 0 ? (
            <>
              <div
                className="h-px w-full shrink-0 bg-grey/60 lg:h-auto lg:w-px"
                aria-hidden="true"
              />
              <ul className="grid flex-[2] grid-cols-2 bg-[#eeecff]">
                {highlights.map((item, index) => (
                  <HeroStatItem
                    key={item.label || item.text || `highlight-${index}`}
                    value={item.value}
                    label={item.label}
                    text={item.text}
                    stars={item.stars}
                    animate={inView}
                    variant="highlight"
                    dividerClassName={index === 0 ? "" : "border-grey/60 border-l"}
                  />
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function HighlightedCopy({ segments, variant }) {
  if (!segments?.length) return null;

  const isHeroLead = variant === "heroLead";
  const isLightLead = variant === "lightLead";
  const isAutoLead = variant === "autoLead";

  if (isHeroLead || isLightLead || isAutoLead) {
    return (
      <p
        className={`mt-3 max-w-2xl text-lg font-semibold leading-snug tracking-tight sm:mt-4 sm:text-xl lg:text-2xl lg:leading-snug ${
          isAutoLead
            ? "text-blue/85 lg:text-white lg:[text-shadow:0_2px_8px_rgba(0,0,0,0.55),0_4px_20px_rgba(0,0,0,0.35)]"
            : isLightLead
              ? "text-blue/85"
              : "text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.55),0_4px_20px_rgba(0,0,0,0.35)]"
        }`}
      >
        {segments.map((segment, index) =>
          segment.highlight ? (
            <span
              key={index}
              className={`mx-0.5 inline box-decoration-clone rounded-md px-2 py-0.5 font-bold text-blue ${
                isAutoLead
                  ? "bg-[#fdbf3e]/90 shadow-[0_2px_8px_rgba(253,191,62,0.35)] lg:rounded-[4px] lg:bg-[#fdbf3e] lg:shadow-[0_2px_12px_rgba(0,0,0,0.35)] lg:[text-shadow:none]"
                  : isLightLead
                    ? "bg-[#fdbf3e]/90 shadow-[0_2px_8px_rgba(253,191,62,0.35)]"
                    : "rounded-[4px] bg-[#fdbf3e] shadow-[0_2px_12px_rgba(0,0,0,0.35)] [text-shadow:none]"
              }`}
            >
              {segment.text}
            </span>
          ) : (
            <span key={index}>{segment.text}</span>
          ),
        )}
      </p>
    );
  }

  return (
    <p className="mt-5 max-w-2xl text-[15px] leading-7 text-white/90 sm:text-base sm:leading-8">
      {segments.map((segment, index) =>
        segment.highlight ? (
          <strong key={index} className="font-semibold text-[#fdbf3e]">
            {segment.text}
          </strong>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </p>
  );
}

function ShieldCheckIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-3z"
        className="fill-teal/25 stroke-teal"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="m9 12 2 2 4-4"
        className="stroke-[#fdbf3e]"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeroTagline({ segments, surface = "light" }) {
  if (!segments?.length) return null;

  const isLight = surface === "light";
  const isAuto = surface === "auto";

  return (
    <div
      className={`relative mt-5 max-w-2xl overflow-hidden rounded-2xl px-4 py-4 sm:mt-6 sm:px-5 sm:py-[1.15rem] lg:max-w-xl ${
        isAuto
          ? "border border-blue/10 bg-gradient-to-br from-[#eeecff]/80 via-white to-teal/5 shadow-[0_8px_32px_rgba(34,30,83,0.08)] lg:border-white/25 lg:bg-gradient-to-br lg:from-white/14 lg:via-white/8 lg:to-teal/15 lg:shadow-[0_10px_40px_rgba(0,0,0,0.28)] lg:backdrop-blur-md"
          : isLight
            ? "border border-blue/10 bg-gradient-to-br from-[#eeecff]/80 via-white to-teal/5 shadow-[0_8px_32px_rgba(34,30,83,0.08)]"
            : "border border-white/25 bg-gradient-to-br from-white/14 via-white/8 to-teal/15 shadow-[0_10px_40px_rgba(0,0,0,0.28)] backdrop-blur-md"
      }`}
      role="doc-subtitle"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-teal via-teal to-[#fdbf3e]"
        aria-hidden="true"
      />
      <div className="flex items-start gap-3 pl-2">
        <span
          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${
            isAuto
              ? "bg-teal/10 ring-teal/20 lg:bg-white/12 lg:ring-white/25"
              : isLight
                ? "bg-teal/10 ring-teal/20"
                : "bg-white/12 ring-white/25"
          }`}
        >
          <ShieldCheckIcon />
        </span>
        <p
          className={`text-[1.05rem] font-semibold leading-snug tracking-tight sm:text-lg lg:text-xl lg:leading-snug ${
            isAuto ? "text-blue lg:text-white" : isLight ? "text-blue" : "text-white"
          }`}
        >
          {segments.map((segment, index) =>
            segment.highlight ? (
              <span key={index} className="relative mx-0.5 inline-block font-bold">
                <span
                  className={`relative z-10 ${
                    isAuto
                      ? "text-[#c9870f] lg:bg-gradient-to-r lg:from-[#ffe08a] lg:via-[#fdbf3e] lg:to-[#f5a623] lg:bg-clip-text lg:text-transparent"
                      : isLight
                        ? "text-[#c9870f]"
                        : "bg-gradient-to-r from-[#ffe08a] via-[#fdbf3e] to-[#f5a623] bg-clip-text text-transparent"
                  }`}
                >
                  {segment.text}
                </span>
                {isLight ? null : (
                  <span
                    className={`absolute -bottom-0.5 left-0 right-0 z-0 h-2 rounded-sm bg-teal/35 ${isAuto ? "hidden lg:block" : ""}`}
                    aria-hidden="true"
                  />
                )}
              </span>
            ) : (
              <span key={index}>{segment.text}</span>
            ),
          )}
        </p>
      </div>
    </div>
  );
}

function HeroCopy({ section, surface = "light" }) {
  const isLight = surface === "light";
  const isAuto = surface === "auto";
  const descriptionVariant = isAuto ? "autoLead" : isLight ? "lightLead" : "heroLead";

  const primaryCtas = section.ctas?.filter((cta) => cta.variant !== "highlight") || [];
  const highlightCtas = section.ctas?.filter((cta) => cta.variant === "highlight") || [];

  function ctaClassName(cta) {
    const variant = cta.variant ?? "primary";
    const baseAuto =
      "inline-flex items-center justify-center px-5 py-3 text-base font-semibold text-white transition-colors w-full sm:w-auto sm:min-w-[12rem] rounded-xl shadow-[0_8px_24px_rgba(34,30,83,0.12)] transition-all hover:-translate-y-0.5 lg:w-fit lg:rounded-md lg:shadow-[0_8px_20px_rgba(0,0,0,0.22)] lg:hover:translate-y-0";
    const baseDesktop =
      "inline-flex w-fit items-center justify-center rounded-md px-5 py-3 text-base font-semibold text-white shadow-[0_8px_20px_rgba(0,0,0,0.22)] transition-colors";
    const baseLight =
      "inline-flex w-full items-center justify-center rounded-xl px-5 py-3.5 text-base font-semibold text-white shadow-[0_8px_24px_rgba(34,30,83,0.12)] transition-all hover:-translate-y-0.5 sm:w-auto sm:min-w-[12rem]";
    const base = isAuto ? baseAuto : isLight ? baseLight : baseDesktop;

    if (variant === "secondary") {
      return `${base} bg-blue hover:bg-teal`;
    }
    if (variant === "highlight") {
      return `${base} bg-[#e24b4b] shadow-[0_8px_24px_rgba(226,75,75,0.35)] hover:bg-[#c93d3d] ${
        isAuto ? "lg:ring-2 lg:ring-white/30" : isLight ? "" : "ring-2 ring-white/30"
      }`;
    }
    return `${base} bg-teal hover:bg-blue`;
  }

  return (
    <div className="min-w-0 lg:pt-2">
      {section.badge ? (
        <p
          className={`inline-flex max-w-full items-center gap-2 px-3 py-1.5 ${
            isAuto
              ? "rounded-full bg-teal/10 ring-1 ring-inset ring-teal/25 lg:rounded-md lg:bg-white/12 lg:ring-white/25 lg:backdrop-blur-[6px]"
              : isLight
                ? "rounded-full bg-teal/10 ring-1 ring-inset ring-teal/25"
                : "rounded-md bg-white/12 ring-1 ring-inset ring-white/25 backdrop-blur-[6px]"
          }`}
        >
          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center bg-teal text-white ${
              isLight || isAuto ? "rounded-full" : "rounded"
            }`}
            aria-hidden="true"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 21h18" />
              <path d="M5 21V8l7-4 7 4v13" />
              <path d="M9 21v-6h6v6" />
            </svg>
          </span>
          <span
            className={`text-sm font-semibold leading-snug sm:text-[15px] ${
              isAuto
                ? "text-blue lg:text-white lg:[text-shadow:0_1px_3px_rgba(0,0,0,0.65),0_2px_10px_rgba(0,0,0,0.45)]"
                : isLight
                  ? "text-blue"
                  : "text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.65),0_2px_10px_rgba(0,0,0,0.45)]"
            }`}
          >
            {section.badge}
          </span>
        </p>
      ) : null}

      {section.tagline?.length ? (
        <HeroTagline segments={section.tagline} surface={surface} />
      ) : null}

      <h1
        className={`mt-4 text-[1.75rem] font-bold leading-[1.12] tracking-tight sm:mt-5 sm:text-4xl md:text-5xl lg:text-[3.25rem] ${
          isAuto
            ? "text-blue lg:text-white lg:[text-shadow:0_2px_8px_rgba(0,0,0,0.55),0_4px_24px_rgba(0,0,0,0.4)]"
            : isLight
              ? "text-blue"
              : "text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.55),0_4px_24px_rgba(0,0,0,0.4)]"
        }`}
      >
        {section.title}
        {section.titleHighlight ? (
          <>
            {" "}
            <span
              className={
                isAuto
                  ? "text-[#e5a012] lg:text-[#fdbf3e] lg:[text-shadow:0_2px_8px_rgba(0,0,0,0.55),0_4px_24px_rgba(0,0,0,0.4)]"
                  : isLight
                    ? "text-[#e5a012]"
                    : "text-[#fdbf3e] [text-shadow:0_2px_8px_rgba(0,0,0,0.55),0_4px_24px_rgba(0,0,0,0.4)]"
              }
            >
              {section.titleHighlight}
            </span>
          </>
        ) : null}
      </h1>

      <HighlightedCopy segments={section.description} variant={descriptionVariant} />

      {section.ctas?.length ? (
        <div
          className={
            isAuto
              ? "mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4 lg:mt-9 lg:flex-col lg:items-start lg:gap-5"
              : isLight
                ? "mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4"
                : "mt-8 flex flex-col gap-4 sm:mt-9 sm:gap-5"
          }
        >
          {isLight || isAuto ? (
            section.ctas.map((cta) => (
              <Link key={cta.label} href={cta.href} className={ctaClassName(cta)}>
                {cta.label}
              </Link>
            ))
          ) : (
            <>
              {primaryCtas.length ? (
                <div className="flex flex-col items-start gap-4 sm:gap-5">
                  {primaryCtas.map((cta) => (
                    <Link key={cta.label} href={cta.href} className={ctaClassName(cta)}>
                      {cta.label}
                    </Link>
                  ))}
                </div>
              ) : null}
              {highlightCtas.map((cta) => (
                <Link key={cta.label} href={cta.href} className={ctaClassName(cta)}>
                  {cta.label}
                </Link>
              ))}
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}

function HeroBackgroundSlideshow({ images, activeIndex }) {
  if (!images.length) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-0 hidden bg-[#1c2430] lg:block" aria-hidden="true">
      {images.map((src, index) => (
        <div
          key={src}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === activeIndex ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}
    </div>
  );
}

function HeroImageBanner({ images, activeIndex, onSelect }) {
  if (!images.length) return null;

  return (
    <div className="relative left-1/2 isolate w-screen max-w-[100vw] -translate-x-1/2 lg:hidden">
      <div className="relative w-full">
        {images.map((src, index) => {
          const isActive = index === activeIndex;
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt=""
              width={1920}
              height={780}
              className={`block w-full h-auto transition-opacity duration-1000 ${
                isActive
                  ? "relative z-[1] opacity-100"
                  : "absolute left-0 top-0 z-0 opacity-0"
              }`}
              decoding={index === 0 ? "sync" : "async"}
              fetchPriority={index === 0 ? "high" : "low"}
            />
          );
        })}

        {images.length > 1 ? (
          <div className="pointer-events-auto absolute inset-x-0 bottom-0 z-10 flex justify-center gap-2 bg-gradient-to-t from-black/40 via-black/5 to-transparent px-4 pb-3 pt-6">
            {images.map((src, index) => (
              <button
                key={src}
                type="button"
                aria-label={`Show hero image ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => onSelect(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex ? "w-7 bg-white" : "w-2 bg-white/60 hover:bg-white/85"
                }`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function EstimateFormCard({ className = "", iframeId = "inline-qvI3LVdUNkwaVf8kgsKE-homev2", twin = "desktop" }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl bg-white shadow-[0_16px_50px_rgba(0,0,0,0.35)] ${className}`}
    >
      <div className="h-1.5 w-full bg-teal" aria-hidden="true" />
      <div className="p-1.5 sm:p-2">
        <LeadConnectorForm iframeId={iframeId} className="rounded-xl" hero heroTwin={twin} />
      </div>
    </div>
  );
}

export default function HeroSectionCopy({ content }) {
  const section = content?.[0];
  const backgroundImages = section?.backgroundImages?.length
    ? section.backgroundImages
    : section?.backgroundImage
      ? [section.backgroundImage]
      : [];
  const backgroundKey = backgroundImages.join("|");
  const [activeBackground, setActiveBackground] = useState(0);
  const readyRef = useRef(new Set());
  const failedRef = useRef(new Set());

  // Preload background images only — text/form stay fixed and are not part of the slideshow.
  useEffect(() => {
    if (!backgroundImages.length) return undefined;

    readyRef.current = new Set();
    failedRef.current = new Set();
    setActiveBackground(0);

    backgroundImages.forEach((src, index) => {
      const img = new window.Image();
      img.onload = () => {
        readyRef.current.add(index);
      };
      img.onerror = () => {
        failedRef.current.add(index);
        readyRef.current.delete(index);
        setActiveBackground((prev) => {
          if (prev !== index) return prev;
          const total = backgroundImages.length;
          for (let step = 1; step <= total; step += 1) {
            const candidate = (prev + step) % total;
            if (!failedRef.current.has(candidate)) return candidate;
          }
          return prev;
        });
      };
      img.src = src;
    });

    return undefined;
  }, [backgroundKey]);

  useEffect(() => {
    if (backgroundImages.length < 2) return undefined;

    const id = window.setInterval(() => {
      setActiveBackground((prev) => {
        const total = backgroundImages.length;
        for (let step = 1; step <= total; step += 1) {
          const next = (prev + step) % total;
          if (failedRef.current.has(next)) continue;
          if (readyRef.current.has(next) || next === 0) return next;
        }
        return prev;
      });
    }, 3000);

    return () => window.clearInterval(id);
  }, [backgroundKey]);

  if (!section) return null;

  return (
    <>
      <div id="estimate" className="relative isolate scroll-mt-28 overflow-hidden">
        <HeroBackgroundSlideshow images={backgroundImages} activeIndex={activeBackground} />

        <HeroImageBanner
          images={backgroundImages}
          activeIndex={activeBackground}
          onSelect={setActiveBackground}
        />

        <section className="relative z-10" aria-label="Welcome to FMP Flooring">
          <div className="relative mx-auto grid max-w-7xl items-start gap-6 bg-white px-4 pt-8 pb-10 sm:px-8 sm:pt-10 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-8 lg:bg-transparent lg:px-10 lg:pt-20 lg:pb-14 xl:pt-24 xl:pb-16">
            <HeroCopy section={section} surface="auto" />
            <div className="hidden w-[26rem] max-w-none justify-self-end lg:block">
              <EstimateFormCard iframeId="inline-qvI3LVdUNkwaVf8kgsKE-homev2" />
            </div>
          </div>
        </section>
      </div>

      <div className="bg-[#f4f5f8] px-4 py-8 sm:px-8 lg:hidden">
        <div className="mx-auto w-full max-w-[26rem]">
          <EstimateFormCard iframeId="inline-qvI3LVdUNkwaVf8kgsKE-homev2-mobile" twin="mobile" />
        </div>
      </div>

      <HeroStatsStrip items={section.stats} />
    </>
  );
}
