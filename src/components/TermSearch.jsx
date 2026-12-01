import React, { useEffect, useMemo, useRef, useState } from "react";
import { Search, Volume2 } from "lucide-react";
import { useT } from "../i18n";

const MAX_RESULTS = 10;

// Lowercase, drop Vietnamese tone marks and đ, so "phan so" finds "Phân số".
function fold(text) {
  return String(text ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/\s+/g, " ")
    .trim();
}

function speak(text) {
  if ("speechSynthesis" in window && text) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    window.speechSynthesis.speak(utterance);
  }
}

// "Lesson 23: Extending the concept..." -> "Lesson 23"
function shortLesson(lesson) {
  return /^Lesson\s+\d+/i.exec(lesson)?.[0] ?? lesson;
}

// Small search pill on the Maths terms page. It searches the terms of every
// grade (ALL_TERMS in termSets.js, passed in), listing the page's own grade
// first among equally good matches; each result names its grade and lesson.
// onOpenLesson(lessonName, termId, grade) opens the term in its own grade.
export default function TermSearch({ terms, grade, onOpenLesson }) {
  const t = useT();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  const index = useMemo(
    () =>
      terms.map((term) => ({
        term,
        english: fold(term.english),
        vietnamese: fold(term.vietnamese),
      })),
    [terms],
  );

  const results = useMemo(() => {
    const q = fold(query);
    if (!q) return [];
    return index
      .map((item) => {
        let rank = -1;
        if (item.english.startsWith(q) || item.vietnamese.startsWith(q)) rank = 0;
        else if (item.english.includes(q) || item.vietnamese.includes(q)) rank = 1;
        // Same quality of match: this page's grade first.
        if (rank >= 0 && item.term.grade !== grade) rank += 0.5;
        return { term: item.term, rank };
      })
      .filter((item) => item.rank >= 0)
      .sort((a, b) => a.rank - b.rank)
      .slice(0, MAX_RESULTS)
      .map((item) => item.term);
  }, [index, query, grade]);

  // Close the dropdown when clicking anywhere else.
  useEffect(() => {
    function onPointerDown(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const showDropdown = open && query.trim() !== "";

  return (
    <div className="term-search" ref={rootRef}>
      <label className="term-search-pill">
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
            if (e.key === "Enter" && results[0]) onOpenLesson(results[0].lesson, results[0].id, results[0].grade);
          }}
          placeholder={t("termSearch.placeholder")}
          aria-label={t("termSearch.label")}
          autoComplete="off"
        />
      </label>

      {showDropdown && (
        <div className="term-search-dropdown" aria-live="polite">
          {results.length === 0 ? (
            <p className="term-search-empty">
              {t("termSearch.none", { query: query.trim() })}
            </p>
          ) : (
            <ul>
              {results.map((term) => (
                <li key={term.id} className="term-search-item">
                  <button
                    type="button"
                    className="term-search-open"
                    onClick={() => onOpenLesson(term.lesson, term.id, term.grade)}
                    title={term.lesson}
                  >
                    <span className="term-search-english">{term.english}</span>
                    <span className="term-search-vietnamese">{term.vietnamese}</span>
                    <span className="term-search-lesson">{t("termSearch.where", { grade: term.grade, lesson: shortLesson(term.lesson) })}</span>
                  </button>
                  <button
                    type="button"
                    className="term-search-speak"
                    aria-label={t("termSearch.listen", { term: term.english })}
                    onClick={() => speak(term.english)}
                  >
                    <Volume2 size={15} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
