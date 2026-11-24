import React, { useMemo } from "react";
import {
  Calculator,
  Search,
  ChevronDown,
  Volume2,
} from "lucide-react";
import EmptyState from "../components/EmptyState";
import { html, useT } from "../i18n";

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

export default function LessonDetailPage({
  terms,
  lesson,
  lessons,
  search,
  setSearch,
  onLessonChange,
}) {
  const t = useT();
  const filteredTerms = useMemo(() => {
    return terms.filter((term) => {
      const text =
        `${term.english} ${term.vietnamese} ${term.example} ${term.ipa} ${term.lesson}`.toLowerCase();
      const matchesSearch = text.includes(search.toLowerCase());
      const matchesLesson = lesson === "all" || term.lesson === lesson;
      return matchesSearch && matchesLesson;
    });
  }, [search, lesson, terms]);
  const lessonNumber = Number(/^Lesson\s+(\d+)/.exec(lesson)?.[1]);
  const realLifeResource = REAL_LIFE_RESOURCES[lessonNumber];

  function speak(text) {
    if ("speechSynthesis" in window && text) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      window.speechSynthesis.speak(utterance);
    }
  }

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            <Calculator size={14} /> {t("terms.eyebrow")}
          </div>
          <h1>{lesson === "all" ? t("section.terms") : lesson}</h1>
          <p>{t("terms.description")}</p>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-box">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("terms.search")}
          />
          {search && (
            <button
              type="button"
              className="clear-search-button"
              aria-label={t("terms.clearSearch")}
              onClick={() => setSearch("")}
            >
              ×
            </button>
          )}
        </div>
        <label className="select-wrap">
          <span>{t("terms.lessonPicker")}</span>
          <select
            value={lesson}
            onChange={(e) => onLessonChange(e.target.value)}
          >
            <option value="all">{t("allLessons")}</option>
            {lessons.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <ChevronDown size={15} />
        </label>
      </div>

      <div className="results-line">
        <span {...html("terms.found", { count: filteredTerms.length })} />
        <span>{t("terms.direction")}</span>
      </div>

      <div className="terms-table-wrap">
        <table className="terms-table">
          <thead>
            <tr>
              <th>{t("terms.colEnglish")}</th>
              <th>{t("terms.colVietnamese")}</th>
              <th>{t("terms.colExample")}</th>
              <th>{t("terms.colIpa")}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredTerms.map((term, i) => (
              <tr key={`${term.id}-${i}`}>
                <td>
                  <div className="term-en">{term.english || "—"}</div>
                  <div className="term-lesson">{term.lesson}</div>
                </td>
                <td className="term-vi">{term.vietnamese || "—"}</td>
                <td className="term-example">{term.example || "—"}</td>
                <td className="term-ipa">{term.ipa || "—"}</td>
                <td>
                  <button
                    className="icon-button"
                    title={t("terms.hear")}
                    aria-label={t("terms.hear")}
                    onClick={() => speak(term.english)}
                  >
                    <Volume2 size={17} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filteredTerms.length && (
          <EmptyState text={t("terms.noMatch")} />
        )}
      </div>

      {realLifeResource && (
        <section
          className="real-life-resource"
          aria-labelledby={`real-life-title-${lessonNumber}`}
        >
          <div className="real-life-resource-preview">
            <h2 id={`real-life-title-${lessonNumber}`}>{t("terms.realLife")}</h2>
            <img src={realLifeResource.image} alt={realLifeResource.alt} />
            {realLifeResource.previewHref ? (
              <a
                className="real-life-download"
                href={realLifeResource.previewHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("terms.previewLabel", { number: lessonNumber })}
              >
                {t("terms.previewNow")}
              </a>
            ) : (
              <button
                className="real-life-download"
                type="button"
                disabled
                aria-label={t("terms.previewSoonLabel", { number: lessonNumber })}
              >
                {t("terms.previewSoon")}
              </button>
            )}
          </div>
          <div className="real-life-resource-description">
            <p>{t("terms.realLifeText")}</p>
            <ul>
              <li>{t("terms.realLifeItem1")}</li>
              <li>{t("terms.realLifeItem2")}</li>
            </ul>
          </div>
        </section>
      )}
    </section>
  );
}
