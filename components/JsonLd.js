import { SITE_URL } from "@/lib/site";

/** The SEO doc writes every URL on this base; it is swapped for SITE_URL at render time. */
const DOC_BASE = "https://fmpflooring.com";

function rebase(value) {
  if (typeof value === "string") {
    if (value === DOC_BASE || /^https:\/\/fmpflooring\.com(?=[/#?])/.test(value)) {
      return SITE_URL + value.slice(DOC_BASE.length);
    }
    return value;
  }
  if (Array.isArray(value)) return value.map(rebase);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, rebase(item)]));
  }
  return value;
}

/** Renders one JSON-LD block (server component). */
export default function JsonLd({ data }) {
  const json = JSON.stringify(rebase(data)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
