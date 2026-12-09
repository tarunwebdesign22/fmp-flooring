"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import LeadConnectorForm from "@/components/LeadConnectorForm";

const benefitIcons = {
  approvals: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M21 12a9 9 0 1 1-2.6-6.3" />
      <path d="M21 4v5h-5" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </svg>
  ),
  noPayments: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="2.5" y="6" width="19" height="12" rx="2.5" />
      <path d="M2.5 10h19" />
      <path d="M6.5 14.5h3.5" />
      <path d="M4.5 4.5 19.5 19.5" />
    </svg>
  ),
  zeroPercent: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M9 15.5 15 8.5" />
      <circle cx="9.2" cy="9.2" r="1.35" />
      <circle cx="14.8" cy="14.8" r="1.35" />
    </svg>
  ),
};

function EstimateForm({ className = "", iframeId = "inline-qvI3LVdUNkwaVf8kgsKE-service", twin = "desktop" }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/40 bg-white/55 shadow-[0_16px_50px_rgba(0,0,0,0.28)] backdrop-blur-md ${className}`}
    >
      <div className="h-1.5 w-full bg-teal" aria-hidden="true" />
      <div className="p-1.5 sm:p-2">
        <LeadConnectorForm iframeId={iframeId} className="rounded-xl" hero heroTwin={twin} />
      </div>
    </div>
  );
}

function HeroEyebrow({ children, asBadge }) {
  if (!children) return null;

  if (asBadge) {
    return (
      <p className="inline-flex max-w-full items-center rounded-md bg-white/12 px-3 py-1.5 ring-1 ring-inset ring-white/25 backdrop-blur-[6px]">
        <span className="text-sm font-semibold leading-snug text-white sm:text-[15px]">
          {children}
        </span>
      </p>
    );
  }

  return (
    <p className="text-base font-bold uppercase tracking-[0.18em] text-teal">
      {children}
    </p>
  );
}

function FinancingContent({ financing }) {
  if (!financing) return null;

  return (
    <div className="min-w-0 [text-shadow:0_1px_2px_rgba(0,0,0,0.85),0_2px_10px_rgba(0,0,0,0.55),0_0_28px_rgba(0,0,0,0.35)]">
      <HeroEyebrow asBadge={financing.eyebrowAsBadge}>
        {financing.eyebrow}
      </HeroEyebrow>
      <h1 className="mt-4 max-w-3xl text-[1.75rem] font-bold leading-[1.12] tracking-tight text-white sm:mt-5 sm:text-4xl md:text-5xl lg:text-[3.15rem] lg:leading-[1.12]">
        {financing.titleHighlightValue ? (
          <>
            {financing.titleBefore}
            <span className="text-[#fdbf3e]">{financing.titleHighlightValue}</span>
            {financing.titleAfter}
          </>
        ) : (
          financing.title
        )}
      </h1>
      <span className="mt-4 block h-1 w-16 bg-teal" aria-hidden="true" />

      <p className="mt-4 max-w-3xl text-base leading-7 text-white sm:mt-5 sm:text-lg sm:leading-8 lg:text-xl lg:leading-8">
        {financing.description}
      </p>

      {financing.benefits?.length ? (
        <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {financing.benefits.map((benefit) => (
            <li
              key={benefit.title}
              className="flex items-center gap-3 rounded-lg border border-white/20 bg-black/30 px-3 py-3 backdrop-blur-[2px]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#fdbf3e]/50 bg-[#fdbf3e]/15 text-[#fdbf3e]">
                {benefitIcons[benefit.icon] || benefitIcons.approvals}
              </span>
              <span className="text-sm font-bold leading-snug text-white sm:text-[15px]">
                {benefit.title}
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      {financing.buttonText && financing.buttonHref ? (
        <div className="mt-6 sm:mt-7">
          <Link
            href={financing.buttonHref}
            className="inline-flex items-center gap-2 rounded-lg bg-[#fdbf3e] px-5 py-3 text-sm font-bold uppercase tracking-wide text-blue [text-shadow:none] transition-colors hover:bg-white hover:text-blue sm:px-6 sm:py-3.5 sm:text-base"
          >
            {financing.buttonText}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      ) : null}

      {financing.footnote ? (
        <p className="mt-5 text-sm leading-6 text-white/55">{financing.footnote}</p>
      ) : null}
    </div>
  );
}

function ServiceContent({ section }) {
  return (
    <div className="min-w-0 [text-shadow:0_1px_2px_rgba(0,0,0,0.85),0_2px_10px_rgba(0,0,0,0.55),0_0_28px_rgba(0,0,0,0.35)]">
      {section.eyebrow ? (
        <p className="text-base font-bold uppercase tracking-[0.16em] text-teal">
          {section.eyebrow}
        </p>
      ) : null}

      <h1 className="mt-4 max-w-3xl text-[1.75rem] font-bold leading-[1.12] tracking-tight text-white sm:mt-5 sm:text-4xl md:text-5xl lg:text-[3.15rem] lg:leading-[1.12]">
        {section.title}
      </h1>

      {section.description ? (
        <p className="mt-4 max-w-3xl text-base leading-7 text-white sm:mt-5 sm:text-lg sm:leading-8 lg:text-xl lg:leading-8">
          {section.description}
        </p>
      ) : null}

      {section.buttonText && section.buttonHref ? (
        <Link
          href={section.buttonHref}
          className="mt-7 inline-flex items-center gap-2 rounded bg-[#fdbf3e] px-5 py-3 text-sm font-bold uppercase tracking-wide text-blue [text-shadow:none] transition-colors hover:bg-white hover:text-blue sm:mt-8 sm:px-6 sm:py-3.5 sm:text-base"
        >
          {section.buttonText}
          <span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </div>
  );
}

function BreadcrumbStrip({ breadcrumbs }) {
  if (!breadcrumbs?.length) return null;

  return (
    <div className="bg-black">
      <div className="mx-auto max-w-7xl px-6 py-2.5 sm:px-8 lg:px-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-white/70">
            {breadcrumbs.map((crumb, index) => (
              <li key={crumb.label} className="flex items-center gap-2">
                {index > 0 ? <span aria-hidden="true">/</span> : null}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-[#fdbf3e]"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#fdbf3e]">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}

function SliderControls({ slides, activeSlide, setActiveSlide }) {
  if (!slides?.length || slides.length < 2) return null;

  return (
    <div className="mt-6 flex items-center gap-3">
      <button
        type="button"
        onClick={() =>
          setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
        }
        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-teal text-white transition-colors hover:bg-blue"
        aria-label="Previous slide"
      >
        ‹
      </button>
      <div className="flex items-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.id || `slide-${index}`}
            type="button"
            onClick={() => setActiveSlide(index)}
            className={`h-2.5 rounded-full transition-all ${
              index === activeSlide ? "w-8 bg-[#fdbf3e]" : "w-2.5 bg-white/55"
            }`}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === activeSlide ? "true" : undefined}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-teal text-white transition-colors hover:bg-blue"
        aria-label="Next slide"
      >
        ›
      </button>
    </div>
  );
}

export default function ServicePageHero({ content }) {
  const section = content?.[0];
  const slides = section?.slides || [];
  const hasSlides = slides.length > 0;
  const [activeSlide, setActiveSlide] = useState(0);
  if (!section) return null;

  const current = hasSlides ? slides[activeSlide] : section;
  const form = current.form || section.form;
  const hasForm = Boolean(form);
  const hasFinancing = Boolean(current.financing);
  const formOnLeft =
    current.formPosition === "left" || (hasFinancing && current.formPosition !== "right");
  const backgroundImage =
    current.backgroundImage ||
    current.financing?.backgroundImage ||
    section.backgroundImage ||
    section.financing?.backgroundImage ||
    "/images/01-1.jpg";

  const heroCopy = hasFinancing ? (
    <div className="min-w-0">
      <FinancingContent financing={current.financing} />
      <SliderControls
        slides={slides}
        activeSlide={activeSlide}
        setActiveSlide={setActiveSlide}
      />
    </div>
  ) : (
    <div className="min-w-0">
      <ServiceContent section={current} />
      <SliderControls
        slides={slides}
        activeSlide={activeSlide}
        setActiveSlide={setActiveSlide}
      />
    </div>
  );

  return (
    <div>
      <BreadcrumbStrip breadcrumbs={section.breadcrumbs} />

      <section className="relative isolate overflow-hidden">
        <Image
          src={backgroundImage}
          alt={current.backgroundAlt || current.financing?.backgroundAlt || section.backgroundAlt || ""}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/20" aria-hidden="true" />

        <div
          className={`relative mx-auto max-w-7xl px-6 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14 ${
            hasForm
              ? "grid items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-10"
              : ""
          }`}
        >
          {hasForm && formOnLeft ? (
            <>
              <div className="hidden min-w-0 lg:order-1 lg:block lg:w-full lg:max-w-[24rem]">
                <EstimateForm iframeId="inline-qvI3LVdUNkwaVf8kgsKE-service" />
              </div>
              <div className="min-w-0 lg:order-2">{heroCopy}</div>
            </>
          ) : (
            <>
              {heroCopy}
              {hasForm ? (
                <div className="hidden min-w-0 lg:block lg:w-full lg:max-w-[24rem] lg:justify-self-end">
                  <EstimateForm iframeId="inline-qvI3LVdUNkwaVf8kgsKE-service" />
                </div>
              ) : null}
            </>
          )}
        </div>
      </section>

      {/* Mobile: form below banner so the hero image stays uncluttered */}
      {hasForm ? (
        <div className="bg-greylight px-6 py-8 sm:px-8 lg:hidden">
          <div className="mx-auto w-full max-w-[26rem]">
            <EstimateForm
              className="border-grey/40 bg-white shadow-[0_16px_50px_rgba(0,0,0,0.12)] backdrop-blur-none"
              iframeId="inline-qvI3LVdUNkwaVf8kgsKE-service-mobile"
              twin="mobile"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
