// Imports a fill-the-gap workbook for a grade other than 6:
//
//   node scripts/import-fill-the-gap.mjs [workbook]
//   (default: Math7_Vol1_Fill_The_Gap_Database.xlsx)
//
// writes src/data/fillTheGapGrade<grade>Volume<volume>.json, which
// src/components/FillTheGap.jsx picks up by itself (import.meta.glob).
//
// It reads the "Question_Database" sheet, one question per row, by header name:
//   ID (G7V1_L01_Q01: grade 7, volume 1) | Chapter ("Chapter I: ...") |
//   Lesson_Num | Lesson_EN | Question_Num | Word_Bank_JSON | Exercise_Prompt |
//   Answer_JSON (one answer per blank, in order)
// The chapter's Roman numeral is matched to that grade's chapters in
// src/data/grade<grade>Terms.json (run scripts/import-grade-terms.mjs first).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readSheet } from "./lib/xlsx.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const workbook = path.resolve(
  root,
  process.argv[2] ?? "Math7_Vol1_Fill_The_Gap_Database.xlsx",
);

const [header, ...rows] = readSheet(workbook, "Question_Database");
const column = (name) => {
  const index = header.indexOf(name);
  if (index < 0) throw new Error(`Column "${name}" not found in Question_Database`);
  return index;
};
const COLUMNS = {
  id: column("ID"),
  chapter: column("Chapter"),
  lessonNumber: column("Lesson_Num"),
  lesson: column("Lesson_EN"),
  question: column("Question_Num"),
  wordBank: column("Word_Bank_JSON"),
  prompt: column("Exercise_Prompt"),
  answers: column("Answer_JSON"),
};

const tidy = (text) => String(text ?? "").replace(/\s+/g, " ").trim();
const BLANK = /_{3,}/g;

let grade = null;
let volume = null;
let chapters = null;
const lessons = new Map();
const problems = [];

for (const row of rows) {
  const id = row[COLUMNS.id];
  if (!id) continue;
  const code = /^G(\d+)V(\d+)_/i.exec(id);
  if (!code) throw new Error(`Unreadable ID: ${id}`);
  if (grade === null) {
    [grade, volume] = [Number(code[1]), Number(code[2])];
    const termsFile = path.join(root, "src", "data", `grade${grade}Terms.json`);
    if (!fs.existsSync(termsFile)) {
      throw new Error(`Run "npm run grade-terms -- ${grade}" first: ${termsFile} is missing`);
    }
    chapters = JSON.parse(fs.readFileSync(termsFile, "utf8")).volumes.flatMap(
      (item) => item.chapters,
    );
  }

  const roman = /Chapter\s+([IVXL]+)/i.exec(row[COLUMNS.chapter])?.[1]?.toUpperCase();
  const chapter = chapters.find((item) => item.label === `Chapter ${roman}:`);
  if (!chapter) throw new Error(`${id}: no grade ${grade} chapter "${row[COLUMNS.chapter]}"`);

  const lessonNumber = Number(row[COLUMNS.lessonNumber]);
  if (!lessons.has(lessonNumber)) {
    lessons.set(lessonNumber, {
      lessonNumber,
      chapterId: chapter.id,
      // "Lesson 21 Properties ..." -> "Lesson 21: Properties ..."
      title: tidy(row[COLUMNS.lesson]).replace(/^Lesson\s*(\d+)\s*:?\s*/i, "Lesson $1: "),
      wordBank: JSON.parse(row[COLUMNS.wordBank]).map(tidy),
      exercises: [],
    });
  }
  const lesson = lessons.get(lessonNumber);
  const text = tidy(row[COLUMNS.prompt]);
  const answers = JSON.parse(row[COLUMNS.answers]).map(tidy);
  const blanks = text.match(BLANK)?.length ?? 0;
  if (blanks !== answers.length) {
    problems.push(`${id}: ${blanks} blank(s) but ${answers.length} answer(s)`);
  }
  for (const answer of answers) {
    if (!lesson.wordBank.some((word) => word.toLowerCase() === answer.toLowerCase())) {
      problems.push(`${id}: answer "${answer}" is not in the word bank`);
    }
  }
  lesson.exercises.push({ question: Number(row[COLUMNS.question]), text, answers });
}

const data = [...lessons.values()]
  .sort((a, b) => a.lessonNumber - b.lessonNumber)
  .map(({ exercises, ...lesson }) => ({
    ...lesson,
    exercises: exercises
      .sort((a, b) => a.question - b.question)
      .map(({ text, answers }) => ({ text, answers })),
  }));

const output = path.join(root, "src", "data", `fillTheGapGrade${grade}Volume${volume}.json`);
fs.writeFileSync(output, `${JSON.stringify(data, null, 2)}\n`);
for (const problem of problems) console.warn(`fill-the-gap: ${problem}`);
console.log(
  `fill-the-gap: grade ${grade} volume ${volume}: ${data.length} lessons, ` +
    `${data.reduce((sum, lesson) => sum + lesson.exercises.length, 0)} questions -> ` +
    path.relative(root, output),
);
