import Image from "next/image";
import Link from "next/link";
import QuoteCtaSection from "@/components/homev2/QuoteCtaSection";
import PatternSpotlightGallery from "@/components/PatternSpotlightGallery";
import { bathroomPagesFallback } from "@/data/bathroom-pages-fallback";

const FB = bathroomPagesFallback.oneDay;

export default function OneDayShowerRemodelView({ content = {} }) {
  const hero = { ...FB.hero, ...content.hero };
  const intro = { ...FB.intro, ...content.intro };
  const benefitsSection = { ...FB.benefitsSection, ...content.benefitsSection };
  const benefitItems = benefitsSection.items?.length ? benefitsSection.items : FB.benefitsSection.items;
  const spotlights = content.spotlights?.length ? content.spotlights : FB.spotlights;
  const quoteCta = { ...FB.quoteCta, ...content.quoteCta };
  const quoteCtaContent = [quoteCta];

  const introParagraphs = intro.paragraphs?.length ? intro.paragraphs : FB.intro.paragraphs;

  return (
    <main className="flex flex-1 flex-col bg-white">
      <section className="relative isolate min-h-[min(64vh,518px)] overflow-hidden bg-[#1c2430] text-white">
        <Image
          src={hero.image || FB.hero.image}
          alt={hero.imageAlt || ""}
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/15 to-transparent"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex min-h-[min(64vh,518px)] max-w-7xl flex-col justify-center px-6 py-12 sm:px-8 lg:px-10 lg:py-14">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/70">
            <Link href="/" className="transition-colors hover:text-[#fdbf3e]">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-white/90">{hero.breadcrumbCurrent}</span>
          </nav>

          <p className="inline-flex w-fit items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#fdbf3e] backdrop-blur-sm">
            {hero.badge}
          </p>

          <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            {hero.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/90 sm:text-lg">{hero.description}</p>
          <p className="mt-4 max-w-2xl text-base font-semibold text-[#fdbf3e] sm:text-lg">{hero.highlight}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={hero.primaryCtaHref || "/estimate"}
              className="inline-flex items-center justify-center rounded-md bg-[#fdbf3e] px-6 py-3.5 text-sm font-bold text-blue transition-colors hover:bg-[#e5ad38]"
            >
              {hero.primaryCtaText}
            </Link>
            <Link
              href={hero.secondaryCtaHref || "/contact-us"}
              className="inline-flex items-center justify-center rounded-md border-2 border-white/40 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-white/15"
            >
              {hero.secondaryCtaText}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16 lg:py-[70px]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-teal">{intro.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold text-blue sm:text-4xl">{intro.title}</h2>
            <span className="mt-3 block h-1 w-16 bg-teal" aria-hidden="true" />
            {introParagraphs.map((paragraph, i) => (
              <p key={i} className={`text-[15px] leading-7 text-blue/70${i === 0 ? " mt-5" : " mt-4"}`}>
                {paragraph}
              </p>
            ))}
            <Link
              href={intro.ctaHref || "/contact-us"}
              className="mt-7 inline-flex items-center justify-center rounded-md bg-teal px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-blue"
            >
              {intro.ctaText}
            </Link>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-greylight shadow-[0_12px_36px_rgba(34,30,83,0.12)]">
            <Image
              src={intro.image || FB.intro.image}
              alt={intro.imageAlt || FB.intro.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="bg-greylight py-14 sm:py-16 lg:py-[70px]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-teal">{benefitsSection.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold text-blue sm:text-4xl">{benefitsSection.title}</h2>
            <span className="mx-auto mt-3 block h-1 w-16 bg-teal" aria-hidden="true" />
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {benefitItems.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl bg-white px-5 py-6 shadow-[0_6px_22px_rgba(34,30,83,0.06)]"
              >
                <span className="mb-3 block h-0.5 w-10 bg-teal" aria-hidden="true" />
                <h3 className="text-lg font-bold text-blue">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-blue/70">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {spotlights.map((spotlight, index) => {
        const sectionBg = index % 2 === 0 ? "bg-white" : "bg-greylight";
        const thumbnailBg = spotlight.thumbnailBg || (index % 2 === 0 ? "bg-greylight" : "bg-white");
        return (
          <section key={spotlight.title} className={`${sectionBg} py-14 sm:py-16 lg:py-[70px]`}>
            <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-sm font-bold uppercase tracking-[0.12em] text-teal">
                  {spotlight.eyebrow || "Pattern Spotlight"}
                </p>
                <h2 className="mt-3 text-3xl font-bold text-blue sm:text-4xl">{spotlight.title}</h2>
                <span className="mx-auto mt-3 block h-1 w-16 bg-teal" aria-hidden="true" />
                <p className="mt-5 text-[15px] leading-7 text-blue/70">{spotlight.description}</p>
              </div>

              <PatternSpotlightGallery images={spotlight.images || []} thumbnailBg={thumbnailBg} />
            </div>
          </section>
        );
      })}

      <div className="pb-10 sm:pb-14">
        <QuoteCtaSection content={quoteCtaContent} />
      </div>
    </main>
  );
}