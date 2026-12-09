import JsonLd from "@/components/JsonLd";
import { withCanonical } from "@/lib/site";
import pageSchema from "@/lib/seo/schema/contact-us.json";
import Link from "next/link";
import ContactUsForm from "@/components/ContactUsForm";
import {
  contactDetailsFallback,
  contactFormFallback,
  contactHeroFallback,
} from "@/data/contact-page-fallback";
import { getContactPage } from "@/lib/strapi/contact";

async function baseGenerateMetadata() {
  const cms = await getContactPage();
  return {
    title: cms?.seoTitle || "Contact us | FMP Flooring",
    description:
      cms?.seoDescription ||
      "Get in touch with FMP Flooring for flooring services, estimates, and order support.",
  };
}

function MapPinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 22s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.5-1.1a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 7 9-7" />
    </svg>
  );
}

async function ContactUsPage() {
  const cms = await getContactPage();
  const hero = { ...contactHeroFallback, ...(cms?.hero || {}) };
  const details = { ...contactDetailsFallback, ...(cms?.details || {}) };
  const form = { ...contactFormFallback, ...(cms?.form || {}) };

  return (
    <main className="flex flex-1 flex-col bg-white">
      <section className="relative isolate overflow-hidden bg-blue py-14 text-white sm:py-16 lg:py-[70px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(42,188,175,0.25),transparent_45%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          {hero.eyebrow ? (
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#fdbf3e]">{hero.eyebrow}</p>
          ) : null}
          {hero.title ? (
            <h1 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">{hero.title}</h1>
          ) : null}
          {hero.description ? (
            <p className="mt-5 max-w-3xl text-base leading-7 text-white/90 sm:text-lg">{hero.description}</p>
          ) : null}
          <nav aria-label="Breadcrumb" className="mt-6 text-sm text-white/70">
            <Link href="/" className="transition-colors hover:text-[#fdbf3e]">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span className="text-white">{hero.breadcrumbLabel || "Contact us"}</span>
          </nav>
        </div>
      </section>

      <section className="py-14 sm:py-16 lg:py-[70px]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-10 lg:px-10">
          <aside className="space-y-5">
            <div className="rounded-2xl border border-grey/70 bg-greylight p-6 shadow-[0_8px_26px_rgba(34,30,83,0.08)]">
              <h2 className="text-xl font-bold text-blue">{details.title}</h2>
              <span className="mt-2 block h-1 w-14 bg-teal" aria-hidden="true" />
              <ul className="mt-5 space-y-4">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 text-teal">
                    <MapPinIcon />
                  </span>
                  <span className="text-[15px] leading-7 text-blue/80">{details.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-teal">
                    <PhoneIcon />
                  </span>
                  <a
                    href={details.phoneHref || `tel:${details.phone}`}
                    className="text-[15px] text-blue/80 transition-colors hover:text-teal"
                  >
                    {details.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-teal">
                    <MailIcon />
                  </span>
                  <a
                    href={`mailto:${details.email}`}
                    className="text-[15px] text-blue/80 transition-colors hover:text-teal"
                  >
                    {details.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-grey/70 bg-white p-4 shadow-[0_8px_26px_rgba(34,30,83,0.08)]">
              <iframe
                title="FMP Flooring location map"
                src="https://www.google.com/maps?q=4013+Dearborn+Pl,+Concord,+NC+28027&output=embed"
                className="h-64 w-full rounded-xl border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>

          <section className="rounded-2xl border border-grey/70 bg-white p-6 shadow-[0_14px_40px_rgba(34,30,83,0.1)] sm:p-8">
            <h2 className="text-2xl font-bold text-blue sm:text-3xl">{form.title}</h2>
            <p className="mt-3 text-[15px] leading-7 text-blue/70">{form.description}</p>
            <ContactUsForm />
          </section>
        </div>
      </section>
    </main>
  );
}

/* FS-13: self-referencing canonical (SITE_URL) */
export async function generateMetadata(props) {
  return withCanonical(await baseGenerateMetadata(props), "/contact-us");
}

/* FS-13: JSON-LD from the SEO doc (lib/seo/schema/contact-us.json) */
export default function ContactUsPageWithSchema(props) {
  return (
    <>
      <JsonLd data={pageSchema} />
      <ContactUsPage {...props} />
    </>
  );
}
