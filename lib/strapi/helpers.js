import { getStrapiUrl } from "./client";

export function pick(obj, keys) {
  const out = {};
  for (const key of keys) {
    if (obj?.[key] !== undefined && obj?.[key] !== null) out[key] = obj[key];
  }
  return out;
}

export function textValue(item) {
  if (item == null) return "";
  if (typeof item === "string") return item;
  return item.value ?? item.text ?? "";
}

export function textItems(items) {
  return (items || []).map(textValue).filter(Boolean);
}

export function mediaPath(url) {
  if (!url) return null;
  if (url.startsWith("http") || url.startsWith("/")) return url;
  return `${getStrapiUrl()}${url}`;
}

export function mediaField(field) {
  if (!field) return null;
  const url = field.url || (Array.isArray(field) ? field[0]?.url : null);
  return mediaPath(url);
}