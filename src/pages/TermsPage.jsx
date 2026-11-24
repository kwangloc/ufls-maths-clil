import React, { useMemo } from "react";
import { ArrowRight, Calculator } from "lucide-react";
import VolumeChapterPage from "../components/VolumeChapterPage";
import {
  CHAPTER_LESSON_RANGES,
  getChapterById,
  getChapterLabel,
} from "../constants/chapterMeta";
import { html, useT } from "../i18n";

export function TermsChapterPage({ chapterId, lessons, onOpenLesson }) {
  const t = useT();
  const chapter = getChapterById(chapterId);
  const lessonRange = CHAPTER_LESSON_RANGES[chapterId];
  const lessonList = useMemo(
    () =>
      lessonRange
        ? lessons.filter((lesson) => {
            const number = Number(lesson.match(/^Lesson (\d+):/)?.[1]);
            return number >= lessonRange[0] && number <= lessonRange[1];
          })
        : [],
    [lessonRange, lessons],
  );

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            <Calculator size={14} /> {t("terms.eyebrow")}
          </div>
          <h1 {...html("terms.title")} />
          <p>{t("terms.description")}</p>
        </div>
      </div>

      <div className="chapter-detail-header">
        <div className="chapter-detail-title">
          <span>{getChapterLabel(chapter)}</span>
          <h2>{chapter.title}</h2>
        </div>
      </div>

      {lessonList.length ? (
        <div className="lesson-picker-grid chapter-lesson-grid">
          {lessonList.map((item, index) => (
            <button
              key={item}
              type="button"
              className="lesson-card"
              onClick={() => onOpenLesson(item)}
            >
              <span className="resource-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <strong>{item}</strong>
              <span className="resource-link">
                {t("terms.openLesson")} <ArrowRight size={15} />
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="empty-chapter-panel">
          {t("terms.noLessons")}
        </div>
      )}
    </section>
  );
}

export default function TermsPage({ lessons, onOpenChapter }) {
  const t = useT();
  return (
    <VolumeChapterPage
      eyebrow={
        <>
          <Calculator size={14} /> {t("terms.eyebrow")}
        </>
      }
      title={t("terms.title")}
      description={t("terms.description")}
      volumeId="volume-1"
      onOpenChapter={onOpenChapter}
    />
  );
}
