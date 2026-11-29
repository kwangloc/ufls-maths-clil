import React, { useEffect, useState } from "react";
import { Check, Copy, Volume2 } from "lucide-react";
import talkMoves from "../data/talkMoves";
import { useLanguage, useT } from "../i18n";

function speak(text) {
  if (!("speechSynthesis" in window) || !text) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

// Spoken without the brackets: "Read this aloud: expression."
function spokenText(text) {
  return text.replace(/[[\]“”"]/g, "");
}

// "Read this aloud: [expression]." with the bracketed part highlighted.
// Vietnamese lines show their bracketed part in bold instead.
function FrameText({ text, slotClass }) {
  return text.split(/(\[[^\]]+\])/g).map((part, index) =>
    /^\[.*\]$/.test(part) ? (
      <span key={index} className={slotClass}>
        {part.slice(1, -1)}
      </span>
    ) : (
      <React.Fragment key={index}>{part}</React.Fragment>
    ),
  );
}

function SpeakButton({ text, label, className = "" }) {
  const t = useT();
  return (
    <button
      type="button"
      className={`talk-icon-button ${className}`.trim()}
      onClick={() => speak(spokenText(text))}
      aria-label={label}
      title={t("talk.listen")}
    >
      <Volume2 size={17} aria-hidden="true" />
    </button>
  );
}

function CopyButton({ text }) {
  const t = useT();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 1500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Clipboard blocked (e.g. not https): nothing to do.
    }
  }

  return (
    <button type="button" className="talk-copy-button" onClick={copy}>
      {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      <span aria-live="polite">{copied ? t("talk.copied") : t("talk.copy")}</span>
    </button>
  );
}

// One talk move (Read, Describe, ...) with its five sentence frames; the list
// on the left switches between moves.
export default function TalkMovesPage({ moveId, onSelectMove }) {
  const t = useT();
  const vietnamese = useLanguage() === "vi";
  const index = Math.max(
    0,
    talkMoves.findIndex((move) => move.id === moveId),
  );
  const move = talkMoves[index];

  return (
    <section className="page-section talk-moves-page">
      <div className="talk-moves-layout">
        <nav className="talk-moves-nav" aria-label={t("talk.moves")}>
          <h2>{t("talk.moves")}</h2>
          <ul>
            {talkMoves.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={item.id === move.id ? "active" : ""}
                  aria-current={item.id === move.id ? "page" : undefined}
                  onClick={() => onSelectMove(item.id)}
                >
                  <span
                    className="talk-moves-dot"
                    style={{ background: item.color }}
                    aria-hidden="true"
                  />
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <article className="talk-move-panel" aria-labelledby="talk-move-title">
          <div className="talk-move-count">
            {t("talk.count", { number: index + 1, total: talkMoves.length })}
          </div>
          <h1 id="talk-move-title">
            {move.label}
            <span className="talk-move-vi" lang="vi">
              {move.vi}
            </span>
          </h1>
          <div className="talk-move-subtitle">{t("talk.soundsLike")}</div>

          <ol className="talk-frames">
            {move.frames.map((frame) => (
              <li key={frame.code} className="talk-frame">
                <div className="talk-frame-label">
                  <strong style={{ color: move.color }}>{frame.code}</strong> ·{" "}
                  {vietnamese ? frame.titleVi : frame.title}
                </div>

                <div className="talk-frame-main">
                  <div className="talk-frame-text">
                    <p className="talk-frame-en">
                      “<FrameText text={frame.frame} slotClass="talk-slot" />”
                    </p>
                    <p className="talk-frame-vi" lang="vi">
                      <FrameText text={frame.vi} slotClass="talk-slot-vi" />
                    </p>
                  </div>
                  <div className="talk-frame-actions">
                    <SpeakButton
                      text={frame.frame}
                      label={t("talk.listenTo", { code: frame.code })}
                    />
                    <CopyButton text={frame.frame} />
                  </div>
                </div>

                <div className="talk-example">
                  <span className="talk-example-tag">e.g.</span>
                  <p>{frame.example}</p>
                  <SpeakButton
                    text={frame.example}
                    label={t("talk.listenExample", { code: frame.code })}
                    className="is-small"
                  />
                </div>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  );
}
