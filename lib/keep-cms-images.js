/** Keep CMS/current image paths; use 30782f9 text everywhere else. */

const IMAGE_KEYS = new Set([
  "backgroundImage",
  "backgroundImages",
  "image",
  "images",
  "src",
  "poster",
  "logo",
  "logos",
  "photo",
  "thumbnail",
  "iconSrc",
]);

function isImageString(value) {
  if (typeof value !== "string" || !value) return false;
  return (
    value.startsWith("/images/") ||
    value.startsWith("/uploads/") ||
    value.startsWith("/_next/") ||
    /\.(png|jpe?g|webp|gif|svg|avif)(\?|$)/i.test(value)
  );
}

export function keepCmsImages(staticValue, cmsValue) {
  if (cmsValue == null) return staticValue;
  if (Array.isArray(staticValue)) {
    if (
      (staticValue.length && staticValue.every(isImageString)) ||
      (Array.isArray(cmsValue) && cmsValue.length && cmsValue.every(isImageString))
    ) {
      return cmsValue.length ? cmsValue : staticValue;
    }
    if (!Array.isArray(cmsValue)) return staticValue;
    return staticValue.map((item, index) => keepCmsImages(item, cmsValue[index]));
  }
  if (staticValue && typeof staticValue === "object") {
    const cmsObj = cmsValue && typeof cmsValue === "object" && !Array.isArray(cmsValue) ? cmsValue : {};
    const out = { ...staticValue };
    for (const key of new Set([...Object.keys(staticValue), ...Object.keys(cmsObj)])) {
      if (IMAGE_KEYS.has(key) || isImageString(cmsObj[key]) || isImageString(staticValue?.[key])) {
        if (cmsObj[key] != null && cmsObj[key] !== "") out[key] = cmsObj[key];
      } else if (staticValue[key] && typeof staticValue[key] === "object") {
        out[key] = keepCmsImages(staticValue[key], cmsObj[key]);
      } else if (key in staticValue) {
        out[key] = staticValue[key];
      }
    }
    return out;
  }
  return staticValue;
}

export function useStaticText(staticSection, cmsSection) {
  const staticList = Array.isArray(staticSection) ? staticSection : staticSection ? [staticSection] : [];
  const cmsList = Array.isArray(cmsSection) ? cmsSection : cmsSection ? [cmsSection] : [];
  if (!staticList.length) return cmsSection;
  return staticList.map((item, index) => keepCmsImages(item, cmsList[index]));
}
