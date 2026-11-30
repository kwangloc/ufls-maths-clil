import React from "react";
import { GraduationCap, Star } from "lucide-react";
import { html, useT } from "../i18n";

const TEAM = [
  "Tran Thi Huy Tram",
  "Tran Thi Hoang Ha",
  "Nguyen Thi Thuy Tram",
  "Ho Thi Phuong Uyen",
  "Nguyen Hoang Nhu",
];

// `dash` is the pattern of bright streaks that travel round each ring (in
// hundredths of its length); inner rings turn faster, as real ones do.
const RINGS = [
  { rx: 250, ry: 62, opacity: 0.5, dash: "7 5 2 6", seconds: 34 },
  { rx: 232, ry: 56, opacity: 0.35, dash: "4 8 9 4", seconds: 30 },
  { rx: 214, ry: 50, opacity: 0.45, dash: "10 6 3 6", seconds: 26 },
  { rx: 196, ry: 45, opacity: 0.3, dash: "5 7 6 7", seconds: 22 },
];

// A ringed planet drawn in SVG. The rings are drawn twice: the back half
// before the planet and the front half after it, so they wrap around it. Each
// ring is a faint full line plus brighter streaks that move round it.
function Planet({ label }) {
  const rings = (clip) => (
    <g clipPath={`url(#${clip})`}>
      {RINGS.map((ring) => (
        <React.Fragment key={ring.rx}>
          <ellipse
            cx="0"
            cy="0"
            rx={ring.rx}
            ry={ring.ry}
            fill="none"
            stroke="#c9cbe6"
            strokeOpacity={ring.opacity * 0.45}
            strokeWidth="1.6"
          />
          <ellipse
            className="about-ring-flow"
            cx="0"
            cy="0"
            rx={ring.rx}
            ry={ring.ry}
            fill="none"
            stroke="#e4e6ff"
            strokeOpacity={Math.min(1, ring.opacity * 1.5)}
            strokeWidth="1.8"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray={ring.dash}
            style={{ animationDuration: `${ring.seconds}s` }}
          />
        </React.Fragment>
      ))}
    </g>
  );

  return (
    <svg
      className="about-planet"
      viewBox="0 0 600 520"
      role="img"
      aria-label={label}
    >
      <defs>
        <radialGradient id="about-planet-body" cx="0.68" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#b3b7ff" />
          <stop offset="0.35" stopColor="#7b74e6" />
          <stop offset="0.75" stopColor="#4a3fa8" />
          <stop offset="1" stopColor="#231c5c" />
        </radialGradient>
        <radialGradient id="about-planet-shade" cx="0.25" cy="0.85" r="0.75">
          <stop offset="0" stopColor="#0b0a1f" stopOpacity="0.75" />
          <stop offset="1" stopColor="#0b0a1f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="about-planet-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.15" stopColor="#fff3d6" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#f3cfa4" stopOpacity="0.25" />
          <stop offset="1" stopColor="#f3cfa4" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="about-planet-haze" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#6e5ef5" stopOpacity="0.28" />
          <stop offset="1" stopColor="#6e5ef5" stopOpacity="0" />
        </radialGradient>
        <filter id="about-planet-clouds" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.018"
            numOctaves="4"
            seed="7"
            stitchTiles="stitch"
          />
          <feColorMatrix
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 -0.35"
          />
        </filter>
        {/* One seamless tile of clouds; two copies side by side scroll across
            the disc so the planet seems to turn. */}
        <rect
          id="about-planet-cloud-tile"
          x="-160"
          y="-200"
          width="320"
          height="400"
          filter="url(#about-planet-clouds)"
        />
        <clipPath id="about-planet-disc">
          <circle cx="300" cy="270" r="150" />
        </clipPath>
        <clipPath id="about-rings-back">
          <rect x="-300" y="-120" width="600" height="120" />
        </clipPath>
        <clipPath id="about-rings-front">
          <rect x="-300" y="0" width="600" height="120" />
        </clipPath>
      </defs>

      <circle cx="300" cy="270" r="250" fill="url(#about-planet-haze)" />

      <g transform="translate(300 270) rotate(-24)">{rings("about-rings-back")}</g>

      <circle cx="300" cy="270" r="150" fill="url(#about-planet-body)" />
      <g clipPath="url(#about-planet-disc)" opacity="0.3">
        <g transform="translate(300 270) rotate(-24)">
          <g className="about-planet-spin">
            <use href="#about-planet-cloud-tile" x="-320" />
            <use href="#about-planet-cloud-tile" />
          </g>
        </g>
      </g>
      <circle cx="300" cy="270" r="150" fill="url(#about-planet-shade)" />

      <g transform="translate(300 270) rotate(-24)">{rings("about-rings-front")}</g>

      <circle className="about-planet-sun" cx="470" cy="110" r="70" fill="url(#about-planet-sun)" />
    </svg>
  );
}


export default function AboutPage() {
  const t = useT();
  return (
    <section className="page-section about-page">
      <div className="about-hero">
        <div className="about-hero-text">
          <div className="eyebrow">
            <GraduationCap size={14} /> {t("about.eyebrow")}
          </div>
          <h1 {...html("about.title")} />
          <p className="about-lead">{t("about.lead")}</p>

          <div className="about-card">
            <p {...html("about.p1")} />
            <p {...html("about.p2")} />
          </div>
        </div>

        <div className="about-hero-art">
          <Planet label={t("about.planetAlt")} />
        </div>
      </div>

      <div className="about-team">
        <div className="about-team-text">
          <h2 {...html("about.teamTitle")} />
          <p>{t("about.teamText")}</p>
        </div>

        <ul className="about-team-list">
          {TEAM.map((name) => (
            <li key={name}>
              <Star size={15} fill="currentColor" aria-hidden="true" />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
