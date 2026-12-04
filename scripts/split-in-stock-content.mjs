import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const pagePath = path.join(root, "app", "(site)", "in-stock-specials", "page.js");
const outPath = path.join(root, "data", "in-stock-specials-content.js");

const lines = fs.readFileSync(pagePath, "utf8").split(/\r?\n/);
const start = lines.findIndex((l) => l.startsWith("const heroContent"));
const end = lines.findIndex((l) => l.startsWith("function PromoStrip"));
if (start < 0 || end < 0) throw new Error("Could not find in-stock content block");

const block = lines.slice(start, end).join("\n");
const body = block.replace(/^const /gm, "export const ");

const header = `/** In-stock page copy for local Strapi (see fmp-cms in-stock specials seed). */\n\n`;

fs.writeFileSync(outPath, header + body + "\n", "utf8");
console.log(`Wrote ${outPath}`);