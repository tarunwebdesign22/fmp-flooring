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
          {/* Markup mirrors the hand-written legal pages in commit 30782f9. */}
          {(page.blocks || []).map((block, index) => {
            const key = block.heading || `block-${index}`;
            const paragraphs = block.paragraphs || [];
            const bullets = block.bullets || [];
            const closing = block.closingParagraphs || [];
            if (!block.heading && !bullets.length && !closing.length) {
              return paragraphs.map((paragraph, pIndex) => (
                <p key={`${key}-${pIndex}`}>{paragraph}</p>
              ));
            }
            return (
              <section key={key}>
                {block.heading ? (
                  <h2 className="text-xl font-bold text-blue">{block.heading}</h2>
                ) : null}
                {paragraphs.map((paragraph, pIndex) => (
                  <p key={`${key}-p-${pIndex}`} className={block.heading || pIndex > 0 ? "mt-3" : undefined}>
                    {paragraph}
                  </p>
                ))}
                {bullets.length ? (
                  <ul className="mt-3 list-disc space-y-2 pl-5">
                    {bullets.map((bullet, bIndex) => (
                      <li key={`${key}-b-${bIndex}`}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
                {closing.map((paragraph, cIndex) => (
                  <p key={`${key}-c-${cIndex}`} className="mt-3">
                    {paragraph}
                  </p>
                ))}
              </section>
            );
          })}
        </div>
      </article>
    </main>
  );
}