// Reads the worksheet titles from public/worksheet-content*.js (the Volume 1
// chapter files and the Volume 2 file) and writes src/data/worksheetTitles.json
// ({ "lesson-18": "Lesson 18: ...", ... }), so the app can show the same titles
// as worksheet.html without loading every question. Grade 7 and 8
// titles (window.WORKSHEET_SETS_GRADE_<n>) go to src/data/worksheetTitlesGrade<n>.json.
//
// It runs automatically before `npm run dev` and `npm run build`; run
// `npm run worksheet-titles` after editing a title while the dev server is running.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");
const output = join(root, "src", "data", "worksheetTitles.json");
const GRADES = [7, 8];

// worksheet-content.js creates window.WORKSHEET_SETS; the other files
// (worksheet-content-chapter-N.js, worksheet-content-volume-2-full.js) add to it.
const files = readdirSync(publicDir)
  .filter((name) => /^worksheet-content(-[\w-]+)?\.js$/.test(name))
  .sort((a, b) => {
    // The Grade 7 extension assigns into the base set, so load its base first.
    const first = ["worksheet-content.js", "worksheet-content-grade-7.js"];
    const aFirst = first.indexOf(a);
    const bFirst = first.indexOf(b);
    if (aFirst !== bFirst) {
      if (aFirst < 0) return 1;
      if (bFirst < 0) return -1;
      return aFirst - bFirst;
    }
    return a.localeCompare(b, "en", { numeric: true });
  });

const sandbox = { window: {} };
vm.createContext(sandbox);
for (const name of files) {
  vm.runInContext(readFileSync(join(publicDir, name), "utf8"), sandbox, { filename: name });
}

const titlesOf = (sets = {}) =>
  Object.fromEntries(
    Object.entries(sets)
      .filter(([, set]) => typeof set?.title === "string")
      .map(([id, set]) => [id, set.title]),
  );
const titles = titlesOf(sandbox.window.WORKSHEET_SETS);

writeFileSync(output, `${JSON.stringify(titles, null, 2)}\n`);
console.log(`Wrote ${Object.keys(titles).length} worksheet titles to src/data/worksheetTitles.json`);

for (const grade of GRADES) {
  const gradeTitles = titlesOf(sandbox.window[`WORKSHEET_SETS_GRADE_${grade}`]);
  const name = `worksheetTitlesGrade${grade}.json`;
  writeFileSync(join(root, "src", "data", name), `${JSON.stringify(gradeTitles, null, 2)}\n`);
  console.log(`Wrote ${Object.keys(gradeTitles).length} worksheet titles to src/data/${name}`);
}
