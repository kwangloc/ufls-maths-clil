import React, { useEffect, useMemo, useState } from "react";
import fillTheGapVolume1 from "../data/fillTheGapVolume1.json";
import fillTheGapVolume2 from "../data/fillTheGapVolume2.json";
import { useT } from "../i18n";

// Lessons by grade. Grade 6 is in fillTheGapVolume1/2.json; other grades come
// from scripts/import-fill-the-gap.mjs as fillTheGapGrade<grade>Volume<n>.json
// and are picked up here without code changes. Used on flashcards and Grade 7
// worksheet pages.
const LESSONS_BY_GRADE = { 6: [...fillTheGapVolume1, ...fillTheGapVolume2] };
const imported = import.meta.glob("../data/fillTheGapGrade*Volume*.json", {
  eager: true,
  import: "default",
});
for (const [file, lessons] of Object.entries(imported).sort(([a], [b]) => a.localeCompare(b))) {
  const grade = Number(/fillTheGapGrade(\d+)Volume/.exec(file)[1]);
  LESSONS_BY_GRADE[grade] = [...(LESSONS_BY_GRADE[grade] ?? []), ...lessons];
}

function normalizeAnswer(answer) {
  return answer.trim().toLocaleLowerCase().replace(/\s+/g, " ");
}

export function hasFillTheGapExercises(chapterId, grade) {
  return (LESSONS_BY_GRADE[grade] ?? []).some((lesson) => lesson.chapterId === chapterId);
}

// A word can go in as many gaps as the answers need it (some lessons use
// "Number line" twice); once it fills that many, it is greyed out.
export default function FillTheGap({ chapterId, grade = 6, initialLessonNumber = null }) {
  const t = useT();
  const lessons = useMemo(
    () => (LESSONS_BY_GRADE[grade] ?? []).filter((item) => item.chapterId === chapterId),
    [chapterId, grade],
  );
  const [lessonIndex, setLessonIndex] = useState(() => {
    const index = lessons.findIndex((lesson) => lesson.lessonNumber === initialLessonNumber);
    return index >= 0 ? index : 0;
  });
  const [filledAnswers, setFilledAnswers] = useState([]);
  const [selectedWord, setSelectedWord] = useState(null);
  const [isChecked, setIsChecked] = useState(false);

  useEffect(() => {
    const index = lessons.findIndex((lesson) => lesson.lessonNumber === initialLessonNumber);
    setLessonIndex(index >= 0 ? index : 0);
    setFilledAnswers([]);
    setSelectedWord(null);
    setIsChecked(false);
  }, [chapterId, grade, initialLessonNumber, lessons]);
  const lesson = lessons[lessonIndex];

  const gapAnswers = useMemo(
    () => (lesson ? lesson.exercises.flatMap((exercise) => exercise.answers) : []),
    [lesson],
  );

  // How many gaps each word may fill: how often it is an answer (at least 1).
  function allowedUses(word) {
    const key = normalizeAnswer(word);
    return Math.max(1, gapAnswers.filter((answer) => normalizeAnswer(answer) === key).length);
  }

  function timesUsed(word, answers = filledAnswers) {
    return answers.filter((value) => value === word).length;
  }

  function placeWord(word, gapIndex) {
    if (!lesson.wordBank.includes(word)) return;

    setFilledAnswers((current) => {
      const next = [...current];
      if (next[gapIndex] !== word && timesUsed(word, next) >= allowedUses(word)) {
        // All its uses are taken: move it from the gap it filled first.
        next[next.indexOf(word)] = null;
      }
      next[gapIndex] = word;
      return next;
    });
    setSelectedWord(null);
    setIsChecked(false);
  }

  function handleGapClick(gapIndex) {
    if (selectedWord) {
      placeWord(selectedWord, gapIndex);
      return;
    }

    if (filledAnswers[gapIndex]) {
      setFilledAnswers((current) => {
        const next = [...current];
        next[gapIndex] = null;
        return next;
      });
      setIsChecked(false);
    }
  }

  function handleNextLesson() {
    setLessonIndex((current) => (current + 1) % lessons.length);
    setFilledAnswers([]);
    setSelectedWord(null);
    setIsChecked(false);
  }

  let gapIndex = 0;

  if (!lesson) {
    return (
      <section className="fill-gap-screen" aria-label={t("gap.exercise")}>
        <div className="empty-chapter-panel">
          {t("gap.none")}
        </div>
      </section>
    );
  }

  return (
    <section className="fill-gap-screen" aria-label={t("gap.exercise")}>
      <div className="fill-gap-heading">
        <div>
          <span className="fill-gap-eyebrow">
            {t("gap.position", {
              number: lesson.lessonNumber,
              index: lessonIndex + 1,
              total: lessons.length,
            })}
          </span>
          <h3>{lesson.title}</h3>
        </div>
        <label className="fill-gap-lesson-picker">
          <span>{t("gap.chooseLesson")}</span>
          <select
            value={lessonIndex}
            onChange={(event) => {
              setLessonIndex(Number(event.target.value));
              setFilledAnswers([]);
              setSelectedWord(null);
              setIsChecked(false);
            }}
          >
            {lessons.map((item, index) => (
              <option key={item.title} value={index}>
                {item.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="fill-gap-word-bank" aria-label={t("gap.wordBank")}>
        <div className="fill-gap-bank-title">{t("gap.wordBankTitle")}</div>
        <div className="fill-gap-word-list">
          {lesson.wordBank.map((word) => {
            const isUsed = timesUsed(word) >= allowedUses(word);
            return (
              <button
                key={word}
                type="button"
                className={`fill-gap-word ${isUsed ? "used" : ""} ${selectedWord === word ? "selected" : ""}`}
                draggable={!isUsed}
                aria-pressed={selectedWord === word}
                disabled={isUsed}
                onClick={() =>
                  setSelectedWord((current) => (current === word ? null : word))
                }
                onDragStart={(event) => {
                  event.dataTransfer.setData("text/plain", word);
                  event.dataTransfer.effectAllowed = "move";
                }}
              >
                {word}
              </button>
            );
          })}
        </div>
        <p className="fill-gap-hint">{t("gap.hint")}</p>
      </div>

      <div className="fill-gap-exercise-card">
        <div className="fill-gap-instructions">{t("gap.instructions")}</div>
        <ol className="fill-gap-exercise-list">
          {lesson.exercises.map((exercise, exerciseIndex) => {
            let exerciseGapIndex = 0;
            return (
              <li key={`${lesson.title}-${exerciseIndex}`}>
                {exercise.text.split(/(_{3,})/g).map((part, partIndex) => {
                  if (!/^_{3,}$/.test(part)) {
                    return <React.Fragment key={partIndex}>{part}</React.Fragment>;
                  }

                  const currentGapIndex = gapIndex;
                  gapIndex += 1;
                  const answer = exercise.answers[exerciseGapIndex];
                  exerciseGapIndex += 1;
                  const value = filledAnswers[currentGapIndex];
                  const isCorrect =
                    value && normalizeAnswer(value) === normalizeAnswer(answer);
                  const statusClass = isChecked
                    ? isCorrect
                      ? "correct"
                      : "incorrect"
                    : "";

                  return (
                    <button
                      key={partIndex}
                      type="button"
                      className={`fill-gap-blank ${statusClass} ${value ? "filled" : ""}`}
                      aria-label={`${t("gap.blank", { number: currentGapIndex + 1 })}${value ? `: ${value}` : ""}`}
                      onClick={() => handleGapClick(currentGapIndex)}
                      onDragOver={(event) => event.preventDefault()}
                      onDrop={(event) => {
                        event.preventDefault();
                        placeWord(
                          event.dataTransfer.getData("text/plain"),
                          currentGapIndex,
                        );
                      }}
                    >
                      {value || "____________"}
                    </button>
                  );
                })}
              </li>
            );
          })}
        </ol>
      </div>

      {isChecked && (
        <div className="fill-gap-answer-key" aria-live="polite">
          <strong>{t("gap.correctAnswers")}</strong>
          <ol>
            {gapAnswers.map((answer, index) => (
              <li key={`${index}-${answer}`}>{answer}</li>
            ))}
          </ol>
        </div>
      )}

      <div className="fill-gap-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={() => setIsChecked(true)}
        >
          {t("gap.check")}
        </button>
        <button
          type="button"
          className="primary-button"
          onClick={handleNextLesson}
        >
          {t("gap.nextLesson")}
        </button>
      </div>
    </section>
  );
}
