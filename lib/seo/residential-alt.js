/**
 * FS-15: ALT text for residential project images (client-safe: no SITE_URL import).
 */
/** Project number from the slug ("12-project") or, failing that, the title ("12 - Project"). */
export function residentialProjectNumber(project) {
  const href = typeof project?.href === "string" ? project.href : "";
  const fromHref = href.match(/\/residential\/(\d+)-project\/?$/);
  if (fromHref) return fromHref[1];
  const fromSlug = String(project?.slug || "").match(/^(\d+)-project$/);
  if (fromSlug) return fromSlug[1];
  const fromTitle = String(project?.title || "").match(/^\s*(\d+)\s*-\s*Project/i);
  return fromTitle ? fromTitle[1] : null;
}

/** "Residential flooring installation project N by FMP Flooring"; falls back to `fallback` if N is unknown. */
export function residentialProjectAlt(project, fallback) {
  const n = residentialProjectNumber(project);
  return n ? `Residential flooring installation project ${n} by FMP Flooring` : fallback;
}
