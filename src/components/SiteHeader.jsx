import React, { useState } from "react";
import BrandLogo from "./BrandLogo";
import {
  GRADES,
  NAV_ITEMS,
  PAGES,
  RESOURCE_PAGES,
  buildUrl,
  getNavSection,
  isGradeReady,
  isPlainLeftClick,
} from "../routing";
import { useT } from "../i18n";
import LanguageSwitcher from "./LanguageSwitcher";

/**
 * The site header. Inside the app, pass onNavigate and onSelectGrade so a
 * plain click switches page without reloading. On standalone pages such as
 * worksheet.html, leave them out and every item works as an ordinary link.
 */
export default function SiteHeader({ activePage, onNavigate, onSelectGrade }) {
  const t = useT();
  const [openGradeMenu, setOpenGradeMenu] = useState(null);
  const activeSection = getNavSection(activePage);

  function followLink(event, action) {
    setOpenGradeMenu(null);
    if (!action || !isPlainLeftClick(event)) return;
    event.preventDefault();
    action();
  }

  return (
    <header className="horizontal-header">
      <a
        className="brand-block"
        href="/"
        aria-label={t("nav.homeLink")}
        onClick={(event) =>
          followLink(event, onNavigate && (() => onNavigate(PAGES.HOME)))
        }
      >
        <div className="brand-identity">
          <BrandLogo className="brand-mark" />
        </div>
      </a>

      <nav className="top-nav" aria-label={t("nav.main")}>
        {NAV_ITEMS.map((item) => {
          const hasGradeMenu = Boolean(RESOURCE_PAGES[item.id]);
          const isActive = activeSection === item.id;
          const label = t(item.labelKey);

          if (!hasGradeMenu) {
            return (
              <div key={item.id} className="nav-menu">
                <a
                  className={`nav-link ${isActive ? "active" : ""}`}
                  href={buildUrl({ page: item.id })}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(event) =>
                    followLink(
                      event,
                      onNavigate && (() => onNavigate(item.id)),
                    )
                  }
                >
                  <span>{label}</span>
                </a>
              </div>
            );
          }

          return (
            <div
              key={item.id}
              className={`nav-menu ${openGradeMenu === item.id ? "open" : ""}`}
              onMouseEnter={() => {
                if (window.matchMedia("(hover: hover)").matches) {
                  setOpenGradeMenu(item.id);
                }
              }}
              onMouseLeave={() => {
                if (window.matchMedia("(hover: hover)").matches) {
                  setOpenGradeMenu((current) =>
                    current === item.id ? null : current,
                  );
                }
              }}
              onFocus={() => setOpenGradeMenu(item.id)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setOpenGradeMenu((current) =>
                    current === item.id ? null : current,
                  );
                }
              }}
            >
              <button
                type="button"
                className={`nav-link ${isActive ? "active" : ""}`}
                aria-haspopup="true"
                aria-expanded={openGradeMenu === item.id}
                onClick={(event) => {
                  // A mouse or touch click opens the menu; keyboard Enter or
                  // Space (detail 0) toggles it.
                  if (event.detail > 0) {
                    setOpenGradeMenu(item.id);
                  } else {
                    setOpenGradeMenu((current) =>
                      current === item.id ? null : item.id,
                    );
                  }
                }}
              >
                <span>{label}</span>
              </button>
              <div className="grade-menu" aria-label={t("nav.grades", { section: label })}>
                {GRADES.map((grade) => (
                  <a
                    key={grade}
                    className="grade-option"
                    href={buildUrl({ page: item.id, grade })}
                    onClick={(event) =>
                      followLink(
                        event,
                        onSelectGrade && (() => onSelectGrade(item.id, grade)),
                      )
                    }
                  >
                    <span>{t("grade", { grade })}</span>
                    {!isGradeReady(item.id, grade) && (
                      <span className="grade-option-status">{t("comingSoon")}</span>
                    )}
                  </a>
                ))}
              </div>
            </div>
          );
        })}
        <LanguageSwitcher />
      </nav>
    </header>
  );
}
