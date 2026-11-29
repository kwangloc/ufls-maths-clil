import React, { useEffect, useMemo, useState } from "react";
import fillTheGapVolume1 from "../data/fillTheGapVolume1.json";
import fillTheGapVolume2 from "../data/fillTheGapVolume2.json";
import { useT } from "../i18n";

const fillTheGapLessons = [...fillTheGapVolume1, ...fillTheGapVolume2];

function normalizeAnswer(answer) {
  return answer.trim().toLocaleLowerCase().replace(/\s+/g, " ");
}

export default function FillTheGap({ chapterId }) {
  const t = useT();
  const [lessonIndex, setLessonIndex] = useState(0);
  const [filledAnswers, setFilledAnswers] = useState([]);
  const [selectedWord, setSelectedWord] = useState(null);
  const [isChecked, setIsChecked] = useState(false);

  useEffect(() => {
    setLessonIndex(0);
    setFilledAnswers([]);
    setSelectedWord(null);
    setIsChecked(false);
  }, [chapterId]);

  const lessons = useMemo(
    () => fillTheGapLessons.filter((item) => item.chapterId === chapterId),
    [chapterId],
  );
  const lesson = lessons[lessonIndex];

  const gapAnswers = useMemo(
    () => (lesson ? lesson.exercises.flatMap((exercise) => exercise.answers) : []),
    [lesson],
  );

  function placeWord(word, gapIndex) {
    if (!lesson.wordBank.includes(word)) return;

    setFilledAnswers((current) => {
      const next = [...current];
      const previousIndex = next.indexOf(word);
      if (previousIndex >= 0) next[previousIndex] = null;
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
            const isUsed = filledAnswers.includes(word);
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
