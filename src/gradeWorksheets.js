// Worksheets for grades other than 6, indexed from PDFs in
// src/pages/worksheet/grade-<grade>/Chapter_<roman>/. Grade 7 worksheets have
// interactive companions in worksheet.html; other grades use worksheet-view.
//
// File names give each worksheet its place:
//   Lesson_08_Angles_in_Special_Positions.pdf  lesson 8
//   Mixed_Practice_1.pdf                       extra practice for the chapter
//   Chapter_III_Review.pdf                     the chapter review
// Titles come from the grade's lesson names (src/termSets.js), not from here.
const PDFS = import.meta.glob("./pages/worksheet/grade-*/Chapter_*/*.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});

const ROMAN_TO_NUMBER = {
  I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10,
};
const KIND_ORDER = { lesson: 0, mixed: 1, review: 2 };

function toWorksheet(path, pdfUrl) {
  const match = /\/grade-(\d+)\/Chapter_([IVX]+)\/([^/]+)\.pdf$/.exec(path);
  if (!match) return null;
  const [, grade, roman, filename] = match;
  const chapterNumber = ROMAN_TO_NUMBER[roman];
  const chapterId = `chapter-${chapterNumber}`;
  const base = { grade: Number(grade), chapterId, pdfUrl, lessonNumber: null, number: null };

  const lesson = /^Lesson_(\d+)_/.exec(filename);
  if (lesson) {
    const lessonNumber = Number(lesson[1]);
    return { ...base, id: `lesson-${lessonNumber}`, kind: "lesson", lessonNumber };
  }
  const mixed = /^Mixed_Practice_(\d+)$/.exec(filename);
  if (mixed) {
    return { ...base, id: `${chapterId}-mixed-${mixed[1]}`, kind: "mixed", number: Number(mixed[1]) };
  }
  if (filename === `Chapter_${roman}_Review`) {
    return { ...base, id: `${chapterId}-review`, kind: "review" };
  }
  return null;
}

// Study order: by chapter, its lessons, then mixed practice, then the review.
const WORKSHEETS = Object.entries(PDFS)
  .map(([path, url]) => toWorksheet(path, url))
  .filter(Boolean)
  .sort(
    (a, b) =>
      a.grade - b.grade ||
      Number(a.chapterId.slice(8)) - Number(b.chapterId.slice(8)) ||
      KIND_ORDER[a.kind] - KIND_ORDER[b.kind] ||
      (a.lessonNumber ?? a.number ?? 0) - (b.lessonNumber ?? b.number ?? 0),
  );

export function getGradeWorksheets(grade) {
  return WORKSHEETS.filter((worksheet) => worksheet.grade === grade);
}

export function getGradeWorksheet(grade, id) {
  return WORKSHEETS.find((worksheet) => worksheet.grade === grade && worksheet.id === id) ?? null;
}

export function getGradeWorksheetForLesson(grade, lessonNumber) {
  return (
    WORKSHEETS.find(
      (worksheet) => worksheet.grade === grade && worksheet.lessonNumber === lessonNumber,
    ) ?? null
  );
}

export function getGradeWorksheetsForChapter(grade, chapterId) {
  return WORKSHEETS.filter(
    (worksheet) => worksheet.grade === grade && worksheet.chapterId === chapterId,
  );
}

// The worksheets just before and after this one in study order, in its grade.
export function getAdjacentGradeWorksheets(grade, id) {
  const list = getGradeWorksheets(grade);
  const index = list.findIndex((worksheet) => worksheet.id === id);
  if (index < 0) return { previous: null, next: null };
  return { previous: list[index - 1] ?? null, next: list[index + 1] ?? null };
}
