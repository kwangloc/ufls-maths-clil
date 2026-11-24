import React from "react";
import {
  BookOpen,
  Layers3,
  ArrowRight,
  UserRound,
  NotebookPen,
  PencilRuler,
  Star,
  UsersRound,
} from "lucide-react";
import { html, useT } from "../i18n";

export default function HomePage({ navigate }) {
  const t = useT();
  return (
    <section className="home-page hunt-homepage">
      <div className="hunt-hero">
        <div className="hunt-copy">
          <h1>{t("home.welcome")}</h1>
          <p className="hunt-quote">{t("home.quote")}</p>
          <p className="hunt-sub">{t("home.sub")}</p>
        </div>

        <img
          className="hunt-illustration-image"
          src="/Home-search-logo.svg"
          alt={t("home.logoAlt")}
          aria-label={t("home.logoAlt")}
        />
      </div>

      <div className="hunt-info-grid">
        <div className="info-panel">
          <div className="info-avatar">
            <UserRound size={28} strokeWidth={2.2} />
          </div>
          <p>{t("home.info1")}</p>
        </div>

        <div className="info-panel info-panel-alt">
          <div className="info-icon">
            <BookOpen size={36} />
          </div>
          <p>{t("home.info2")}</p>
        </div>
      </div>

      <div className="section-heading">
        <h2 {...html("home.start")} />
      </div>

      <div className="feature-grid">
        <button
          className="feature-card feature-card-simple"
          onClick={() => navigate("terms")}
        >
          <PencilRuler
            className="feature-card-icon"
            size={44}
            strokeWidth={1.3}
          />
          <strong>{t("section.terms")}</strong>
          <p>{t("home.terms.text")}</p>
          <span className="feature-bottom">
            {t("home.terms.cta")} <ArrowRight size={15} />
          </span>
        </button>

        <button
          className="feature-card feature-card-simple"
          onClick={() => navigate("flashcards")}
        >
          <Layers3
            className="feature-card-icon"
            size={44}
            strokeWidth={1.3}
          />
          <strong>{t("section.flashcards")}</strong>
          <p>{t("home.flashcards.text")}</p>
          <span className="feature-bottom">
            {t("home.flashcards.cta")} <ArrowRight size={15} />
          </span>
        </button>

        <button
          className="feature-card feature-card-simple"
          onClick={() => navigate("worksheets")}
        >
          <NotebookPen
            className="feature-card-icon"
            size={44}
            strokeWidth={1.3}
          />
          <strong>{t("section.worksheets")}</strong>
          <p>{t("home.worksheets.text")}</p>
          <span className="feature-bottom">
            {t("home.worksheets.cta")} <ArrowRight size={15} />
          </span>
        </button>

        <button
          className="feature-card feature-card-simple"
          onClick={() => navigate("tips")}
        >
          <Star className="feature-card-icon" size={44} strokeWidth={1.3} />
          <strong>{t("section.tips")}</strong>
          <p>{t("home.tips.text")}</p>
          <span className="feature-bottom">
            {t("home.tips.cta")} <ArrowRight size={15} />
          </span>
        </button>

        <button
          className="feature-card feature-card-simple"
          onClick={() => navigate("about")}
        >
          <UsersRound
            className="feature-card-icon"
            size={44}
            strokeWidth={1.3}
          />
          <strong>{t("section.about")}</strong>
          <p>{t("home.about.text")}</p>
          <span className="feature-bottom">
            {t("home.about.cta")} <ArrowRight size={15} />
          </span>
        </button>
      </div>

    </section>
  );
}
