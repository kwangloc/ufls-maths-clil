// Maths terms for each grade that has them, behind one shape so the Maths
// terms pages need not know where a grade's data comes from.
//
//   Grade 6  content.json + volume2Terms.json, chapters in constants/chapterMeta.js
//   Grades 7, 8, 9  data/grade<N>Terms.json (scripts/import-grade-terms.mjs)
//
// To add a grade: run the importer for it, import its JSON here and add it to
// IMPORTED, then add the grade to READY_GRADES[PAGES.TERMS] in routing.js.
import content from "./data/content.json";
import volume2Terms from "./data/volume2Terms.json";
import grade7 from "./data/grade7Terms.json";
import grade8 from "./data/grade8Terms.json";
import grade9 from "./data/grade9Terms.json";
import { VOLUMES, getChapterIdForLesson } from "./constants/chapterMeta";
import { t } from "./i18n";

const IMPORTED = [grade7, grade8, grade9];

export function lessonNumberOf(lesson) {
  return Number(/^Lesson\s+(\d+)/.exec(lesson ?? "")?.[1]) || null;
}

function chapterShortLabel(volumes, chapterId) {
  const chapter = volumes
    .flatMap((volume) => volume.chapters)
    .find((item) => item.id === chapterId);
  const roman = /Chapter ([IVXL]+)/.exec(chapter?.label ?? "")?.[1];
  return roman ? t("chapter.short", { roman }) : "";
}

function makeTermSet({ grade, terms, volumes, chapterIdOfLesson }) {
  const lessons = [...new Set(terms.map((term) => term.lesson))];
  const lessonsOfChapter = (chapterId) =>
    lessons
      .filter((lesson) => chapterIdOfLesson(lesson) === chapterId)
      .sort((a, b) => lessonNumberOf(a) - lessonNumberOf(b));
  return {
    grade,
    terms,
    lessons,
    volumes,
    chapterIdOfLesson,
    lessonsOfChapter,
    firstLessonOfChapter: (chapterId) => lessonsOfChapter(chapterId)[0],
    // "lesson-18" -> "Lesson 18: ..."
    lessonFromNumber: (number) =>
      lessons.find((lesson) => lessonNumberOf(lesson) === number),
    hasChapter: (chapterId) =>
      volumes.some((volume) => volume.chapters.some((item) => item.id === chapterId)),
    chapterShortLabel: (chapterId) => chapterShortLabel(volumes, chapterId),
  };
}

const grade6 = makeTermSet({
  grade: 6,
  terms: [...content.terms, ...volume2Terms].map((term) => ({ ...term, grade: 6 })),
  volumes: VOLUMES,
  chapterIdOfLesson: (lesson) => getChapterIdForLesson(lessonNumberOf(lesson)),
});

const TERM_SETS = { 6: grade6 };
for (const data of IMPORTED) {
  const chapterByLesson = Object.fromEntries(
    data.lessons.map((lesson) => [lesson.name, lesson.chapter]),
  );
  TERM_SETS[data.grade] = makeTermSet({
    grade: data.grade,
    terms: data.terms,
    volumes: data.volumes,
    chapterIdOfLesson: (lesson) => chapterByLesson[lesson],
  });
}

// The term set of a grade; grade 6 for a grade without terms.
export function getTermSet(grade) {
  return TERM_SETS[grade] ?? grade6;
}

// Every grade's terms together, lowest grade first, for the term searches:
// a search on any grade's page finds terms of all grades. Each term has
// `grade`, and term ids are unique across grades.
export const ALL_TERMS = Object.keys(TERM_SETS)
  .map(Number)
  .sort((a, b) => a - b)
  .flatMap((grade) => TERM_SETS[grade].terms);
