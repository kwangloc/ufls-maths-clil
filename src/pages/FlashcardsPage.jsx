import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Layers3,
  Search,
  ArrowRight,
  Volume2,
  Star,
  ArrowUpDown,
  ListChecks,
} from "lucide-react";
import content from "../data/content.json";
import volume2Terms from "../data/volume2Terms.json";
import EmptyState from "../components/EmptyState";
import FillTheGap from "../components/FillTheGap";
import VolumeChapterPage from "../components/VolumeChapterPage";
import { getChapterById, getChapterLabel } from "../constants/chapterMeta";
import { getTermSet } from "../termSets";
import { useT } from "../i18n";

const REVIEW_KEY = "maths-clil-review-words";
const STUDY_MODES = {
  FLASHCARD: "flashcard",
  MULTIPLE_CHOICE: "multiple-choice",
  ACTIVE_RECALL: "active-recall",
  FILL_THE_GAP: "fill-the-gap",
};
// Grades whose flashcards offer fill-the-gap (each needs fillTheGapGrade<n>Volume*.json).
const FILL_THE_GAP_GRADES = [6, 7, 8, 9];
const CHAPTER_CODE_BY_ID = {
  "chapter-1": "MATH6_U1_C1",
  "chapter-2": "MATH6_U1_C2",
  "chapter-3": "MATH6_U1_C3",
  "chapter-4": "MATH6_U1_C4",
  "chapter-5": "MATH6_U1_C5",
  "chapter-6": "MATH6_U2_C6",
  "chapter-7": "MATH6_U2_C7",
  "chapter-8": "MATH6_U2_C8",
  "chapter-9": "MATH6_U2_C9",
};
const VOLUME_2_LESSON_RANGES = [
  { chapterCode: "MATH6_U2_C6", start: 23, end: 27 },
  { chapterCode: "MATH6_U2_C7", start: 28, end: 31 },
  { chapterCode: "MATH6_U2_C8", start: 32, end: 37 },
  { chapterCode: "MATH6_U2_C9", start: 38, end: 43 },
];
const volume2Flashcards = volume2Terms.map((term) => {
  const lessonNumber = Number(term.lesson.match(/^Lesson (\d+):/)?.[1]);
  const chapter = VOLUME_2_LESSON_RANGES.find(
    ({ start, end }) => lessonNumber >= start && lessonNumber <= end,
  );
  if (!chapter) {
    throw new Error(`No flashcard chapter found for ${term.lesson}.`);
  }
  return { ...term, chapterCode: chapter.chapterCode };
});
const grade6Flashcards = [...content.flashcards, ...volume2Flashcards];

// The deck of a grade and the cards of one of its chapters. Grade 6 has its
// own flashcard sheet (chapter codes); other grades use their Maths terms
// (termSets.js), which carry a `chapter` id.
function getDeck(grade) {
  return grade === 6 ? grade6Flashcards : getTermSet(grade).terms;
}

function getChapterCards(grade, chapterId) {
  return grade === 6
    ? grade6Flashcards.filter((card) => card.chapterCode === CHAPTER_CODE_BY_ID[chapterId])
    : getTermSet(grade).terms.filter((term) => term.chapter === chapterId);
}

function getChapterMeta(grade, chapterId) {
  if (grade === 6) {
    return CHAPTER_CODE_BY_ID[chapterId] ? getChapterById(chapterId) : null;
  }
  return (
    getTermSet(grade)
      .volumes.flatMap((volume) => volume.chapters)
      .find((chapter) => chapter.id === chapterId) ?? null
  );
}

function shuffleArray(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

// chapterId comes from the URL. The app gives this component a new key when the
// chapter changes, so card position, search and study mode start fresh.
// `grade` picks the deck (Grade 6 by default).
export default function FlashcardsPage({ chapterId = null, grade = 6, onSelectChapter }) {
  const t = useT();
  const selectedChapter = chapterId;
  const [search, setSearch] = useState("");
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [flipDirection, setFlipDirection] = useState("eng-to-vie");
  const [showReviewList, setShowReviewList] = useState(false);
  const [studyMode, setStudyMode] = useState(STUDY_MODES.FLASHCARD);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [activeRecallInput, setActiveRecallInput] = useState("");
  const [activeRecallStatus, setActiveRecallStatus] = useState("idle");
  const [reviewedWords, setReviewedWords] = useState(() => {
    if (typeof window === "undefined") return new Set();
    try {
      const stored = JSON.parse(localStorage.getItem(REVIEW_KEY) || "[]");
      return new Set(Array.isArray(stored) ? stored : []);
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    localStorage.setItem(REVIEW_KEY, JSON.stringify([...reviewedWords]));
  }, [reviewedWords]);

  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswerRevealed(false);
    setActiveRecallInput("");
    setActiveRecallStatus("idle");
  }, [cardIndex, studyMode]);

  const deck = getDeck(grade);
  const chapterCards = useMemo(
    () => getChapterCards(grade, selectedChapter),
    [grade, selectedChapter],
  );

  const filteredCards = useMemo(
    () =>
      chapterCards.filter((c) =>
        `${c.english} ${c.vietnamese} ${c.example} ${c.chapterCode}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [chapterCards, search],
  );

  const reviewCards = useMemo(
    () => chapterCards.filter((card) => reviewedWords.has(String(card.id))),
    [chapterCards, reviewedWords],
  );

  const studyCards = useMemo(
    () =>
      studyMode === STUDY_MODES.MULTIPLE_CHOICE && reviewCards.length
        ? filteredCards.filter((card) => reviewedWords.has(String(card.id)))
        : filteredCards,
    [filteredCards, reviewedWords, reviewCards.length, studyMode],
  );

  const activeCard = studyCards.length
    ? studyCards[cardIndex % studyCards.length]
    : null;

  const multipleChoiceOptions = useMemo(() => {
    if (!activeCard) return [];

    const correctAnswer = activeCard.vietnamese;
    const distractors = deck
      .filter(
        (card) =>
          String(card.id) !== String(activeCard.id) &&
          card.vietnamese !== correctAnswer,
      )
      .map((card) => card.vietnamese)
      .filter(Boolean);

    const options = [correctAnswer];
    for (const option of shuffleArray(distractors)) {
      if (options.length >= 4) break;
      if (!options.includes(option)) {
        options.push(option);
      }
    }

    while (options.length < 4) {
      const fallback = deck.find(
        (card) => !options.includes(card.vietnamese),
      );
      if (!fallback) break;
      options.push(fallback.vietnamese);
    }

    return shuffleArray(options).slice(0, 4);
  }, [activeCard, deck]);

  function nextCard(direction) {
    if (!studyCards.length) return;
    setCardIndex(
      (i) => (i + direction + studyCards.length) % studyCards.length,
    );
    setFlipped(false);
    setActiveRecallInput("");
    setActiveRecallStatus("idle");
  }

  function toggleReviewWord(cardId) {
    setReviewedWords((prev) => {
      const next = new Set(prev);
      if (next.has(String(cardId))) {
        next.delete(String(cardId));
      } else {
        next.add(String(cardId));
      }
      return next;
    });
  }

  function speak(text) {
    if ("speechSynthesis" in window && text) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      window.speechSynthesis.speak(utterance);
    }
  }

  function toggleFlipDirection() {
    setFlipDirection((current) =>
      current === "eng-to-vie" ? "vie-to-eng" : "eng-to-vie",
    );
    setFlipped(false);
  }

  const selectedChapterMeta = selectedChapter
    ? getChapterMeta(grade, selectedChapter)
    : null;

  const frontLabel =
    flipDirection === "eng-to-vie"
      ? t("flash.englishTerm")
      : t("flash.vietnameseTerm");
  const backLabel =
    flipDirection === "eng-to-vie"
      ? t("flash.vietnamese")
      : t("flash.englishTerm");
  const displayFront =
    flipDirection === "eng-to-vie"
      ? activeCard?.english
      : activeCard?.vietnamese;
  const displayBack =
    flipDirection === "eng-to-vie"
      ? activeCard?.vietnamese
      : activeCard?.english;

  const modeOptions = [
    { id: STUDY_MODES.FLASHCARD, label: t("flash.mode.flashcard"), icon: Layers3 },
    {
      id: STUDY_MODES.MULTIPLE_CHOICE,
      label: t("flash.mode.multipleChoice"),
      icon: Layers3,
    },
    {
      id: STUDY_MODES.ACTIVE_RECALL,
      label: t("flash.mode.activeRecall"),
      icon: Star,
    },
    ...(FILL_THE_GAP_GRADES.includes(grade)
      ? [{ id: STUDY_MODES.FILL_THE_GAP, label: t("flash.mode.fillTheGap"), icon: ListChecks }]
      : []),
  ];

  const progressValue = filteredCards.length
    ? ((cardIndex + 1) / filteredCards.length) * 100
    : 0;

  function handleActiveRecallCheck() {
    if (!activeCard) return;
    // Already right (moving on shortly) or shown with Skip: Check does nothing.
    if (activeRecallStatus === "correct" || activeRecallStatus === "revealed") return;

    const trimmed = activeRecallInput.trim();
    if (!trimmed) {
      setActiveRecallStatus("empty");
      return;
    }

    const normalizedUser = trimmed.toLowerCase().replace(/\s+/g, " ");
    const normalizedAnswer = activeCard.english
      .toLowerCase()
      .replace(/\s+/g, " ");

    if (normalizedUser === normalizedAnswer) {
      setActiveRecallStatus("correct");
      window.setTimeout(() => {
        nextCard(1);
      }, 450);
      return;
    }

    setActiveRecallStatus("incorrect");
  }

  // First Skip shows the answer; Skip again moves on to the next word.
  function handleActiveRecallSkip() {
    if (!activeCard || activeRecallStatus === "correct") return;
    if (activeRecallStatus === "revealed") {
      nextCard(1);
      return;
    }

    setActiveRecallInput(activeCard.english);
    setActiveRecallStatus("revealed");
  }

  const activeRecallView = activeCard ? (
    <div className="active-recall-screen">
      <div className="active-recall-card">
        <div className="active-recall-header">{t("flash.recallHeader")}</div>
        <div className="active-recall-word">{activeCard.vietnamese}</div>

        <div
          className={`active-recall-input-wrap ${
            activeRecallStatus === "incorrect" ? "error" : ""
          } ${activeRecallStatus === "revealed" ? "revealed" : ""}`}
        >
          <input
            type="text"
            value={activeRecallInput}
            onChange={(event) => {
              setActiveRecallInput(event.target.value);
              if (activeRecallStatus !== "idle") {
                setActiveRecallStatus("idle");
              }
            }}
            onKeyDown={(event) => {
              if (event.key !== "Enter") return;
              event.preventDefault();
              // Enter checks; once the answer is shown, it moves on like Skip.
              if (activeRecallStatus === "revealed") handleActiveRecallSkip();
              else handleActiveRecallCheck();
            }}
            readOnly={activeRecallStatus === "revealed"}
            className="active-recall-input"
            placeholder={t("flash.recallPlaceholder")}
            aria-label={t("flash.recallPlaceholder")}
          />
        </div>

        {activeRecallStatus === "incorrect" && (
          <div className="active-recall-feedback error">
            {t("flash.incorrect")}{" "}
            <strong>“{activeCard.english}”</strong>
          </div>
        )}

        {activeRecallStatus === "revealed" && (
          <div className="active-recall-feedback revealed">
            {t("flash.correctAnswer")} <strong>“{activeCard.english}”</strong>
          </div>
        )}

        <div className="active-recall-actions">
          <button
            type="button"
            className="primary-button active-check-button"
            onClick={handleActiveRecallCheck}
            disabled={activeRecallStatus === "revealed"}
          >
            {t("flash.check")}
          </button>
          <button
            type="button"
            className={`secondary-button active-skip-button${
              activeRecallStatus === "revealed" ? " is-next" : ""
            }`}
            onClick={handleActiveRecallSkip}
          >
            {t("flash.skip")}
          </button>
        </div>
      </div>
    </div>
  ) : (
    <EmptyState text={t("flash.noCards")} />
  );

  const flashcardView = activeCard ? (
    <div className="flashcard-layout">
      <div className="flashcard-column">
        <div className="flashcard-progress">
          <strong>
            {cardIndex + 1}/{filteredCards.length}
          </strong>
          <div
            className="flashcard-progress-track"
            role="progressbar"
            aria-label={t("flash.progress")}
            aria-valuemin={0}
            aria-valuemax={filteredCards.length}
            aria-valuenow={cardIndex + 1}
          >
            <span style={{ width: `${progressValue}%` }} />
          </div>
        </div>
        <div
          className={`flashcard ${flipped ? "flipped" : ""} ${flipDirection === "vie-to-eng" ? "reverse" : ""}`}
          onClick={() => setFlipped((v) => !v)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              setFlipped((v) => !v);
            }
          }}
          role="button"
          tabIndex={0}
          aria-label={t("flash.flip")}
        >
          <div className="flashcard-inner">
            <div className="flashcard-face flashcard-front">
              <button
                type="button"
                className={`review-star ${reviewedWords.has(String(activeCard.id)) ? "active" : ""}`}
                onClick={(event) => {
                  event.stopPropagation();
                  toggleReviewWord(activeCard.id);
                }}
                aria-label={t("flash.markReview")}
                title={t("flash.markReviewShort")}
              >
                <Star size={16} fill="currentColor" />
              </button>
              <button
                type="button"
                className="card-corner"
                onClick={(event) => {
                  event.stopPropagation();
                  speak(activeCard.english);
                }}
                aria-label={t("flash.listen")}
                title={t("flash.listen")}
              >
                <Volume2 size={15} />
              </button>
              <span className="flashcard-label">{frontLabel}</span>
              <strong>{displayFront}</strong>
              <span className="flip-hint">{t("flash.hintFront")}</span>
            </div>

            <div className="flashcard-face flashcard-back">
              <button
                type="button"
                className={`review-star ${reviewedWords.has(String(activeCard.id)) ? "active" : ""}`}
                onClick={(event) => {
                  event.stopPropagation();
                  toggleReviewWord(activeCard.id);
                }}
                aria-label={t("flash.markReview")}
                title={t("flash.markReviewShort")}
              >
                <Star size={16} fill="currentColor" />
              </button>
              <button
                type="button"
                className="card-corner"
                onClick={(event) => {
                  event.stopPropagation();
                  speak(activeCard.english);
                }}
                aria-label={t("flash.listen")}
                title={t("flash.listen")}
              >
                <Volume2 size={15} />
              </button>
              <span className="flashcard-label">{backLabel}</span>
              <strong>{displayBack}</strong>
              {activeCard.example && (
                <span className="flash-example">{activeCard.example}</span>
              )}
              <span className="flip-hint">{t("flash.hintBack")}</span>
            </div>
          </div>
        </div>

        <div className="flash-controls">
          <button
            type="button"
            className="secondary-button"
            onClick={() => nextCard(-1)}
            aria-label={t("flash.previous")}
          >
            <ArrowLeft size={34} />
          </button>
          <button
            type="button"
            className="primary-button"
            onClick={() => nextCard(1)}
            aria-label={t("flash.next")}
          >
            <ArrowRight size={34} />
          </button>
        </div>
      </div>
    </div>
  ) : (
    <EmptyState text={t("flash.noCards")} />
  );

  const searchTools = (
    <>
      <div className="toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCardIndex(0);
              setFlipped(false);
            }}
            placeholder={t("flash.search")}
          />
          {search && (
            <button
              type="button"
              className="clear-search-button"
              aria-label={t("terms.clearSearch")}
              onClick={() => {
                setSearch("");
                setCardIndex(0);
                setFlipped(false);
                setShowReviewList(false);
              }}
            >
              ×
            </button>
          )}
        </div>

        <div className="toolbar-actions">
          {studyMode === STUDY_MODES.FLASHCARD && (
            <button
              type="button"
              className="flip-direction-button"
              onClick={toggleFlipDirection}
              aria-label={t("flash.reverse")}
              title={t("flash.reverse")}
            >
              <ArrowUpDown size={16} />
            </button>
          )}

          <button
            type="button"
            className="review-button"
            onClick={() => setShowReviewList((value) => !value)}
          >
            <Star size={15} /> {t("flash.wordsToReview")}{" "}
            <span>{reviewCards.length}</span>
          </button>
        </div>
      </div>

      {showReviewList && (
        <div className="review-list-panel">
          {reviewCards.length ? (
            reviewCards.map((card) => (
              <button
                key={card.id}
                type="button"
                className="review-list-item"
                onClick={() => {
                  const index = chapterCards.findIndex(
                    (item) => String(item.id) === String(card.id),
                  );
                  if (index >= 0) {
                    setCardIndex(index);
                  }
                  setSearch("");
                  setShowReviewList(false);
                  setFlipped(false);
                }}
              >
                <span className="review-list-word">{card.english}</span>
                <span className="review-list-meaning">{card.vietnamese}</span>
              </button>
            ))
          ) : (
            <p className="review-empty">{t("flash.noReview")}</p>
          )}
        </div>
      )}
    </>
  );

  const multipleChoiceView = activeCard ? (
    <div className="multiple-choice-screen">
      <div className="multiple-choice-card">
        <div className="multiple-choice-header">
          {t("flash.chooseMeaning")}
        </div>
        <div className="multiple-choice-word">{activeCard.english}</div>

        <div className="multiple-choice-grid">
          {multipleChoiceOptions.map((option, index) => {
            const isCorrect = option === activeCard.vietnamese;
            const isSelected = selectedAnswer === option;
            const statusClass =
              isAnswerRevealed && isCorrect
                ? "correct"
                : isAnswerRevealed && isSelected && !isCorrect
                  ? "incorrect"
                  : "";

            return (
              <button
                key={`${option}-${index}`}
                type="button"
                className={`multiple-choice-option ${statusClass}`}
                onClick={() => {
                  const nextAnswer = option;
                  setSelectedAnswer(nextAnswer);
                  setIsAnswerRevealed(true);

                  if (nextAnswer === activeCard.vietnamese) {
                    window.setTimeout(() => {
                      setSelectedAnswer(null);
                      setIsAnswerRevealed(false);
                      nextCard(1);
                    }, 550);
                  }
                }}
              >
                <span className="choice-number">
                  {String.fromCharCode(65 + index)}
                </span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="multiple-choice-nav">
        <button
          className="secondary-button"
          onClick={() => nextCard(-1)}
          aria-label={t("flash.previous")}
        >
          <ArrowLeft size={18} />
        </button>
        <button
          className="primary-button"
          onClick={() => nextCard(1)}
          aria-label={t("flash.next")}
        >
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  ) : (
    <EmptyState text={t("flash.noCards")} />
  );

  return (
    <>
      {!selectedChapter ? (
        <VolumeChapterPage
          eyebrow={
            <>
              <Layers3 size={14} /> {t("flash.eyebrow")}
            </>
          }
          title={t("flash.title")}
          description={t("flash.description")}
          volumes={getTermSet(grade).volumes}
          onOpenChapter={onSelectChapter}
        />
      ) : selectedChapterMeta ? (
        <section
          className={`page-section flashcards-page-shell ${studyMode === STUDY_MODES.FLASHCARD ? "flashcard-mode" : ""}`}
        >
          <div className="chapter-detail-header">
            <div className="chapter-detail-title">
              <span>{getChapterLabel(selectedChapterMeta)}</span>
              <h2>{selectedChapterMeta.title}</h2>
            </div>
          </div>

          <div className="study-mode-switch" aria-label={t("flash.modeSelector")}>
            {modeOptions.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                className={`mode-toggle-button ${studyMode === id ? "active" : ""}`}
                onClick={() => setStudyMode(id)}
              >
                <Icon size={14} />
                <span>{label}</span>
              </button>
            ))}
          </div>

          {studyMode === STUDY_MODES.FLASHCARD ? (
            <>
              {searchTools}
              {flashcardView}
            </>
          ) : studyMode === STUDY_MODES.ACTIVE_RECALL ? (
            <>
              {searchTools}
              {activeRecallView}
            </>
          ) : studyMode === STUDY_MODES.FILL_THE_GAP ? (
            <FillTheGap chapterId={selectedChapter} grade={grade} />
          ) : (
            multipleChoiceView
          )}
        </section>
      ) : (
        <section className="page-section flashcards-page-shell">
          <div className="empty-chapter-panel">
            {t("flash.noChapter")}
          </div>
        </section>
      )}
    </>
  );
}
