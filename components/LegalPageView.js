import Link from "next/link";

export default function LegalPageView({ page, documentTitle }) {
  const hero = page.hero || {};

  return (
    <main className="flex flex-1 flex-col bg-white">
      <section className="border-b border-grey bg-greylight">
        <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
          {hero.eyebrow ? (
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-teal">{hero.eyebrow}</p>
          ) : null}
          <h1 className="mt-3 text-3xl font-bold text-blue sm:text-4xl">
            {hero.title || documentTitle}
          </h1>
          <span className="mt-3 block h-1 w-16 bg-teal" aria-hidden="true" />
          <nav aria-label="Breadcrumb" className="mt-5 text-sm text-blue/60">
            <Link href="/" className="transition-colors hover:text-teal">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-blue">{hero.breadcrumbLabel || documentTitle}</span>
          </nav>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-6 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        <div className="space-y-8 text-[15px] leading-7 text-blue/80">
          {(page.blocks || []).map((block, index) => (
            <section key={block.heading || `block-${index}`} className="space-y-4">
              {block.heading ? (
                <h2 className="text-xl font-bold text-blue sm:text-2xl">{block.heading}</h2>
              ) : null}
              {block.paragraphs?.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
              {block.bullets?.length ? (
                <ul className="list-disc space-y-2 pl-5">
                  {block.bullets.map((bullet) => (
                    <li key={bullet.slice(0, 48)}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}