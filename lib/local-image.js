import fs from "node:fs";
import path from "node:path";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const cache = new Map();

function exists(src) {
  if (cache.has(src)) return cache.get(src);
  let ok = false;
  try {
    const file = path.join(PUBLIC_DIR, decodeURI(src.split("?")[0]));
    ok = fs.statSync(file).isFile();
    if (ok) {
      // Some committed "images" are saved HTML pages; treat those as missing.
      const fd = fs.openSync(file, "r");
      const head = Buffer.alloc(16);
      fs.readSync(fd, head, 0, 16, 0);
      fs.closeSync(fd);
      ok = !/^\s*</.test(head.toString("utf8"));
    }
  } catch {
    ok = false;
  }
  cache.set(src, ok);
  return ok;
}

/**
 * Strapi content references some /images files that are not in /public (renamed or
 * never committed). Keep the CMS path when the file exists, otherwise try the same
 * name with another extension, otherwise use the 30782f9 image passed as fallback.
 * Remote URLs and /uploads paths are returned unchanged. Server-side only.
 */
export function resolveLocalImage(src, fallback) {
  if (typeof src !== "string" || !src.startsWith("/images/")) return src || fallback;
  if (exists(src)) return src;

  const base = src.replace(/(\.(png|jpe?g|webp))+$/i, "");
  for (const ext of [".webp", ".jpg", ".jpeg", ".png"]) {
    if (exists(base + ext)) return base + ext;
  }
  return fallback || src;
}
