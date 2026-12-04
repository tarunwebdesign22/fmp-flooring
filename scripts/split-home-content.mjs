import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const pagePath = path.join(root, "app", "(site)", "page.js");
const outPath = path.join(root, "data", "home-page-content.js");

const lines = fs.readFileSync(pagePath, "utf8").split(/\r?\n/);
const start = lines.findIndex((l) => l.startsWith("const heroContent"));
const end = lines.findIndex((l) => l.startsWith("export default function Home"));
if (start < 0 || end < 0) {
  throw new Error("Could not find content block in page.js");
}

const block = lines.slice(start, end).join("\n");
const body = block.replace(/^const /gm, "export const ");

const header = `/** Live homepage copy — source of truth for local Strapi seeds (see fmp-cms generate:homepage-seed). */\n\n`;

fs.writeFileSync(outPath, header + body + "\n", "utf8");
console.log(`Wrote ${outPath} (${end - start} lines)`);