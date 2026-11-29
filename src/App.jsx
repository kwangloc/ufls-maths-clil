import React, { useEffect, useMemo, useRef, useState } from "react";
import { Facebook, Mail, BookOpen, Layers, FileText, Lightbulb, Info } from "lucide-react";
import content from "./data/content.json";
import volume2Terms from "./data/volume2Terms.json";
import teachingTips from "./data/teachingTips";
import talkMoves from "./data/talkMoves";
import {
  CHAPTERS,
  getChapterIdForLesson,
  getChapterShortLabel,
  CHAPTER_LESSON_RANGES,
} from "./constants/chapterMeta";
import HomePage from "./pages/HomePage";
import TermsPage from "./pages/TermsPage";
import LessonDetailPage from "./pages/LessonDetailPage";
import FlashcardsPage from "./pages/FlashcardsPage";
import WorksheetsPage, { WorksheetsChapterPage } from "./pages/WorksheetsPage";
import TipsPage, { TeachingTipDetailPage } from "./pages/TipsPage";
import AboutPage from "./pages/AboutPage";
import TalkMovesPage from "./pages/TalkMovesPage";
import FeedbackForm from "./components/FeedbackForm";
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
} from "./learningPath";
import {
  CHAPTER_PAGES,
  GRADES,
  PAGES,
  RESOURCE_PAGES,
  buildUrl,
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
const terms = [...content.terms, ...volume2Terms];

function getDefaultLesson() {
  return terms[0]?.lesson || "all";
}

// The first lesson of a chapter that has terms, e.g. "Lesson 1: Set".
function getFirstLessonOfChapter(chapterId) {
  const range = CHAPTER_LESSON_RANGES[chapterId];
  if (!range) return undefined;
  for (let number = range[0]; number <= range[1]; number += 1) {
    const lesson = terms.find((term) =>
      term.lesson.startsWith(`Lesson ${number}:`),
    )?.lesson;
    if (lesson) return lesson;
  }
  return undefined;
}

// "lesson-18" -> "Lesson 18: Equilateral triangle...". The old "all" view
// no longer exists, so it opens the first lesson.
function lessonFromSlug(slug) {
  if (slug === "all") return getDefaultLesson();
  const number = /^lesson-(\d+)$/.exec(slug ?? "")?.[1];
  return number
    ? terms.find((term) => term.lesson.startsWith(`Lesson ${number}:`))?.lesson
    : undefined;
}

// The URL is the source of truth on load and on Back/Forward. Unknown or
// invalid values fall back to the nearest valid page instead of erroring.
function readRoute(search) {
  const params = new URLSearchParams(search);
  const requestedPage = params.get("page");
  const grade = Number(params.get("grade"));
  const route = {
    page: Object.values(PAGES).includes(requestedPage)
      ? requestedPage
      : PAGES.HOME,
    chapter: DEFAULT_CHAPTER,
    lesson: getDefaultLesson(),
    tip: null,
    move: talkMoves[0].id,
    grade: GRADES.includes(grade) ? grade : 6,
  };

  if (CHAPTER_PAGES[route.page]) {
    const chapter = params.get("chapter");
    if (CHAPTERS.some((item) => item.id === chapter)) route.chapter = chapter;
    else route.page = CHAPTER_PAGES[route.page];
  }

  // A chapter of Maths terms opens straight into its first lesson.
  if (route.page === PAGES.TERMS_CHAPTER) {
    const lesson = getFirstLessonOfChapter(route.chapter);
    if (lesson) {
      route.page = PAGES.TERMS_LESSON;
      route.lesson = lesson;
    } else {
      route.page = PAGES.TERMS;
    }
    return route;
  }

  if (route.page === PAGES.TERMS_LESSON) {
    const lesson = lessonFromSlug(params.get("lesson"));
    if (lesson) route.lesson = lesson;
    else route.page = PAGES.TERMS;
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
    lesson: getDefaultLesson(),
    tip: null,
    move: talkMoves[0].id,
    grade: 6,
    ...route,
  };
}

// The trail of pages leading to the current one, as routes. The last entry is
// the current page.
function getBreadcrumbRoutes({ page, chapter, lesson, tip, move, grade }) {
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
      if (lesson === "all") return [home, terms, current(t("allLessons"))];
      const lessonChapter = getChapterIdForLesson(
        Number(/^Lesson (\d+)/.exec(lesson)?.[1]),
      );
      return [
        home,
        terms,
        ...(lessonChapter
          ? [
              {
                label: getChapterShortLabel(lessonChapter),
                route: {
                  page: PAGES.TERMS_LESSON,
                  lesson: getFirstLessonOfChapter(lessonChapter),
                },
              },
            ]
          : []),
        current(lesson),
      ];
    }
    case PAGES.FLASHCARDS_CHAPTER:
      return [home, flashcards, current(getChapterShortLabel(chapter))];
    case PAGES.WORKSHEETS_CHAPTER:
      return [home, worksheets, current(getChapterShortLabel(chapter))];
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
  // Term to select when a lesson opens from the search; not part of the URL.
  const [focusTermId, setFocusTermId] = useState(null);

  const url = buildUrl({
    page,
    chapter: selectedChapter,
    lesson: selectedLesson,
    tip: selectedTeachingTip,
    move: selectedTalkMove,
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

  const lessons = useMemo(
    () => [...new Set(terms.map((term) => term.lesson))],
    [],
  );

  // Opens a learning-path link. Its route can name a lesson by number only
  // ("Lesson 18"), so it goes through the URL to get the full lesson name.
  function goTo(route) {
    pushNextUrl.current = true;
    applyRoute(readRoute(buildUrl(withRouteDefaults(route)).slice(1)));
  }

  function getLessonName(lessonNumber) {
    return (
      lessons.find((name) => name.startsWith(`Lesson ${lessonNumber}:`)) ??
      t("lesson", { number: lessonNumber })
    );
  }

  // Learning path (learn -> practise -> apply) for a lesson's terms and a
  // chapter's flashcards.
  const lessonNumber =
    page === PAGES.TERMS_LESSON
      ? Number(/^Lesson (\d+)/.exec(selectedLesson)?.[1]) || null
      : null;
  let learningPath = null;
  if (lessonNumber) {
    learningPath = {
      current: STEPS.LEARN,
      steps: getPathSteps({
        chapterId: getChapterIdForLesson(lessonNumber),
        lessonNumber,
      }),
      next: getNextStepsForLesson(lessonNumber, getLessonName),
    };
  } else if (page === PAGES.FLASHCARDS_CHAPTER) {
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
      setSelectedLesson(getDefaultLesson());
    }

    if (nextPage === PAGES.WORKSHEETS) {
      setSelectedChapter(DEFAULT_CHAPTER);
    }
  }

  // termId (optional) selects that term in the lesson, e.g. from the search.
  function openLesson(lessonName, termId = null) {
    setPage(PAGES.TERMS_LESSON);
    setSelectedLesson(lessonName);
    setFocusTermId(termId);
    resetSearch();
  }

  function openTermsChapter(chapterId) {
    const lesson = getFirstLessonOfChapter(chapterId);
    if (!lesson) return;
    setSelectedChapter(chapterId);
    openLesson(lesson);
  }

  function openFlashcardsChapter(chapterId) {
    setSelectedChapter(chapterId);
    setPage(PAGES.FLASHCARDS_CHAPTER);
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
        {page === "terms" && selectedGrade !== 6 && (
          <GradeComingSoon
            grade={selectedGrade}
            resource={RESOURCE_PAGES[PAGES.TERMS]}
            onExploreGradeSix={() => selectGrade(PAGES.TERMS, 6)}
          />
        )}
        {page === "terms" && selectedGrade === 6 && (
          <TermsPage
            lessons={lessons}
            terms={terms}
            onOpenChapter={openTermsChapter}
            onOpenLesson={openLesson}
          />
        )}
        {page === "terms-lesson" && (
          <LessonDetailPage
            terms={terms}
            lesson={selectedLesson}
            lessons={lessons}
            search={search}
            setSearch={setSearch}
            initialTermId={focusTermId}
            onLessonChange={(nextLesson) => {
              setSelectedLesson(nextLesson);
              setSearch("");
            }}
          />
        )}
        {page === "flashcards" && selectedGrade !== 6 && (
          <GradeComingSoon
            grade={selectedGrade}
            resource={RESOURCE_PAGES[PAGES.FLASHCARDS]}
            onExploreGradeSix={() => selectGrade(PAGES.FLASHCARDS, 6)}
          />
        )}
        {page === "flashcards" && selectedGrade === 6 && (
          <FlashcardsPage onSelectChapter={openFlashcardsChapter} />
        )}
        {page === PAGES.FLASHCARDS_CHAPTER && (
          <FlashcardsPage key={selectedChapter} chapterId={selectedChapter} />
        )}
        {page === "worksheets" && selectedGrade !== 6 && (
          <GradeComingSoon
            grade={selectedGrade}
            resource={RESOURCE_PAGES[PAGES.WORKSHEETS]}
            onExploreGradeSix={() => selectGrade(PAGES.WORKSHEETS, 6)}
          />
        )}
        {page === "worksheets" && selectedGrade === 6 && (
          <WorksheetsPage onOpenChapter={openWorksheetChapter} />
        )}
        {page === "worksheets-chapter" && (
          <WorksheetsChapterPage chapterId={selectedChapter} />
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
