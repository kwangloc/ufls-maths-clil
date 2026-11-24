import React from "react";
import { GraduationCap } from "lucide-react";
import { html, useT } from "../i18n";

export default function AboutPage() {
  const t = useT();
  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <div className="eyebrow">
            <GraduationCap size={14} /> {t("about.eyebrow")}
          </div>
          <h1 {...html("about.title")} />
          <p>{t("about.lead")}</p>
        </div>
      </div>

      <div className="about-card">
        <p {...html("about.p1")} />
        <p>{t("about.p2")}</p>
        <p>{t("about.p3")}</p>
      </div>
    </section>
  );
}
