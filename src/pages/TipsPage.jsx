import React from "react";
import { Lightbulb } from "lucide-react";
import teachingTips from "../data/teachingTips";
import LetsTalkOrbit from "../components/LetsTalkOrbit";
import { html, useT } from "../i18n";

export default function TipsPage({ onOpenTip, onOpenTalkMove }) {
  const t = useT();
  return (
    <section className="page-section">
      <div className="eyebrow">
        <Lightbulb size={14} /> {t("tips.eyebrow")}
      </div>
      <LetsTalkOrbit onOpenMove={onOpenTalkMove} />

      <div className="page-heading">
        <div>
          <h1 {...html("tips.title")} />
          <p>{t("tips.description")}</p>
        </div>
      </div>

      <div className="teaching-tip-grid">
        {teachingTips.map((tip) => (
          <button
            key={tip.id}
            type="button"
            className="teaching-tip-card"
            onClick={() => onOpenTip(tip.id)}
          >
            <img src={tip.image} alt={tip.imageAlt} />
            <span className="teaching-tip-card-title">{tip.title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export function TeachingTipDetailPage({ tipId }) {
  const t = useT();
  const tip = teachingTips.find((item) => item.id === tipId);

  if (!tip) {
    return null;
  }

  return (
    <section className="page-section">
      <article
        className="teaching-tip-details"
        aria-labelledby={`teaching-tip-title-${tip.id}`}
      >
        <img
          className="teaching-tip-detail-image"
          src={tip.image}
          alt={tip.imageAlt}
        />
        <div className="teaching-tip-detail-content">
          <div className="eyebrow">{t("tips.detailEyebrow")}</div>
          <h1 id={`teaching-tip-title-${tip.id}`}>{tip.title}</h1>
          <div className="teaching-tip-copy">
            {tip.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            {tip.items.length > 0 && (
              <>
                {tip.itemsHeading && <h2>{tip.itemsHeading}</h2>}
                <ul>
                  {tip.items.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.text}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {tip.closing && <p>{tip.closing}</p>}
          </div>
        </div>
      </article>
    </section>
  );
}
