import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaSection from "@/components/CtaSection";
import FederalMarquee from "@/components/FederalMarquee";
import { getBlogPostBySlug, getPublishedBlogPosts, isLegacyWpUrl, STRAPI_URL } from "@/lib/strapi";

export const dynamic = "force-dynamic";

const ctaContent = [
  {
    headlineWhite: "Get a Free",
    headlineTeal: "Flooring Estimate",
    description:
      "Talk with a flooring expert about LVP, laminate, hardwood, tile, and more. Free in-home consultations available.",
    phone: "+1 9802521648",
    phoneHref: "tel:+19802521648",
    buttonText: "Free In-Home Estimate",
    buttonHref: "/estimate",
    backgroundImage: "/images/Hero-Image.jpg",
  },
];

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) return { title: "Blog | FMP Flooring" };

  return {
    title: post.seoTitle || `${post.title} | FMP Flooring Blog`,
    description: post.seoDescription || post.excerpt || post.title,
  };
}

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function getBlockImage(block) {
  const media = block.image;
  const image = Array.isArray(media) ? media[0] : media;
  const legacy = isLegacyWpUrl(block.imageUrl) ? null : block.imageUrl;
  const url = image?.url || legacy;

  if (!url) return null;
  return url.startsWith("http") ? url : `${STRAPI_URL}${url}`;
}

function slugifyHeading(text = "") {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function buildTableOfContents(blocks = []) {
  let section = 0;
  let subsection = 0;

  return blocks
    .filter((block) => block.heading)
    .map((block) => {
      if (block.headingLevel === "h3") {
        subsection += 1;
        return {
          ...block,
          id: slugifyHeading(block.heading),
          number: section ? `${section}.${subsection}` : `${subsection}`,
          level: 3,
        };
      }

      section += 1;
      subsection = 0;
      return {
        ...block,
        id: slugifyHeading(block.heading),
        number: `${section}`,
        level: 2,
      };
    });
}

function ArticleBlock({ block }) {
  const imageUrl = getBlockImage(block);
  const Heading = block.headingLevel === "h3" ? "h3" : "h2";

  return (
    <section className="space-y-5">
      {block.heading ? (
        <Heading
          id={slugifyHeading(block.heading)}
          className={
            Heading === "h2"
              ? "pt-5 text-2xl font-bold leading-tight text-blue sm:text-3xl"
              : "pt-3 text-xl font-bold leading-tight text-blue sm:text-2xl"
          }
        >
          {block.heading}
        </Heading>
      ) : null}

      {Array.isArray(block.paragraphs) &&
        block.paragraphs.map((paragraph) =>
          paragraph.value ? (
            <p key={paragraph.id || paragraph.value} className="text-[15px] leading-8 text-blue/80 sm:text-base">
              {paragraph.value}
            </p>
          ) : null
        )}

      {Array.isArray(block.bullets) && block.bullets.length > 0 ? (
        <ul className="list-disc space-y-3 pl-6 text-[15px] leading-8 text-blue/80 sm:text-base">
          {block.bullets.map((bullet) =>
            bullet.value ? <li key={bullet.id || bullet.value}>{bullet.value}</li> : null
          )}
        </ul>
      ) : null}

      {imageUrl ? (
        <figure className="space-y-2">
          <div className="relative aspect-[16/9] overflow-hidden border border-grey/60 bg-greylight">
            <Image
              src={imageUrl}
              alt={block.imageAlt || block.imageCaption || block.heading || "FMP Flooring article image"}
              fill
              unoptimized
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>
          {block.imageCaption ? (
            <figcaption className="text-center text-sm text-blue/60">
              {block.imageCaption}
            </figcaption>
          ) : null}
        </figure>
      ) : null}
    </section>
  );
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) notFound();

  const tableOfContents = buildTableOfContents(post.blocks || []);

  const author = post.author || null;
  const authorMedia = author?.photo;
  const authorImage = Array.isArray(authorMedia) ? authorMedia[0] : authorMedia;
  const authorImageUrl = authorImage?.url || author?.legacyPhotoUrl || null;
  const authorPhoto = authorImageUrl
    ? authorImageUrl.startsWith("http")
      ? authorImageUrl
      : `${STRAPI_URL}${authorImageUrl}`
    : null;

  const allPosts = await getPublishedBlogPosts();
  const related = allPosts
    .filter((item) => item.slug !== post.slug && item.category === post.category)
    .slice(0, 3);

  const relatedFallback =
    related.length > 0
      ? related
      : allPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <main className="flex flex-1 flex-col bg-white">
      <section className="relative isolate overflow-hidden bg-blue text-white">
        <div className="absolute inset-0">
          <Image
            src={post.image}
            alt=""
            fill
            priority
            unoptimized
            className="object-cover opacity-35"
            sizes="100vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-blue/85 via-blue/90 to-blue"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-4xl px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-[70px]">
          <nav aria-label="Breadcrumb" className="text-sm text-white/70">
            <Link href="/" className="transition-colors hover:text-[#fdbf3e]">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <Link href="/blog" className="transition-colors hover:text-[#fdbf3e]">
              Blog
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-white">Article</span>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {post.category ? (
              <span className="bg-teal px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                {post.category}
              </span>
            ) : null}
            <time
              className="text-xs font-semibold uppercase tracking-[0.1em] text-white/75"
              dateTime={post.date}
            >
              {post.dateLabel || post.date}
            </time>
          </div>

          <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem]">
            {post.title}
          </h1>
        </div>
      </section>

      <FederalMarquee />

      <article className="py-14 sm:py-16 lg:py-[70px]">
        <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-10">
          <div className="relative aspect-[16/9] overflow-hidden border border-grey/60 bg-greylight">
            <Image
              src={post.image}
              alt={post.title}
              fill
              unoptimized
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
              priority
            />
          </div>

          {tableOfContents.length > 0 ? (
            <nav className="my-10 overflow-hidden rounded border border-grey/70 bg-white" aria-label="Table of Contents">
              <div className="border-b border-grey/70 px-6 py-5">
                <h2 className="text-xl font-bold text-blue">Table of Contents</h2>
              </div>
              <ol className="space-y-3 px-6 py-6">
                {tableOfContents.map((item) => (
                  <li
                    key={item.id}
                    className={`flex gap-3 text-[15px] leading-7 text-blue ${
                      item.level === 3 ? "ml-6" : ""
                    }`}
                  >
                    <span className="shrink-0 font-semibold text-teal">{item.number}.</span>
                    <a href={`#${item.id}`} className="transition-colors hover:text-teal">
                      {item.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <div className="mt-8 space-y-8 text-[15px] leading-8 text-blue/80 sm:mt-10 sm:text-base">
            {post.excerpt ? <p>{post.excerpt}</p> : null}

            {Array.isArray(post.blocks)
              ? post.blocks.map((block, index) => (
                  <ArticleBlock key={block.id || index} block={block} />
                ))
              : null}
          </div>

          {author ? (
            <section className="mt-12 border-t border-grey/70 pt-8" aria-label="About the author">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                {authorPhoto ? (
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border border-grey/70 bg-greylight">
                    <Image
                      src={authorPhoto}
                      alt={author.name || "Article author"}
                      fill
                      unoptimized
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                ) : (
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-greylight text-3xl font-bold text-blue">
                    {(author.name || "A").charAt(0)}
                  </div>
                )}
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-teal">
                    About the Author
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-blue">{author.name}</h2>
                  {author.bio ? (
                    <p className="mt-3 max-w-3xl text-[15px] leading-7 text-blue/75">
                      {author.bio}
                    </p>
                  ) : null}
                </div>
              </div>
            </section>
          ) : null}

          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-grey/70 pt-8">
            <Link
              href="/estimate"
              className="inline-flex items-center gap-2 bg-teal px-5 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-blue"
            >
              Get a Free Estimate
              <ArrowIcon />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded bg-blue px-5 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-teal hover:text-white"
            >
              Back to Blog
            </Link>
          </div>
        </div>
      </article>

      {relatedFallback.length > 0 ? (
        <section className="border-t border-grey/60 bg-greylight py-14 sm:py-16 lg:py-[70px]">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
            <div className="mb-8 text-center sm:mb-10">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-teal">Keep Reading</p>
              <h2 className="mt-3 text-3xl font-bold text-blue sm:text-4xl">Related Articles</h2>
              <span className="mx-auto mt-3 block h-1 w-16 bg-teal" aria-hidden="true" />
            </div>

            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {relatedFallback.map((item) => (
                <li key={item.slug}>
                  <article className="group flex h-full flex-col overflow-hidden border border-grey/60 bg-white transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(34,30,83,0.12)]">
                    <Link
                      href={item.href}
                      className="relative block aspect-[16/10] overflow-hidden bg-greylight"
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col px-5 py-5">
                      <time
                        className="text-xs font-semibold uppercase tracking-[0.1em] text-teal"
                        dateTime={item.date}
                      >
                        {item.dateLabel || item.date}
                      </time>
                      <h3 className="mt-2 text-lg font-bold leading-snug text-blue">
                        <Link href={item.href} className="hover:text-teal">
                          {item.title}
                        </Link>
                      </h3>
                      <Link
                        href={item.href}
                        className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-teal hover:text-blue"
                      >
                        Read Article
                        <ArrowIcon />
                      </Link>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CtaSection content={ctaContent} />
    </main>
  );
}
