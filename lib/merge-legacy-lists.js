/** Merge CMS lists with commit 30782f9 fallbacks so no 30782f9 items are dropped. */

export function normalizeKey(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/&amp;/g, "and")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function mergeItemLists(cmsItems, fallbackItems, getKey) {
  const fallback = Array.isArray(fallbackItems) ? fallbackItems : [];
  const cms = Array.isArray(cmsItems) ? cmsItems : [];
  if (!fallback.length) return cms;
  const seen = new Set(fallback.map((item) => getKey(item)).filter(Boolean));
  const out = fallback.slice();
  for (const item of cms) {
    const key = getKey(item);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

function firstSection(value) {
  if (!value) return null;
  return Array.isArray(value) ? value[0] || null : value;
}

function wrapSection(section) {
  return section ? [section] : null;
}

function questionKey(item) {
  if (typeof item === "string") return normalizeKey(item);
  return normalizeKey(item?.question || item?.title || item?.name || "");
}

export function mergeFaqSection(cms, fallback) {
  const fb = firstSection(fallback);
  const cm = firstSection(cms);
  if (!fb?.items?.length) return cms?.length ? cms : fallback;
  // Use the 30782f9 questions only, in that order. Appending CMS items added
  // near-duplicates (e.g. "Do you offer free estimates?" next to the longer
  // 30782f9 wording).
  return wrapSection({
    ...(cm || {}),
    ...fb,
    items: fb.items,
  });
}

export function mergeSectionList(cms, fallback, listKey, getKey) {
  const fb = firstSection(fallback);
  const cm = firstSection(cms);
  if (!fb?.[listKey]?.length) return cms?.length ? cms : fallback;
  const keyOf =
    getKey ||
    ((item) =>
      normalizeKey(
        item?.title ||
          item?.name ||
          item?.alt ||
          item?.src ||
          item?.image ||
          item?.href ||
          item?.label ||
          "",
      ) || normalizeKey(JSON.stringify(item)));
  return wrapSection({
    ...(cm || {}),
    ...fb,
    [listKey]: mergeItemLists(cm?.[listKey], fb[listKey], keyOf),
  });
}

export function mergeCategoryCards(cms, fallback) {
  const fb = firstSection(fallback);
  const cm = firstSection(cms);
  if (!fb?.blocks?.length) return cms?.length ? cms : fallback;
  const blocks = fb.blocks.map((block, index) => {
    const cmsBlock = cm?.blocks?.[index] || {};
    return {
      ...cmsBlock,
      ...block,
      items: mergeItemLists(
        cmsBlock.items,
        block.items,
        (item) => normalizeKey(item?.title || item?.label || item?.href || item?.image || ""),
      ),
    };
  });
  if (cm?.blocks?.length > fb.blocks.length) {
    blocks.push(...cm.blocks.slice(fb.blocks.length));
  }
  return wrapSection({ ...(cm || {}), ...fb, blocks });
}
