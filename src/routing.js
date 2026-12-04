// Page ids and URL building shared by the app and the site header, which also
// runs on the standalone worksheet.html page. Keep this file
// free of data imports so those pages stay small.

export const PAGES = {
  HOME: "home",
  TERMS: "terms",
  TERMS_CHAPTER: "terms-chapter",
  TERMS_LESSON: "terms-lesson",
  FLASHCARDS: "flashcards",
  FLASHCARDS_CHAPTER: "flashcards-chapter",
  WORKSHEETS: "worksheets",
  WORKSHEETS_CHAPTER: "worksheets-chapter",
  // One PDF worksheet of a grade other than 6 (Grade 6 uses worksheet.html).
  WORKSHEET_VIEW: "worksheet-view",
  TIPS: "tips",
  TIPS_DETAIL: "tips-detail",
  TALK_MOVES: "talk-moves",
  ABOUT: "about",
};

// labelKey and the RESOURCE_PAGES values are message keys in i18n.js.
export const NAV_ITEMS = [
  { id: PAGES.HOME, labelKey: "nav.home" },
  { id: PAGES.TERMS, labelKey: "nav.terms" },
  { id: PAGES.FLASHCARDS, labelKey: "nav.flashcards" },
  { id: PAGES.WORKSHEETS, labelKey: "nav.worksheets" },
  { id: PAGES.TIPS, labelKey: "nav.tips" },
  { id: PAGES.ABOUT, labelKey: "nav.about" },
];

export const GRADES = [6, 7, 8, 9];

// Grades with content in each section; the others say "Coming soon". Grades
// other than 6 get their Maths terms and flashcards from src/termSets.js and
// their worksheets from src/gradeWorksheets.js.
const READY_GRADES = {
  [PAGES.TERMS]: [6, 7, 8, 9],
  [PAGES.FLASHCARDS]: [6, 7, 8, 9],
  [PAGES.WORKSHEETS]: [6, 7, 8],
};

export function isGradeReady(page, grade) {
  return (READY_GRADES[getNavSection(page)] ?? [6]).includes(grade);
}

// Sections that have a grade menu, with the message key of their display name.
export const RESOURCE_PAGES = {
  [PAGES.TERMS]: "section.terms",
  [PAGES.FLASHCARDS]: "section.flashcards",
  [PAGES.WORKSHEETS]: "section.worksheets",
};

// Pages that show one chapter, mapped to the chapter list they belong to.
export const CHAPTER_PAGES = {
  [PAGES.TERMS_CHAPTER]: PAGES.TERMS,
  [PAGES.FLASHCARDS_CHAPTER]: PAGES.FLASHCARDS,
  [PAGES.WORKSHEETS_CHAPTER]: PAGES.WORKSHEETS,
};

// The top-level menu item a page belongs to, so the menu can highlight it.
const NAV_SECTION = {
  [PAGES.TERMS_CHAPTER]: PAGES.TERMS,
  [PAGES.TERMS_LESSON]: PAGES.TERMS,
  [PAGES.FLASHCARDS_CHAPTER]: PAGES.FLASHCARDS,
  [PAGES.WORKSHEETS_CHAPTER]: PAGES.WORKSHEETS,
  [PAGES.WORKSHEET_VIEW]: PAGES.WORKSHEETS,
  [PAGES.TIPS_DETAIL]: PAGES.TIPS,
  [PAGES.TALK_MOVES]: PAGES.TIPS,
};

export function getNavSection(page) {
  return NAV_SECTION[page] ?? page;
}

// "Lesson 18: Equilateral triangle..." -> "lesson-18"; "all" stays "all".
export function lessonToSlug(lesson) {
  const number = /^Lesson (\d+)/.exec(lesson)?.[1];
  return number ? `lesson-${number}` : lesson;
}

// Pages whose URL carries the grade (when it is not 6).
const GRADE_PAGES = new Set([
  ...Object.keys(RESOURCE_PAGES),
  PAGES.TERMS_CHAPTER,
  PAGES.TERMS_LESSON,
  PAGES.FLASHCARDS_CHAPTER,
  PAGES.WORKSHEETS_CHAPTER,
  PAGES.WORKSHEET_VIEW,
]);

export function buildUrl({ page, chapter, lesson, tip, move, worksheet, grade = 6 }) {
  if (page === PAGES.HOME) return "/";
  const params = new URLSearchParams({ page });
  if (GRADE_PAGES.has(page) && grade !== 6) params.set("grade", grade);
  if (CHAPTER_PAGES[page]) params.set("chapter", chapter);
  if (page === PAGES.TERMS_LESSON) params.set("lesson", lessonToSlug(lesson));
  if (page === PAGES.TIPS_DETAIL && tip) params.set("tip", tip);
  if (page === PAGES.TALK_MOVES && move) params.set("move", move);
  if (page === PAGES.WORKSHEET_VIEW && worksheet) params.set("worksheet", worksheet);
  return `/?${params.toString()}`;
}

// True for an ordinary left click. Ctrl/Cmd/Shift/middle clicks are left to the
// browser so links still open in a new tab or window.
export function isPlainLeftClick(event) {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}
