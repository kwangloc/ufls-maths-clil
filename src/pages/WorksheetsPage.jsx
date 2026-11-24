import React from "react";
import { BookOpen, ClipboardList, ArrowRight } from "lucide-react";
import VolumeChapterPage from "../components/VolumeChapterPage";
import {
  getChapterById,
  getChapterLabel,
  getChapterShortLabel,
} from "../constants/chapterMeta";
import { html, t, useT } from "../i18n";
import { getWorksheetsForChapter } from "../worksheets";

// "Lesson 18: Equilateral Triangles..." -> "Equilateral Triangles...", since
// the card already shows the lesson number above the title.
function getCardTitle(worksheet) {
  return worksheet.title.replace(/^(Lesson \d+|Chapter [IVX]+):\s*/, "");
}

function getCardLabel(worksheet) {
  const chapter = getChapterShortLabel(worksheet.chapterId);
  return worksheet.isReview
    ? t("sheets.cardReview", { chapter })
    : t("sheets.cardLesson", { chapter, number: worksheet.lessonNumber });
}

export function WorksheetsChapterPage({ chapterId }) {
  useT();
  const chapter = getChapterById(chapterId);
  const worksheets = getWorksheetsForChapter(chapterId);

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            <ClipboardList size={14} /> {t("sheets.eyebrow")}
          </div>
          <h1 {...html("sheets.title")} />
          <p>{t("sheets.chapterDescription")}</p>
        </div>
      </div>

      <div className="chapter-detail-header">
        <div className="chapter-detail-title">
          <span>{getChapterLabel(chapter)}</span>
          <h2>{chapter.title}</h2>
        </div>
      </div>

      {worksheets.length ? (
        <>
          <div className="resource-intro">
            <div className="resource-icon">
              <BookOpen size={24} />
            </div>
            <div>
              <strong>{t("sheets.introTitle")}</strong>
              <p>{t("sheets.introText")}</p>
            </div>
            <span className="resource-total">
              {t("sheets.total", { count: worksheets.length })}
            </span>
          </div>

          <div className="resource-grid">
            {worksheets.map((worksheet, i) => (
              <a
                key={worksheet.id}
                className="resource-card"
                href={worksheet.href}
              >
                <div className="resource-card-top">
                  <span className="resource-number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="resource-open">
                    <ClipboardList size={16} />
                  </span>
                </div>
                <span className="resource-chapter">{getCardLabel(worksheet)}</span>
                <strong>{getCardTitle(worksheet)}</strong>
                <span className="resource-link">
                  {t("sheets.start")} <ArrowRight size={15} />
                </span>
              </a>
            ))}
          </div>
        </>
      ) : (
        <div className="empty-chapter-panel">
          {t("sheets.none")}
        </div>
      )}
    </section>
  );
}

export default function WorksheetsPage({ onOpenChapter }) {
  useT();
  return (
    <VolumeChapterPage
      eyebrow={
        <>
          <ClipboardList size={14} /> {t("sheets.eyebrow")}
        </>
      }
      title={t("sheets.title")}
      description={t("sheets.description")}
      volumeId="volume-1"
      onOpenChapter={onOpenChapter}
    />
  );
}
