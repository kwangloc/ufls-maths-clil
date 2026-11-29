import React, { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { LANGUAGES, setLanguage, useLanguage, useT } from "../i18n";

// Inline SVG flags, so they look the same on every system (Windows shows
// flag emoji as letters). The UK flag clips need ids unique to each copy.
function UnitedKingdomFlag() {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <clipPath id={`${id}-s`}>
        <path d="M0,0 v30 h60 v-30 z" />
      </clipPath>
      <clipPath id={`${id}-t`}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <g clipPath={`url(#${id}-s)`}>
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path
          d="M0,0 L60,30 M60,0 L0,30"
          clipPath={`url(#${id}-t)`}
          stroke="#C8102E"
          strokeWidth="4"
        />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

function VietnamFlag() {
  return (
    <svg viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="30" height="20" fill="#DA251D" />
      <polygon
        fill="#FFFF00"
        points="15,4 16.347,8.146 20.706,8.146 17.18,10.708 18.527,14.854 15,12.292 11.473,14.854 12.82,10.708 9.294,8.146 13.653,8.146"
      />
    </svg>
  );
}

const FLAGS = { en: UnitedKingdomFlag, vi: VietnamFlag };

function Flag({ code }) {
  const Icon = FLAGS[code];
  return (
    <span className="language-flag">
      <Icon />
    </span>
  );
}

/**
 * Flag + short code (EN / VN) in the header. Clicking it opens a menu titled
 * "Language" that lists each language by its full name.
 */
export default function LanguageSwitcher() {
  const language = useLanguage();
  const t = useT();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const menuId = useId();
  const current = LANGUAGES.find((item) => item.code === language) ?? LANGUAGES[0];

  useEffect(() => {
    if (!open) return undefined;
    function handlePointerDown(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={`language-switcher ${open ? "open" : ""}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="language-button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${t("language.change")}: ${current.name}`}
        title={t("language.change")}
        onClick={() => setOpen((value) => !value)}
      >
        <Flag code={current.code} />
        <span className="language-short">{current.short}</span>
        <ChevronDown className="language-chevron" size={14} aria-hidden="true" />
      </button>

      <div className="language-menu" id={menuId} hidden={!open}>
        <div className="language-menu-title" id={`${menuId}-title`}>
          {t("language.title")}
        </div>
        <ul role="list" aria-labelledby={`${menuId}-title`}>
          {LANGUAGES.map((item) => {
            const isCurrent = item.code === language;
            return (
              <li key={item.code}>
                <button
                  type="button"
                  className={`language-option ${isCurrent ? "active" : ""}`}
                  lang={item.code}
                  aria-current={isCurrent ? "true" : undefined}
                  onClick={() => {
                    setOpen(false);
                    setLanguage(item.code);
                  }}
                >
                  <Flag code={item.code} />
                  <span className="language-option-name">{item.name}</span>
                  {isCurrent && <Check size={16} aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
