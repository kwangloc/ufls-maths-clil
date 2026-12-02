import React from "react";
import { useT } from "../i18n";

// The site's user guide video, shown on Home above Questions & Feedback.
// The file is public/videos/user-guide.mp4 (copied from "final-user guide.mp4").
export default function UserGuideVideo() {
  const t = useT();
  return (
    <section className="user-guide-section" aria-labelledby="user-guide-title">
      <div className="user-guide-shell">
        <h2 id="user-guide-title" className="user-guide-title">
          {t("guide.title")}
        </h2>
        <p className="user-guide-text">{t("guide.text")}</p>
        <video
          className="user-guide-video"
          src="/videos/user-guide.mp4"
          controls
          preload="metadata"
          playsInline
        >
          {t("guide.unsupported")}
        </video>
      </div>
    </section>
  );
}
