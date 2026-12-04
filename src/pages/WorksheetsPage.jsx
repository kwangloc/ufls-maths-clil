import React from "react";
import { BookOpen, ClipboardList, ArrowRight, Download, ExternalLink } from "lucide-react";
import VolumeChapterPage from "../components/VolumeChapterPage";
import {
  getChapterById,
  getChapterLabel,
  getChapterShortLabel,
} from "../constants/chapterMeta";
import { html, t, useT } from "../i18n";
import { getWorksheetsForChapter } from "../worksheets";
import { getGradeWorksheet, getGradeWorksheetsForChapter } from "../gradeWorksheets";
import {
  getInteractiveGradeWorksheetUrl,
  gradeWorksheetShortName,
  gradeWorksheetTitle,
} from "../learningPath";
import { getTermSet } from "../termSets";
import { buildUrl, isPlainLeftClick, PAGES } from "../routing";

// Grade 6, 7 and 8 worksheets open in worksheet.html; other grades use the
// worksheet-view page.

// "Lesson 18: Equilateral Triangles..." -> "Equilateral Triangles...", since
// the card already shows the lesson number above the title.
function getCardTitle(title) {
  return title.replace(/^(Lesson \d+|Chapter [IVX]+):\s*/, "");
}

function getCardLabel(worksheet) {
  const chapter = getChapterShortLabel(worksheet.chapterId);
  return worksheet.isReview
    ? t("sheets.cardReview", { chapter })
    : t("sheets.cardLesson", { chapter, number: worksheet.lessonNumber });
}

function getGradeChapter(grade, chapterId) {
  return (
    getTermSet(grade)
      .volumes.flatMap((volume) => volume.chapters)
      .find((chapter) => chapter.id === chapterId) ?? null
  );
}

// Grade 6 links to worksheet.html; worksheets with an interactive version open there too.
// Other grades use the worksheet-view page (in place when onOpenWorksheet is given).
function getCards(grade, chapterId) {
  if (grade === 6) {
    return getWorksheetsForChapter(chapterId).map((worksheet) => ({
      id: worksheet.id,
      label: getCardLabel(worksheet),
      title: getCardTitle(worksheet.title),
      href: worksheet.href,
    }));
  }
  const termSet = getTermSet(grade);
  const chapter = termSet.chapterShortLabel(chapterId);
  return getGradeWorksheetsForChapter(grade, chapterId).map((worksheet) => {
    const onlineHref = getInteractiveGradeWorksheetUrl(worksheet);
    return {
      id: worksheet.id,
      isOnline: Boolean(onlineHref),
      label:
        worksheet.kind === "lesson"
          ? t("sheets.cardLesson", { chapter, number: worksheet.lessonNumber })
          : worksheet.kind === "review"
            ? t("sheets.cardReview", { chapter })
            : gradeWorksheetShortName(termSet, worksheet),
      title: getCardTitle(gradeWorksheetTitle(termSet, worksheet)),
      href:
        onlineHref ??
        buildUrl({ page: PAGES.WORKSHEET_VIEW, worksheet: worksheet.id, grade }),
    };
  });
}

export function WorksheetsChapterPage({ chapterId, grade = 6, onOpenWorksheet }) {
  useT();
  const chapter = grade === 6 ? getChapterById(chapterId) : getGradeChapter(grade, chapterId);
  const cards = chapter ? getCards(grade, chapterId) : [];
  const isPdf = grade !== 6;
  const hasOnlineChapterWorksheets = isPdf && cards.some((card) => card.isOnline);

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            <ClipboardList size={14} /> {t("sheets.eyebrow")}
          </div>
          <h1 {...html("sheets.title")} />
          <p>
            {t(
              hasOnlineChapterWorksheets
                ? "sheets.onlineChapterDescription"
                : isPdf
                  ? "sheets.pdfChapterDescription"
                  : "sheets.chapterDescription",
              { grade },
            )}
          </p>
        </div>
      </div>

      {chapter && (
        <div className="chapter-detail-header">
          <div className="chapter-detail-title">
            <span>{getChapterLabel(chapter)}</span>
            <h2>{chapter.title}</h2>
          </div>
        </div>
      )}

      {cards.length ? (
        <>
          <div className="resource-intro">
            <div className="resource-icon">
              <BookOpen size={24} />
            </div>
            <div>
              <strong>{t("sheets.introTitle")}</strong>
              <p>
                {t(
                  hasOnlineChapterWorksheets
                    ? "sheets.onlineIntro"
                    : isPdf
                      ? "sheets.pdfIntroText"
                      : "sheets.introText",
                )}
              </p>
            </div>
            <span className="resource-total">
              {t("sheets.total", { count: cards.length })}
            </span>
          </div>

          <div className="resource-grid">
            {cards.map((card, i) => (
              <a
                key={card.id}
                className="resource-card"
                href={card.href}
                onClick={(event) => {
                  if (
                    !isPdf ||
                    card.isOnline ||
                    !onOpenWorksheet ||
                    !isPlainLeftClick(event)
                  ) {
                    return;
                  }
                  event.preventDefault();
                  onOpenWorksheet(card.id);
                }}
              >
                <div className="resource-card-top">
                  <span className="resource-number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="resource-open">
                    <ClipboardList size={16} />
                  </span>
                </div>
                <span className="resource-chapter">{card.label}</span>
                <strong>{card.title}</strong>
                <span className="resource-link">
                  {t(
                    hasOnlineChapterWorksheets
                      ? "sheets.doOnlineWorksheet"
                      : isPdf
                        ? "sheets.open"
                        : "sheets.start",
                  )}{" "}
                  <ArrowRight size={15} />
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

/** A worksheet PDF of a grade other than 6, with online practice where available. */
export function WorksheetViewPage({ grade, worksheetId }) {
  useT();
  const worksheet = getGradeWorksheet(grade, worksheetId);
  if (!worksheet) {
    return (
      <section className="page-section">
        <div className="empty-chapter-panel">{t("sheets.notFound")}</div>
      </section>
    );
  }
  const termSet = getTermSet(grade);
  const title = gradeWorksheetTitle(termSet, worksheet);
  const fileName = `Grade${grade}_${worksheet.id}.pdf`;
  const onlineWorksheetHref = getInteractiveGradeWorksheetUrl(worksheet);
  const hasOnlineWorksheet = Boolean(onlineWorksheetHref);

  return (
    <section className="page-section worksheet-view">
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            <ClipboardList size={14} /> {t("sheets.eyebrow")} · {t("grade", { grade })}
          </div>
          <h1 className="worksheet-view-title">{title}</h1>
          <p>
            {t(
              hasOnlineWorksheet
                ? "sheets.onlineDescription"
                : "sheets.pdfDescription",
            )}
          </p>
        </div>
      </div>

      <div className="worksheet-view-actions">
        {hasOnlineWorksheet && (
          <a
            className="primary-button"
            href={onlineWorksheetHref}
          >
            <BookOpen size={16} aria-hidden="true" /> {t("sheets.doOnlineWorksheet")}
          </a>
        )}
        <a
          className="secondary-button"
          href={worksheet.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={16} aria-hidden="true" /> {t("sheets.openPdf")}
        </a>
        <a className="primary-button" href={worksheet.pdfUrl} download={fileName}>
          <Download size={16} aria-hidden="true" /> {t("sheets.downloadPdf")}
        </a>
      </div>

      <iframe
        className="worksheet-pdf-frame"
        src={worksheet.pdfUrl}
        title={t("sheets.pdfFrame", { title })}
      />
      <p className="worksheet-pdf-fallback">{t("sheets.pdfFallback")}</p>
    </section>
  );
}

export default function WorksheetsPage({ grade = 6, onOpenChapter }) {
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
      {...(grade === 6 ? {} : { volumes: getTermSet(grade).volumes })}
      onOpenChapter={onOpenChapter}
    />
  );
}
