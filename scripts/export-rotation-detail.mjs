import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { rotationProduct } from "../data/products/rotation.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(__dirname, "../../fmp-cms/src/seed/closeout-product-details-data.js");

fs.writeFileSync(
  out,
  `/** Auto-generated — run from fmp-flooring: node scripts/export-rotation-detail.mjs */\nmodule.exports = ${JSON.stringify({ rotation: rotationProduct }, null, 2)};\n`,
);

console.log("Wrote", out);