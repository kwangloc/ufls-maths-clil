import React from "react";
import { GraduationCap, Star } from "lucide-react";

const TEAM = [
  "Tran Thi Huy Tram",
  "Tran Thi Hoang Ha",
  "Nguyen Thi Thuy Tram",
  "Ho Thi Phuong Uyen",
  "Nguyen Hoang Nhu",
];

const RINGS = [
  { rx: 250, ry: 62, opacity: 0.5 },
  { rx: 232, ry: 56, opacity: 0.35 },
  { rx: 214, ry: 50, opacity: 0.45 },
  { rx: 196, ry: 45, opacity: 0.3 },
];

// A ringed planet drawn in SVG. The rings are drawn twice: the back half
// before the planet and the front half after it, so they wrap around it.
function Planet() {
  const rings = (clip) => (
    <g clipPath={`url(#${clip})`}>
      {RINGS.map((ring) => (
        <ellipse
          key={ring.rx}
          cx="0"
          cy="0"
          rx={ring.rx}
          ry={ring.ry}
          fill="none"
          stroke="#c9cbe6"
          strokeOpacity={ring.opacity}
          strokeWidth="1.6"
        />
      ))}
    </g>
  );

  return (
    <svg
      className="about-planet"
      viewBox="0 0 600 520"
      role="img"
      aria-label="A ringed purple planet"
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
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="4" seed="7" />
          <feColorMatrix
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.9 -0.35"
          />
        </filter>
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
      <rect
        x="150"
        y="120"
        width="300"
        height="300"
        filter="url(#about-planet-clouds)"
        clipPath="url(#about-planet-disc)"
        opacity="0.22"
      />
      <circle cx="300" cy="270" r="150" fill="url(#about-planet-shade)" />

      <g transform="translate(300 270) rotate(-24)">{rings("about-rings-front")}</g>

      <circle className="about-planet-sun" cx="470" cy="110" r="70" fill="url(#about-planet-sun)" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <section className="page-section about-page">
      <div className="about-hero">
        <div className="about-hero-text">
          <div className="eyebrow">
            <GraduationCap size={14} /> ABOUT US
          </div>
          <h1>
            Learning maths <em>with language.</em>
          </h1>
          <p className="about-lead">
            Our goal is to help teachers and learners build confidence through
            CLIL-based maths vocabulary.
          </p>

          <div className="about-card">
            <p>
              <strong>The Hunt</strong> is a dedicated digital hub designed
              specifically for educators teaching Secondary school Mathematics
              in English.
            </p>
            <p>
              Based on the <strong>Kết nối tri thức với cuộc sống</strong>{" "}
              curriculum, our platform provides you with practical,
              ready-to-use resources to make your bilingual lessons engaging
              and effective.
            </p>
          </div>
        </div>

        <div className="about-hero-art">
          <Planet />
        </div>
      </div>

      <div className="about-team">
        <div className="about-team-text">
          <h2>
            The Hunt <em>team</em>
          </h2>
          <p>
            We are a group of English education students from the University
            of Foreign Language Studies – University of Da Nang.
          </p>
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
