import React from "react";
import { ArrowRight } from "lucide-react";
import { VOLUMES } from "../constants/chapterMeta";

// Chapter cards show a topic-coloured dot and an arrow, on Maths terms,
// Flashcards and Worksheets. Dot colours come from `topic` in chapterMeta.js.
export default function VolumeChapterPage({
  eyebrow,
  title,
  description,
  onOpenChapter,
  chapterContent,
  headingAside,
}) {
  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h1 dangerouslySetInnerHTML={{ __html: title }} />
          <p>{description}</p>
        </div>
        {headingAside && <div className="page-heading-aside">{headingAside}</div>}
      </div>

      <div className="volume-chapters-grid topic-cards">
        {VOLUMES.map((volume) => {
          const chapters = chapterContent ?? volume.chapters;

          return (
            <div className="volume-chapter-column" key={volume.id}>
              <div className="chapter-volume-wrap">
                <div className="volume-pill">{volume.label}</div>
              </div>

              <div className="chapter-selector-grid">
                {chapters.map((chapter) => (
                  <button
                    key={chapter.id}
                    type="button"
                    className="chapter-choice"
                    onClick={() => onOpenChapter(chapter.id)}
                  >
                    {(
                      <span
                        className={`chapter-dot chapter-dot--${chapter.topic ?? "number"}`}
                        aria-hidden="true"
                      />
                    )}
                    <span className="chapter-text">
                      <span className="chapter-label">{chapter.label}</span>
                      <span className="chapter-title">{chapter.title}</span>
                    </span>
                    {(
                      <ArrowRight
                        className="chapter-arrow"
                        size={18}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
