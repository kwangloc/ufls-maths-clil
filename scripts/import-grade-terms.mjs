// Imports the Maths terms of another grade from its own workbook:
//
//   node scripts/import-grade-terms.mjs 7      (npm run grade-terms -- 7)
//
// reads   grade 7/Maths terms grade 7.xlsx     (first sheet)
//         grade 7/images/g7-ch<chapter>-<nn>-<term>.png
// writes  src/data/grade7Terms.json
//         public/term-images/grade-7/<same file names>
//
// The sheet layout (columns by position, as in the grade 7 file):
//   A number | B "Bài 1: ...\nLesson 1: ..." | C Vietnamese | D English | E example | F IPA
// A row whose first cell starts with "TẬP" starts a volume, one starting with
// "CHƯƠNG" a chapter, e.g. "CHƯƠNG I: SỐ HỮU TỈ (CHAPTER I: RATIONAL NUMBERS)"
// or, in grades 8 and 9, the English title on a second line without brackets.
// A blank lesson cell continues the lesson above (merged cells).
//
// Pictures are matched by position: the n-th term of chapter c gets the file
// starting "g<grade>-ch<c>-<nn>-". The rest of the name is only checked against
// the English term, and a mismatch is reported.
//
// Grade 6 is not imported here; it comes from "Materials for MathsCLILweb.xlsx"
// through scripts/import_excel.py.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readSheet } from "./lib/xlsx.mjs";

const grade = Number(process.argv[2]);
if (!Number.isInteger(grade) || grade < 7) {
  console.error("Usage: node scripts/import-grade-terms.mjs <grade, e.g. 7>");
  process.exit(1);
}

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(root, `grade ${grade}`);
const workbook = path.join(sourceDir, `Maths terms grade ${grade}.xlsx`);
const imageSource = path.join(sourceDir, "images");
const imageTarget = path.join(root, "public", "term-images", `grade-${grade}`);
const output = path.join(root, "src", "data", `grade${grade}Terms.json`);

// ── Building the grade's data ────────────────────────────────────────────────
const tidy = (text) => text.replace(/\s+/g, " ").trim();

// "TOPIC" for the coloured dot on chapter cards (see .chapter-dot-- in styles.css).
function topicOf(title) {
  if (/DATA|PROBABILIT|STATISTIC|EVENT/i.test(title)) return "data";
  if (/ANGLE|LINE|TRIANGLE|SOLID|SHAPE|CIRCLE|QUADRILATERAL|POLYGON|GEOMETR|PRISM|PYRAMID|CYLINDER|CONE|SPHERE/i.test(title))
    return "geometry";
  return "number";
}

// "Bài 1: Tập hợp ...\nLesson 1: Set of rational numbers" -> both names.
function parseLesson(cell) {
  const lines = cell.split("\n").map(tidy).filter(Boolean);
  const english = lines.find((line) => /^Lesson\s*\d+/i.test(line)) ?? "";
  const vietnamese = lines.find((line) => /^Bài\s*\d+/i.test(line)) ?? "";
  const number = /\d+/.exec(english || vietnamese)?.[0];
  // Always "Lesson 21: Title", even where the sheet left out the colon.
  const name = english.replace(/^Lesson\s*(\d+)\s*:?\s*/i, `Lesson ${number}: `);
  return { number: Number(number), name, nameVi: vietnamese };
}

const slug = (text) =>
  String(text ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const rows = readSheet(workbook);
const volumes = [];
const lessons = [];
const terms = [];
const warnings = [];
let volume = null;
let chapter = null;
let lesson = null;
let termInChapter = 0;

const imageFiles = fs.existsSync(imageSource) ? fs.readdirSync(imageSource) : [];
fs.rmSync(imageTarget, { recursive: true, force: true });
fs.mkdirSync(imageTarget, { recursive: true });

for (const [first = "", lessonCell = "", vietnamese = "", english = "", example = "", ipa = ""] of rows) {
  if (/^TẬP\s*\d+/i.test(first)) {
    const number = /\d+/.exec(first)[0];
    volume = { id: `volume-${number}`, label: `Volume ${number}`, chapters: [] };
    volumes.push(volume);
    continue;
  }
  if (/^CHƯƠNG/i.test(first)) {
    // "CHƯƠNG I: ... (CHAPTER I: ...)" (grade 7) or "CHƯƠNG I: ...\nCHAPTER I: ..." (grades 8, 9).
    const match =
      /^CHƯƠNG\s+([IVXL]+)\s*:\s*(.*?)\s*\(CHAPTER\s+[IVXL]+\s*:\s*(.*)\)\s*$/is.exec(first) ??
      /^CHƯƠNG\s+([IVXL]+)\s*:\s*(.*?)\s*\n\s*CHAPTER\s+[IVXL]+\s*:\s*(.*?)\s*$/is.exec(first);
    if (!match) throw new Error(`Unreadable chapter row: ${first}`);
    const [, roman, titleVi, title] = match;
    if (!volume) {
      volume = { id: "volume-1", label: "Volume 1", chapters: [] };
      volumes.push(volume);
    }
    const index = volumes.reduce((sum, item) => sum + item.chapters.length, 0) + 1;
    chapter = {
      id: `chapter-${index}`,
      topic: topicOf(title),
      label: `Chapter ${roman.toUpperCase()}:`,
      title: tidy(title).toUpperCase(),
      titleVi: tidy(titleVi),
    };
    volume.chapters.push(chapter);
    termInChapter = 0;
    continue;
  }
  if (!/^\d/.test(first) || !english) continue;
  if (!chapter) throw new Error(`Term before any chapter: ${english}`);

  if (lessonCell) {
    lesson = { ...parseLesson(lessonCell), chapter: chapter.id };
    lessons.push(lesson);
  }
  if (!lesson) throw new Error(`Term before any lesson: ${english}`);

  termInChapter += 1;
  const chapterNumber = Number(chapter.id.split("-")[1]);
  const prefix = `g${grade}-ch${chapterNumber}-${String(termInChapter).padStart(2, "0")}-`;
  const imageFile = imageFiles.find((file) => file.startsWith(prefix));
  let image = null;
  if (imageFile) {
    fs.copyFileSync(path.join(imageSource, imageFile), path.join(imageTarget, imageFile));
    image = `/term-images/grade-${grade}/${encodeURIComponent(imageFile)}`;
    const named = path.basename(imageFile, path.extname(imageFile)).slice(prefix.length);
    if (!slug(english).startsWith(named.split("-")[0])) {
      warnings.push(`"${english}" got picture ${imageFile}; check the order`);
    }
  } else {
    warnings.push(`no picture for "${english}" (${prefix}*)`);
  }

  terms.push({
    id: `g${grade}-${terms.length + 1}`,
    grade,
    chapter: chapter.id,
    lesson: lesson.name,
    vietnamese: tidy(vietnamese),
    english: tidy(english),
    example: tidy(example),
    ipa: tidy(ipa),
    image,
  });
}

fs.writeFileSync(
  output,
  `${JSON.stringify({ grade, source: path.relative(root, workbook), volumes, lessons, terms }, null, 2)}\n`,
);
for (const warning of warnings) console.warn(`grade-terms: ${warning}`);
console.log(
  `grade-terms: grade ${grade}: ${terms.length} terms, ${lessons.length} lessons, ` +
    `${volumes.reduce((sum, item) => sum + item.chapters.length, 0)} chapters, ` +
    `${terms.filter((term) => term.image).length} pictures -> ${path.relative(root, output)}`,
);
