// Lists the term illustrations in public/term-images so the Maths terms page
// can show them without any code changes.
//
// Name a picture lesson-<lesson number>-<English term>, the term in lowercase
// with every run of spaces or symbols replaced by "-" (see termImageName in
// src/termImages.js). The lesson number keeps apart terms that appear in more
// than one lesson, such as Square or Rectangle. For example:
//   Lesson 1 "Do not belong to"   -> public/term-images/lesson-1-do-not-belong-to.png
//   Lesson 18 "Square"            -> public/term-images/lesson-18-square.png
// A file named after the term alone (square.png) is used for any lesson
// without its own picture. .png, .jpg, .jpeg, .webp and .svg all work.
//
// This writes src/data/termImages.json. It runs automatically before
// `npm run dev` and `npm run build`; run `npm run term-images` after adding
// pictures while the dev server is running.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const folder = path.join(projectRoot, "public", "term-images");
const output = path.join(projectRoot, "src", "data", "termImages.json");
const EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp", ".svg"]; // preferred first
const SAFE_NAME = /^[a-z0-9-]+$/;

const images = {};
const warnings = [];

if (fs.existsSync(folder)) {
  const files = fs
    .readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name);

  for (const extension of EXTENSIONS) {
    for (const file of files) {
      if (path.extname(file).toLowerCase() !== extension) continue;
      const name = path.basename(file, path.extname(file));
      if (!SAFE_NAME.test(name)) {
        warnings.push(`skipped "${file}": use only lowercase letters, numbers and "-"`);
        continue;
      }
      if (!images[name]) images[name] = `/term-images/${encodeURIComponent(file)}`;
    }
  }
}

const sorted = Object.fromEntries(
  Object.entries(images).sort(([a], [b]) => a.localeCompare(b)),
);
fs.writeFileSync(output, `${JSON.stringify(sorted, null, 2)}\n`);
for (const warning of warnings) console.warn(`term-images: ${warning}`);
console.log(`term-images: ${Object.keys(sorted).length} picture(s) listed in src/data/termImages.json`);
