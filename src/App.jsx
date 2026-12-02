import React, { useEffect, useMemo, useRef, useState } from "react";
import { Facebook, Mail, BookOpen, Layers, FileText, Lightbulb, Info } from "lucide-react";
import teachingTips from "./data/teachingTips";
import talkMoves from "./data/talkMoves";
import {
  CHAPTERS,
  getChapterIdForLesson,
  getChapterShortLabel,
} from "./constants/chapterMeta";
import { getTermSet, lessonNumberOf } from "./termSets";
import HomePage from "./pages/HomePage";
import TermsPage from "./pages/TermsPage";
import LessonDetailPage from "./pages/LessonDetailPage";
import FlashcardsPage from "./pages/FlashcardsPage";
import WorksheetsPage, {
  WorksheetViewPage,
  WorksheetsChapterPage,
} from "./pages/WorksheetsPage";
import { getGradeWorksheet } from "./gradeWorksheets";
import TipsPage, { TeachingTipDetailPage } from "./pages/TipsPage";
import AboutPage from "./pages/AboutPage";
import TalkMovesPage from "./pages/TalkMovesPage";
import FeedbackForm from "./components/FeedbackForm";
import UserGuideVideo from "./components/UserGuideVideo";
import Breadcrumb from "./components/Breadcrumb";
import SiteHeader from "./components/SiteHeader";
import Starfield, { makeStars } from "./components/Starfield";
import BrandLogo from "./components/BrandLogo";
import { NextSteps, PathSteps } from "./components/LearningPath";
import {
  STEPS,
  getNextStepsForChapter,
  getNextStepsForLesson,
  getPathSteps,
  getGradeNextStepsForChapter,
  getGradeNextStepsForLesson,
  getGradePathSteps,
  getGradePathStepsForWorksheet,
  getGradeNextStepsForWorksheet,
  gradeWorksheetTitle,
} from "./learningPath";
import {
  CHAPTER_PAGES,
  GRADES,
  PAGES,
  RESOURCE_PAGES,
  buildUrl,
  isGradeReady,
} from "./routing";
import { html, t, useT } from "./i18n";

const DEFAULT_CHAPTER = "chapter-1";

// Twinkling background behind every page: sparser than the home hero,
// no shooting stars. Raise the number for more stars.
const SITE_STARS = makeStars(60, 7);
const SITE_GLINTS = [
  { left: 12, top: 18, size: 14, delay: -1 },
  { left: 88, top: 30, size: 12, delay: -3 },
  { left: 70, top: 82, size: 12, delay: -2 },
];
// Grade 6 lesson names, for the Grade 6 learning path (other grades use
// getGradePathSteps and friends).
const GRADE_6_LESSONS = getTermSet(6).lessons;

// Maths terms come in several grades; lesson names repeat between grades
// ("Lesson 1: ..."), so lessons are always looked up in one grade's term set.
function getDefaultLesson(grade = 6) {
  return getTermSet(grade).terms[0]?.lesson || "all";
}

// The first lesson of a chapter that has terms, e.g. "Lesson 1: Set".
function getFirstLessonOfChapter(chapterId, grade = 6) {
  return getTermSet(grade).firstLessonOfChapter(chapterId);
}

// "lesson-18" -> "Lesson 18: Equilateral triangle...". The old "all" view
// no longer exists, so it opens the first lesson.
function lessonFromSlug(slug, grade = 6) {
  if (slug === "all") return getDefaultLesson(grade);
  const number = Number(/^lesson-(\d+)$/.exec(slug ?? "")?.[1]);
  return number ? getTermSet(grade).lessonFromNumber(number) : undefined;
}

// Sub-pages that carry a grade in the URL. A grade without content in that
// section falls back to Grade 6.
const GRADED_SUBPAGES = new Set([
  PAGES.TERMS_CHAPTER,
  PAGES.TERMS_LESSON,
  PAGES.FLASHCARDS_CHAPTER,
  PAGES.WORKSHEETS_CHAPTER,
  PAGES.WORKSHEET_VIEW,
]);

// The URL is the source of truth on load and on Back/Forward. Unknown or
// invalid values fall back to the nearest valid page instead of erroring.
function readRoute(search) {
  const params = new URLSearchParams(search);
  const requestedPage = params.get("page");
  const page = Object.values(PAGES).includes(requestedPage)
    ? requestedPage
    : PAGES.HOME;
  let grade = Number(params.get("grade"));
  if (!GRADES.includes(grade)) grade = 6;
  if (GRADED_SUBPAGES.has(page) && !isGradeReady(page, grade)) grade = 6;
  const route = {
    page,
    chapter: DEFAULT_CHAPTER,
    lesson: getDefaultLesson(grade),
    tip: null,
    move: talkMoves[0].id,
    worksheet: null,
    grade,
  };

  if (CHAPTER_PAGES[route.page]) {
    const chapter = params.get("chapter");
    // Chapters belong to the grade; Grade 6 worksheets use chapterMeta.js.
    const valid =
      route.page === PAGES.WORKSHEETS_CHAPTER && grade === 6
        ? CHAPTERS.some((item) => item.id === chapter)
        : getTermSet(grade).hasChapter(chapter);
    if (valid) route.chapter = chapter;
    else route.page = CHAPTER_PAGES[route.page];
  }

  // A chapter of Maths terms opens straight into its first lesson.
  if (route.page === PAGES.TERMS_CHAPTER) {
    const lesson = getFirstLessonOfChapter(route.chapter, grade);
    if (lesson) {
      route.page = PAGES.TERMS_LESSON;
      route.lesson = lesson;
    } else {
      route.page = PAGES.TERMS;
    }
    return route;
  }

  if (route.page === PAGES.TERMS_LESSON) {
    const lesson = lessonFromSlug(params.get("lesson"), grade);
    if (lesson) route.lesson = lesson;
    else route.page = PAGES.TERMS;
  }

  // A PDF worksheet of a grade other than 6; its chapter comes with it.
  if (route.page === PAGES.WORKSHEET_VIEW) {
    const worksheet = getGradeWorksheet(grade, params.get("worksheet"));
    if (worksheet) {
      route.worksheet = worksheet.id;
      route.chapter = worksheet.chapterId;
    } else {
      route.page = PAGES.WORKSHEETS;
    }
  }

  if (route.page === PAGES.TIPS_DETAIL) {
    const tip = params.get("tip");
    if (teachingTips.some((item) => item.id === tip)) route.tip = tip;
    else route.page = PAGES.TIPS;
  }

  if (route.page === PAGES.TALK_MOVES) {
    const move = params.get("move");
    if (talkMoves.some((item) => item.id === move)) route.move = move;
  }

  return route;
}

function withRouteDefaults(route) {
  return {
    chapter: DEFAULT_CHAPTER,
    lesson: getDefaultLesson(route.grade ?? 6),
    tip: null,
    move: talkMoves[0].id,
    worksheet: null,
    grade: 6,
    ...route,
  };
}

// The trail of pages leading to the current one, as routes. The last entry is
// the current page.
function getBreadcrumbRoutes({ page, chapter, lesson, tip, move, worksheet, grade }) {
  const home = { label: t("nav.home"), route: { page: PAGES.HOME } };
  const section = (sectionPage, label) => ({ label, route: { page: sectionPage } });
  const terms = section(PAGES.TERMS, t("section.terms"));
  const flashcards = section(PAGES.FLASHCARDS, t("section.flashcards"));
  const worksheets = section(PAGES.WORKSHEETS, t("section.worksheets"));
  const tips = section(PAGES.TIPS, t("section.tips"));
  const current = (label) => ({ label });

  switch (page) {
    case PAGES.TERMS:
    case PAGES.FLASHCARDS:
    case PAGES.WORKSHEETS: {
      const label = t(RESOURCE_PAGES[page]);
      if (grade === 6) return [home, current(label)];
      return [home, section(page, label), current(t("grade", { grade }))];
    }
    case PAGES.TERMS_CHAPTER:
      return [home, terms, current(getChapterShortLabel(chapter))];
    case PAGES.TERMS_LESSON: {
      // Home › Maths terms › [Grade 7 ›] Chapter I › Lesson 1: ...
      const termSet = getTermSet(grade);
      const gradeCrumb =
        grade === 6
          ? []
          : [{ label: t("grade", { grade }), route: { page: PAGES.TERMS, grade } }];
      if (lesson === "all") {
        return [home, terms, ...gradeCrumb, current(t("allLessons"))];
      }
      const lessonChapter = termSet.chapterIdOfLesson(lesson);
      return [
        home,
        terms,
        ...gradeCrumb,
        ...(lessonChapter
          ? [
              {
                label: termSet.chapterShortLabel(lessonChapter),
                route: {
                  page: PAGES.TERMS_LESSON,
                  lesson: termSet.firstLessonOfChapter(lessonChapter),
                  grade,
                },
              },
            ]
          : []),
        current(lesson),
      ];
    }
    case PAGES.FLASHCARDS_CHAPTER:
      // Home › Flashcards › [Grade 7 ›] Chapter I
      return [
        home,
        flashcards,
        ...(grade === 6
          ? []
          : [{ label: t("grade", { grade }), route: { page: PAGES.FLASHCARDS, grade } }]),
        current(getTermSet(grade).chapterShortLabel(chapter)),
      ];
    case PAGES.WORKSHEETS_CHAPTER:
      // Home › Worksheets › [Grade 7 ›] Chapter I
      if (grade === 6) return [home, worksheets, current(getChapterShortLabel(chapter))];
      return [
        home,
        worksheets,
        { label: t("grade", { grade }), route: { page: PAGES.WORKSHEETS, grade } },
        current(getTermSet(grade).chapterShortLabel(chapter)),
      ];
    case PAGES.WORKSHEET_VIEW: {
      // Home › Worksheets › Grade 7 › Chapter I › Lesson 1: ...
      const termSet = getTermSet(grade);
      const item = getGradeWorksheet(grade, worksheet);
      return [
        home,
        worksheets,
        { label: t("grade", { grade }), route: { page: PAGES.WORKSHEETS, grade } },
        {
          label: termSet.chapterShortLabel(chapter),
          route: { page: PAGES.WORKSHEETS_CHAPTER, chapter, grade },
        },
        current(item ? gradeWorksheetTitle(termSet, item) : ""),
      ];
    }
    case PAGES.TIPS:
      return [home, current(t("section.tips"))];
    case PAGES.TIPS_DETAIL:
      return [
        home,
        tips,
        current(teachingTips.find((item) => item.id === tip)?.title ?? ""),
      ];
    case PAGES.TALK_MOVES:
      return [
        home,
        tips,
        current(t("talk.breadcrumb", { move: talkMoves.find((item) => item.id === move)?.label ?? "" })),
      ];
    case PAGES.ABOUT:
      return [home, current(t("section.about"))];
    default:
      return [];
  }
}

function App() {
  // Re-render the whole app when the interface language changes.
  useT();
  const [initialRoute] = useState(() => readRoute(window.location.search));
  const [page, setPage] = useState(initialRoute.page);
  const [search, setSearch] = useState("");
  const [selectedChapter, setSelectedChapter] = useState(initialRoute.chapter);
  const [selectedLesson, setSelectedLesson] = useState(initialRoute.lesson);
  const [selectedTeachingTip, setSelectedTeachingTip] = useState(
    initialRoute.tip,
  );
  const [selectedGrade, setSelectedGrade] = useState(initialRoute.grade);
  const [selectedTalkMove, setSelectedTalkMove] = useState(initialRoute.move);
  const [selectedWorksheet, setSelectedWorksheet] = useState(initialRoute.worksheet);
  // Term to select when a lesson opens from the search; not part of the URL.
  const [focusTermId, setFocusTermId] = useState(null);

  const url = buildUrl({
    page,
    chapter: selectedChapter,
    lesson: selectedLesson,
    tip: selectedTeachingTip,
    move: selectedTalkMove,
    worksheet: selectedWorksheet,
    grade: selectedGrade,
  });
  const lastPageInHistory = useRef(null);
  // Set by goTo so that, for example, the "next lesson" link adds a history
  // entry even though it stays on the same kind of page.
  const pushNextUrl = useRef(false);

  // Keep the address bar in step with the page. Moving to another page adds a
  // history entry so Back works, and scrolls to the top; changing a filter on
  // the same page (such as the lesson dropdown) only replaces the entry.
  useEffect(() => {
    const current = window.location.pathname + window.location.search;
    if (url !== current) {
      const isNewPage =
        pushNextUrl.current ||
        (lastPageInHistory.current !== null && lastPageInHistory.current !== page);
      window.history[isNewPage ? "pushState" : "replaceState"](null, "", url);
      if (isNewPage) window.scrollTo(0, 0);
    }
    pushNextUrl.current = false;
    lastPageInHistory.current = page;
  }, [url, page]);

  function applyRoute(route) {
    const next = withRouteDefaults(route);
    setPage(next.page);
    setSelectedChapter(next.chapter);
    setSelectedLesson(next.lesson);
    setSelectedTeachingTip(next.tip);
    setSelectedTalkMove(next.move);
    setSelectedWorksheet(next.worksheet);
    setSelectedGrade(next.grade);
    setSearch("");
  }

  useEffect(() => {
    function handlePopState() {
      const route = readRoute(window.location.search);
      lastPageInHistory.current = route.page;
      applyRoute(route);
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const breadcrumbItems = getBreadcrumbRoutes({
    page,
    chapter: selectedChapter,
    lesson: selectedLesson,
    tip: selectedTeachingTip,
    move: selectedTalkMove,
    worksheet: selectedWorksheet,
    grade: selectedGrade,
  }).map(({ label, route }) =>
    route
      ? {
          label,
          href: buildUrl(withRouteDefaults(route)),
          onSelect: () => applyRoute(route),
        }
      : { label },
  );

  // Maths terms of the selected grade (Grade 6 for a grade without terms).
  const termSet = getTermSet(
    isGradeReady(PAGES.TERMS, selectedGrade) ? selectedGrade : 6,
  );

  // Opens a learning-path link. Its route can name a lesson by number only
  // ("Lesson 18"), so it goes through the URL to get the full lesson name.
  function goTo(route) {
    pushNextUrl.current = true;
    applyRoute(readRoute(buildUrl(withRouteDefaults(route)).slice(1)));
  }

  function getLessonName(lessonNumber) {
    return (
      GRADE_6_LESSONS.find((name) => name.startsWith(`Lesson ${lessonNumber}:`)) ??
      t("lesson", { number: lessonNumber })
    );
  }

  // Learning path (learn -> practise -> apply) for a lesson's terms, a
  // chapter's flashcards and (grades other than 6) a PDF worksheet. Grade 6
  // worksheets show theirs on worksheet.html.
  const lessonNumber =
    page === PAGES.TERMS_LESSON ? lessonNumberOf(selectedLesson) : null;
  const flashcardsTermSet =
    page === PAGES.FLASHCARDS_CHAPTER && selectedGrade !== 6 && isGradeReady(page, selectedGrade)
      ? getTermSet(selectedGrade)
      : null;
  let learningPath = null;
  if (page === PAGES.WORKSHEET_VIEW && getGradeWorksheet(selectedGrade, selectedWorksheet)) {
    const worksheetTermSet = getTermSet(selectedGrade);
    learningPath = {
      current: STEPS.APPLY,
      steps: getGradePathStepsForWorksheet(worksheetTermSet, selectedWorksheet),
      next: getGradeNextStepsForWorksheet(worksheetTermSet, selectedWorksheet),
    };
  } else if (lessonNumber && termSet.grade !== 6) {
    learningPath = {
      current: STEPS.LEARN,
      steps: getGradePathSteps(termSet, {
        chapterId: termSet.chapterIdOfLesson(selectedLesson),
        lesson: selectedLesson,
      }),
      next: getGradeNextStepsForLesson(termSet, selectedLesson),
    };
  } else if (flashcardsTermSet) {
    learningPath = {
      current: STEPS.PRACTISE,
      steps: getGradePathSteps(flashcardsTermSet, { chapterId: selectedChapter }),
      next: getGradeNextStepsForChapter(flashcardsTermSet, selectedChapter),
    };
  } else if (lessonNumber) {
    learningPath = {
      current: STEPS.LEARN,
      steps: getPathSteps({
        chapterId: getChapterIdForLesson(lessonNumber),
        lessonNumber,
      }),
      next: getNextStepsForLesson(lessonNumber, getLessonName),
    };
  } else if (page === PAGES.FLASHCARDS_CHAPTER && selectedGrade === 6) {
    learningPath = {
      current: STEPS.PRACTISE,
      steps: getPathSteps({ chapterId: selectedChapter }),
      next: getNextStepsForChapter(selectedChapter),
    };
  }

  function resetSearch() {
    setSearch("");
  }

  function navigate(nextPage) {
    setPage(nextPage);
    resetSearch();

    if (nextPage === PAGES.TIPS) {
      setSelectedTeachingTip(null);
    }

    if (RESOURCE_PAGES[nextPage]) {
      setSelectedGrade(6);
    }

    if (nextPage === PAGES.TERMS || nextPage === PAGES.HOME) {
      setSelectedLesson(getDefaultLesson());
    }

    if (nextPage === PAGES.WORKSHEETS) {
      setSelectedChapter(DEFAULT_CHAPTER);
    }
  }

  function selectGrade(nextPage, grade) {
    setSelectedGrade(grade);
    setPage(nextPage);
    resetSearch();

    if (nextPage === PAGES.TERMS) {
      setSelectedLesson(getDefaultLesson(grade));
    }

    if (nextPage === PAGES.WORKSHEETS) {
      setSelectedChapter(DEFAULT_CHAPTER);
    }
  }

  // termId (optional) selects that term in the lesson, e.g. from the search.
  // `grade` defaults to the current one; the term searches pass the grade of
  // the term they found, which may be another grade.
  function openLesson(lessonName, termId = null, grade = termSet.grade) {
    setSelectedGrade(grade);
    setPage(PAGES.TERMS_LESSON);
    setSelectedLesson(lessonName);
    setFocusTermId(termId);
    resetSearch();
  }

  function openTermsChapter(chapterId) {
    const lesson = termSet.firstLessonOfChapter(chapterId);
    if (!lesson) return;
    setSelectedChapter(chapterId);
    openLesson(lesson);
  }

  function openFlashcardsChapter(chapterId) {
    setSelectedChapter(chapterId);
    setPage(PAGES.FLASHCARDS_CHAPTER);
    resetSearch();
  }

  function openWorksheet(worksheetId) {
    setSelectedWorksheet(worksheetId);
    setPage(PAGES.WORKSHEET_VIEW);
    resetSearch();
  }

  function openWorksheetChapter(chapterId) {
    setSelectedChapter(chapterId);
    setPage(PAGES.WORKSHEETS_CHAPTER);
    resetSearch();
  }

  // Opens a talk move from the "Let's talk" orbit; on the talk moves page the
  // list only switches the move (same page, so the URL entry is replaced).
  function openTalkMove(moveId) {
    setSelectedTalkMove(moveId);
    setPage(PAGES.TALK_MOVES);
  }

  function openTeachingTip(tipId) {
    setSelectedTeachingTip(tipId);
    setPage(PAGES.TIPS_DETAIL);
  }

  return (
    <div className="app-shell">
      <Starfield
        className="site-starfield"
        stars={SITE_STARS}
        glints={SITE_GLINTS}
      />
      <SiteHeader
        activePage={page}
        onNavigate={navigate}
        onSelectGrade={selectGrade}
      />

      <main className="main-content">
        <Breadcrumb items={breadcrumbItems} />
        {learningPath && (
          <div className="path-container">
            <PathSteps
              steps={learningPath.steps}
              current={learningPath.current}
              onNavigate={goTo}
            />
          </div>
        )}
        {page === "home" && (
          <HomePage navigate={navigate} />
        )}
        {page === "terms" && !isGradeReady(PAGES.TERMS, selectedGrade) && (
          <GradeComingSoon
            grade={selectedGrade}
            resource={RESOURCE_PAGES[PAGES.TERMS]}
            onExploreGradeSix={() => selectGrade(PAGES.TERMS, 6)}
          />
        )}
        {page === "terms" && isGradeReady(PAGES.TERMS, selectedGrade) && (
          <TermsPage
            key={termSet.grade}
            termSet={termSet}
            onOpenChapter={openTermsChapter}
            onOpenLesson={openLesson}
          />
        )}
        {page === "terms-lesson" && (
          <LessonDetailPage
            key={termSet.grade}
            termSet={termSet}
            lesson={selectedLesson}
            onOpenTerm={(term) => openLesson(term.lesson, term.id, term.grade)}
            search={search}
            setSearch={setSearch}
            initialTermId={focusTermId}
            onLessonChange={(nextLesson) => {
              setSelectedLesson(nextLesson);
              setSearch("");
            }}
          />
        )}
        {page === "flashcards" && !isGradeReady(PAGES.FLASHCARDS, selectedGrade) && (
          <GradeComingSoon
            grade={selectedGrade}
            resource={RESOURCE_PAGES[PAGES.FLASHCARDS]}
            onExploreGradeSix={() => selectGrade(PAGES.FLASHCARDS, 6)}
          />
        )}
        {page === "flashcards" && isGradeReady(PAGES.FLASHCARDS, selectedGrade) && (
          <FlashcardsPage
            key={selectedGrade}
            grade={selectedGrade}
            onSelectChapter={openFlashcardsChapter}
          />
        )}
        {page === PAGES.FLASHCARDS_CHAPTER && (
          <FlashcardsPage
            key={`${selectedGrade}-${selectedChapter}`}
            grade={selectedGrade}
            chapterId={selectedChapter}
          />
        )}
        {page === "worksheets" && !isGradeReady(PAGES.WORKSHEETS, selectedGrade) && (
          <GradeComingSoon
            grade={selectedGrade}
            resource={RESOURCE_PAGES[PAGES.WORKSHEETS]}
            onExploreGradeSix={() => selectGrade(PAGES.WORKSHEETS, 6)}
          />
        )}
        {page === "worksheets" && isGradeReady(PAGES.WORKSHEETS, selectedGrade) && (
          <WorksheetsPage
            key={selectedGrade}
            grade={selectedGrade}
            onOpenChapter={openWorksheetChapter}
          />
        )}
        {page === "worksheets-chapter" && (
          <WorksheetsChapterPage
            grade={selectedGrade}
            chapterId={selectedChapter}
            onOpenWorksheet={openWorksheet}
          />
        )}
        {page === PAGES.WORKSHEET_VIEW && (
          <WorksheetViewPage
            key={`${selectedGrade}-${selectedWorksheet}`}
            grade={selectedGrade}
            worksheetId={selectedWorksheet}
          />
        )}
        {page === PAGES.TIPS && (
          <TipsPage onOpenTip={openTeachingTip} onOpenTalkMove={openTalkMove} />
        )}
        {page === PAGES.TALK_MOVES && (
          <TalkMovesPage moveId={selectedTalkMove} onSelectMove={openTalkMove} />
        )}
        {page === PAGES.TIPS_DETAIL && (
          <TeachingTipDetailPage tipId={selectedTeachingTip} />
        )}
        {page === "about" && <AboutPage />}

        {learningPath && (
          <div className="path-container">
            <NextSteps {...learningPath.next} onNavigate={goTo} />
          </div>
        )}

        {page === PAGES.HOME && <UserGuideVideo />}
        {page === PAGES.HOME && <FeedbackForm />}
      </main>

      <footer className="main-footer">
        <div className="footer-inner">
          {/* Col 1: Brand */}
          <div className="footer-brand">
            <BrandLogo className="footer-logo" />
            <p className="footer-slogan">{t("home.quote")}</p>
          </div>

          {/* Col 2: Navigation */}
          <div className="footer-nav">
            <h4>{t("footer.explore")}</h4>
            <button type="button" onClick={() => navigate("terms")}>
              <BookOpen size={14} /> {t("section.terms")}
            </button>
            <button type="button" onClick={() => navigate("flashcards")}>
              <Layers size={14} /> {t("section.flashcards")}
            </button>
            <button type="button" onClick={() => navigate("worksheets")}>
              <FileText size={14} /> {t("section.worksheets")}
            </button>
            <button type="button" onClick={() => navigate("tips")}>
              <Lightbulb size={14} /> {t("section.tips")}
            </button>
            <button type="button" onClick={() => navigate("about")}>
              <Info size={14} /> {t("section.about")}
            </button>
          </div>

          {/* Col 3: Contact */}
          <div className="footer-contact">
            <h4>{t("footer.contact")}</h4>
            <a
              href="https://www.facebook.com/search/top?q=The%20Hunt"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook size={16} /> The Hunt
            </a>
            <a href="mailto:thehuntmathclil@gmail.com">
              <Mail size={16} /> thehuntmathclil@gmail.com
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Maths CLIL — The Hunt</span>
        </div>
      </footer>
    </div>
  );
}

// `resource` is a RESOURCE_PAGES message key.
function GradeComingSoon({ grade, resource, onExploreGradeSix }) {
  const t = useT();
  const resourceName = t(resource);
  return (
    <section className="page-section">
      <div className="grade-coming-soon">
        <div className="eyebrow">{resourceName}</div>
        <h1 {...html("grade.comingSoonTitle", { grade })} />
        <p>{t("grade.preparing", { resource: t(`${resource}.inline`) })}</p>
        <button
          type="button"
          className="secondary-button"
          onClick={onExploreGradeSix}
        >
          {t("grade.exploreSix")}
        </button>
      </div>
    </section>
  );
}

export default App;
