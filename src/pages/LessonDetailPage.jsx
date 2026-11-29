import React, { useMemo, useRef, useState } from "react";
import { ChevronDown, ImageOff, Search, Volume2 } from "lucide-react";
import EmptyState from "../components/EmptyState";
import {
  CHAPTER_LESSON_RANGES,
  getChapterIdForLesson,
  getChapterShortLabel,
} from "../constants/chapterMeta";
import { getTermImage } from "../termImages";

const REAL_LIFE_RESOURCES = {
  1: {
    image: "/images/lesson-1-market-preview.png",
    alt: "A father and child exploring a lively market",
    previewHref: "/presentation-preview.html",
  },
  2: {
    image: "/images/lesson-2-real-life-preview.png",
    alt: "Children exploring number 258 at a museum",
    previewHref: "/presentation-preview.html?lesson=2",
  },
  3: {
    image: "/images/lesson-3-real-life-preview.png",
    alt: "Children identifying numbers on amusement park seats",
    previewHref: "/presentation-preview.html?lesson=3",
  },
  4: {
    image: "/images/lesson-4-real-life-preview.png",
    alt: "A family choosing food at a bakery",
    previewHref: "/presentation-preview.html?lesson=4",
  },
  5: {
    image: "/images/lesson-5-real-life-preview.png",
    alt: "Children arranging books and snacks",
    previewHref: "/presentation-preview.html?lesson=5",
  },
};

// Dot colours for the lesson list, repeating down the chapter.
const LESSON_DOT_COLORS = [
  "var(--topic-number)",
  "#f472b6",
  "var(--topic-geometry)",
  "#34d399",
  "#a78bfa",
  "var(--topic-data)",
];

function lessonNumberOf(lesson) {
  return Number(/^Lesson\s+(\d+)/.exec(lesson ?? "")?.[1]) || null;
}

function speak(text) {
  if ("speechSynthesis" in window && text) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
  }
}

// Maths terms for one lesson, in three columns: the chapter's lessons (left),
// the lesson's terms (middle) and the selected term with its picture (right).
// Typing in the search box lists matching terms from every lesson instead.
export default function LessonDetailPage({
  terms,
  lesson,
  lessons,
  search,
  setSearch,
  onLessonChange,
  initialTermId = null,
}) {
  const [selectedTermId, setSelectedTermId] = useState(initialTermId);
  const detailRef = useRef(null);

  const lessonNumber = lessonNumberOf(lesson);
  const chapterId = getChapterIdForLesson(lessonNumber);
  const chapterLessons = useMemo(() => {
    const range = CHAPTER_LESSON_RANGES[chapterId];
    if (!range) return [lesson];
    return lessons.filter((item) => {
      const number = lessonNumberOf(item);
      return number >= range[0] && number <= range[1];
    });
  }, [chapterId, lesson, lessons]);

  const lessonTerms = useMemo(
    () => terms.filter((t) => t.lesson === lesson),
    [terms, lesson],
  );

  const query = search.trim().toLowerCase();
  const searchResults = useMemo(() => {
    if (!query) return [];
    return terms.filter((t) =>
      `${t.english} ${t.vietnamese} ${t.example} ${t.ipa}`
        .toLowerCase()
        .includes(query),
    );
  }, [terms, query]);

  const listedTerms = query ? searchResults : lessonTerms;
  const selectedTerm =
    lessonTerms.find((t) => t.id === selectedTermId) ?? lessonTerms[0] ?? null;
  const selectedImage = getTermImage(selectedTerm);
  const realLifeResource = REAL_LIFE_RESOURCES[lessonNumber];

  function selectTerm(term) {
    setSelectedTermId(term.id);
    if (term.lesson !== lesson) onLessonChange(term.lesson);
    // On narrow screens the picture sits above the list, so bring it into view.
    if (window.matchMedia?.("(max-width: 760px)").matches) {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section className="page-section terms-explorer-page">
      <div className="toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search a term, translation or example..."
            aria-label="Search all maths terms"
          />
          {search && (
            <button
              type="button"
              className="clear-search-button"
              aria-label="Clear search"
              onClick={() => setSearch("")}
            >
              ×
            </button>
          )}
        </div>
        <label className="select-wrap">
          <span>Lesson</span>
          <select value={lesson} onChange={(e) => onLessonChange(e.target.value)}>
            {lessons.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <ChevronDown size={15} />
        </label>
      </div>

      <div className="terms-explorer">
        <nav className="terms-lessons" aria-label="Lessons in this chapter">
          <h2>{chapterId ? getChapterShortLabel(chapterId) : "Lessons"}</h2>
          <ul>
            {chapterLessons.map((item, index) => (
              <li key={item}>
                <button
                  type="button"
                  className={item === lesson ? "active" : ""}
                  aria-current={item === lesson ? "page" : undefined}
                  onClick={() => {
                    setSelectedTermId(null);
                    setSearch("");
                    onLessonChange(item);
                  }}
                >
                  <span
                    className="terms-lesson-dot"
                    style={{
                      background: LESSON_DOT_COLORS[index % LESSON_DOT_COLORS.length],
                    }}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="terms-list" aria-live="polite">
          {query && (
            <p className="terms-list-note">
              <strong>{searchResults.length}</strong> terms found in all lessons
            </p>
          )}
          {listedTerms.length ? (
            <ul>
              {listedTerms.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    className={`terms-list-item${selectedTerm?.id === t.id ? " active" : ""}`}
                    aria-pressed={selectedTerm?.id === t.id}
                    onClick={() => selectTerm(t)}
                  >
                    <strong>{t.english || "—"}</strong>
                    <em>{t.vietnamese || "—"}</em>
                    {query && <span className="terms-list-lesson">{t.lesson}</span>}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              text={
                query
                  ? "No terms match your search. Try another keyword."
                  : "No terms in this lesson yet."
              }
            />
          )}
        </div>

        <aside className="term-detail" ref={detailRef} aria-live="polite">
          {selectedTerm ? (
            <>
              <div className="term-detail-figure">
                {selectedImage ? (
                  <img
                    src={selectedImage}
                    alt={`Illustration of ${selectedTerm.english}`}
                  />
                ) : (
                  <div className="term-detail-placeholder">
                    <ImageOff size={28} strokeWidth={1.5} />
                    <span>Illustration coming soon</span>
                  </div>
                )}
              </div>
              <h2>{selectedTerm.english}</h2>
              <p className="term-detail-vi">{selectedTerm.vietnamese}</p>
              {selectedTerm.example && (
                <p className="term-detail-example">{selectedTerm.example}</p>
              )}
              <div className="term-detail-sound">
                {selectedTerm.ipa && (
                  <span className="term-detail-ipa">{selectedTerm.ipa}</span>
                )}
                <button
                  type="button"
                  className="term-detail-listen"
                  onClick={() => speak(selectedTerm.english)}
                >
                  <Volume2 size={18} /> Listen
                </button>
              </div>
            </>
          ) : (
            <p className="term-detail-empty">Choose a term to see it here.</p>
          )}
        </aside>
      </div>

      {realLifeResource && (
        <section
          className="real-life-resource"
          aria-labelledby={`real-life-title-${lessonNumber}`}
        >
          <div className="real-life-resource-preview">
            <h2 id={`real-life-title-${lessonNumber}`}>Real-life Maths</h2>
            <img src={realLifeResource.image} alt={realLifeResource.alt} />
            {realLifeResource.previewHref ? (
              <a
                className="real-life-download"
                href={realLifeResource.previewHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Preview the Real-life Maths PowerPoint presentation for Lesson ${lessonNumber}`}
              >
                PREVIEW NOW
              </a>
            ) : (
              <button
                className="real-life-download"
                type="button"
                disabled
                aria-label={`Presentation preview for Lesson ${lessonNumber} coming soon`}
              >
                PREVIEW COMING SOON
              </button>
            )}
          </div>
          <div className="real-life-resource-description">
            <p>
              Bring Math to our life! Explore our ready-to-use PowerPoint
              slideshow designed to teach Mathematics through daily, real-world
              scenarios.
            </p>
            <ul>
              <li>Feel free to download and customize according to your preference</li>
              <li>Assist you as a source of lesson plans</li>
            </ul>
          </div>
        </section>
      )}
    </section>
  );
}
