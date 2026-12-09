import JsonLd from "@/components/JsonLd";
import { withCanonical } from "@/lib/site";
import pageSchema from "@/lib/seo/schema/about-us.json";
import Image from "next/image";
import Link from "next/link";
import BrandsSection from "@/components/BrandsSection";
import MeetOurTeamSection from "@/components/MeetOurTeamSection";

import { getAboutContent } from "@/lib/cms/pages";
function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.8 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" />
    </svg>
  );
}

export const revalidate = 300;

async function baseGenerateMetadata() {
  const { metadata } = await getAboutContent();
  return metadata;
}

async function AboutUsPage() {
  const {
    heroContent,
    introContent,
    statsContent,
    highlightsIntroContent,
    highlights,
    brandsContent,
    teamContent,
    bottomCtaContent,
  } = await getAboutContent();
  const hero = heroContent[0] || {};
  const intro = introContent[0] || {};
  const stats = statsContent || [];
  const highlightsIntro = highlightsIntroContent[0] || {};
  const bottomCta = bottomCtaContent[0] || {};
  return (
    <main className="flex flex-1 flex-col bg-white">
      <section className="relative isolate overflow-hidden bg-blue py-14 text-white sm:py-16 lg:py-[70px]">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(42,188,175,0.22),transparent_46%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#fdbf3e]">
            {hero.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-white/90 sm:text-lg">
            {hero.description}
          </p>
          <nav aria-label="Breadcrumb" className="mt-6 text-sm text-white/70">
            <Link href="/" className="transition-colors hover:text-[#fdbf3e]">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-white">{hero.breadcrumbLabel}</span>
          </nav>
        </div>
      </section>

      <section className="py-14 sm:py-16 lg:py-[70px]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-teal">{intro.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold text-blue sm:text-4xl">{intro.title}</h2>
              <span className="mt-3 block h-1 w-16 bg-teal" aria-hidden="true" />

              <div className="mt-6 space-y-5 text-[15px] leading-8 text-blue/80">
                {(intro.paragraphs || []).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-grey/60 shadow-[0_16px_42px_rgba(34,30,83,0.14)]">
              <Image
                src={intro.image}
                alt={intro.imageAlt}
                width={1200}
                height={760}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-grey/70 bg-greylight p-6 shadow-[0_10px_30px_rgba(34,30,83,0.08)] sm:p-8 lg:p-10">
            <ul className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3 sm:gap-6">
              {stats.map((stat) => (
                <li key={stat.label}>
                  <p className="text-5xl font-bold tracking-tight text-teal sm:text-6xl">{stat.value}</p>
                  <p className="mt-1 text-sm font-bold text-blue">{stat.label}</p>
                  {stat.stars ? (
                    <span className="mt-2 inline-flex items-center gap-1 text-[#fdbf3e]" aria-label={`${stat.stars} out of 5 stars`}>
                      {Array.from({ length: stat.stars }).map((_, i) => (
                        <StarIcon key={i} />
                      ))}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-greylight py-14 sm:py-16 lg:py-[70px]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="mb-10 text-center sm:mb-12">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-teal">
              {highlightsIntro.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold text-blue sm:text-4xl">{highlightsIntro.title}</h2>
            <span className="mx-auto mt-3 block h-1 w-16 bg-teal" aria-hidden="true" />
          </div>

          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {highlights.map((item) => (
              <li
                key={item.title}
                className="rounded-xl border border-grey/70 bg-white px-6 py-7 shadow-[0_8px_24px_rgba(34,30,83,0.08)]"
              >
                <h3 className="text-lg font-bold text-blue">{item.title}</h3>
                <span className="mt-3 block h-1 w-12 bg-[#fdbf3e]" aria-hidden="true" />
                <p className="mt-4 text-[15px] leading-7 text-blue/75">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BrandsSection content={brandsContent} />
      <MeetOurTeamSection content={teamContent} />

      <section className="py-14 sm:py-16 lg:py-[70px]">
        <div className="mx-auto max-w-5xl px-6 text-center sm:px-8 lg:px-10">
          <h2 className="text-3xl font-bold text-blue sm:text-4xl">
            {bottomCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-[15px] leading-7 text-blue/75 sm:text-base">
            {bottomCta.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {(bottomCta.buttons || []).map((button, index) => (
              <Link
                key={`${button.href}-${button.label}`}
                href={button.href}
                className={
                  index === 0
                    ? "inline-flex items-center justify-center rounded bg-teal px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-blue"
                    : "inline-flex items-center justify-center rounded bg-teal px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-blue hover:text-white"
                }
              >
                {button.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

/* FS-13: self-referencing canonical (SITE_URL) */
export async function generateMetadata(props) {
  return withCanonical(await baseGenerateMetadata(props), "/about-us");
}

/* FS-13: JSON-LD from the SEO doc (lib/seo/schema/about-us.json) */
export default function AboutUsPageWithSchema(props) {
  return (
    <>
      <JsonLd data={pageSchema} />
      <AboutUsPage {...props} />
    </>
  );
}
