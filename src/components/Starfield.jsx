import React from "react";

// Twinkling stars, four-point glints and optional shooting stars.
// Used for the home hero and, with fewer stars, as the site background.
// Styles live in styles.css (.starfield, .hero-star, .hero-glint, ...).

// Small deterministic PRNG so the star layout is the same on every render.
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const STAR_COLORS = ["#ffffff", "#ffffff", "#fff4dc", "#dfe6ff", "#f3e0c2"];

export function makeStars(count, seed = 42) {
  const rand = seededRandom(seed);
  return Array.from({ length: count }, () => {
    const size = rand() < 0.85 ? 1 + rand() * 1.4 : 2.4 + rand() * 1.6;
    return {
      left: rand() * 100,
      top: rand() * 100,
      size,
      color: STAR_COLORS[Math.floor(rand() * STAR_COLORS.length)],
      duration: 2 + rand() * 4,
      delay: -rand() * 6,
      min: 0.15 + rand() * 0.35,
    };
  });
}

export default function Starfield({
  stars = [],
  glints = [],
  shootingStars = [],
  className = "",
}) {
  return (
    <div className={`starfield ${className}`.trim()} aria-hidden="true">
      {stars.map((star, i) => (
        <span
          key={i}
          className="hero-star"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            background: star.color,
            boxShadow: star.size > 2.2 ? `0 0 ${star.size * 3}px ${star.color}` : "none",
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
            "--star-min": star.min,
          }}
        />
      ))}
      {glints.map((glint, i) => (
        <span
          key={`g${i}`}
          className="hero-glint"
          style={{
            left: `${glint.left}%`,
            top: `${glint.top}%`,
            width: `${glint.size}px`,
            height: `${glint.size}px`,
            animationDelay: `${glint.delay}s`,
          }}
        />
      ))}
      {shootingStars.map((s, i) => (
        <span
          key={`s${i}`}
          className="hero-shooting-star"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.width}px`,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
