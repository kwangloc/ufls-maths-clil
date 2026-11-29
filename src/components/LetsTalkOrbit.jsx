import React, { useEffect, useRef, useState } from "react";
import talkMoves from "../data/talkMoves";
import { html, useT } from "../i18n";

// "Let's talk Math!" on the Teaching tips page: the five talk moves orbit
// slowly around a "Let's talk" sun along a dashed ellipse. Each move opens its
// sentence frames; the sun opens the first one (Read). Hovering or focusing
// the orbit pauses it; with reduced motion it stays still.

// Ellipse radii as a share of the orbit box (50 = touching the edge); a
// narrower, taller orbit on phones keeps the labels on screen.
const WIDE = { x: 38, y: 37 };
const NARROW = { x: 30, y: 40 };
const NARROW_QUERY = "(max-width: 760px)";

function currentRadius() {
  return window.matchMedia?.(NARROW_QUERY).matches ? NARROW : WIDE;
}
const SECONDS_PER_TURN = 60;
const START_ANGLE = -Math.PI / 2; // first item at the top

export default function LetsTalkOrbit({ onOpenMove }) {
  const t = useT();
  const itemRefs = useRef([]);
  const pausedRef = useRef(false);
  const [radius, setRadius] = useState(currentRadius);
  const radiusRef = useRef(radius);
  radiusRef.current = radius;

  useEffect(() => {
    const query = window.matchMedia?.(NARROW_QUERY);
    if (!query) return undefined;
    const update = () => setRadius(currentRadius());
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const items = itemRefs.current;
    const step = (2 * Math.PI) / talkMoves.length;
    let angle = START_ANGLE;
    let last = null;
    let frame = 0;

    function place() {
      items.forEach((item, index) => {
        if (!item) return;
        const a = angle + index * step;
        const { x, y } = radiusRef.current;
        item.style.left = `${50 + x * Math.cos(a)}%`;
        item.style.top = `${50 + y * Math.sin(a)}%`;
        // Items at the front (bottom) sit above the ring.
        item.style.zIndex = Math.sin(a) > 0 ? "3" : "1";
      });
    }

    place();
    window.addEventListener("resize", place);
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return () => window.removeEventListener("resize", place);

    function tick(time) {
      if (last !== null && !pausedRef.current) {
        angle += ((time - last) / 1000) * ((2 * Math.PI) / SECONDS_PER_TURN);
        place();
      }
      last = time;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", place);
    };
  }, [radius]);

  const pause = () => {
    pausedRef.current = true;
  };
  const resume = () => {
    pausedRef.current = false;
  };

  return (
    <section className="lets-talk" aria-labelledby="lets-talk-title">
      <h2 id="lets-talk-title" className="lets-talk-title" {...html("talk.title")} />
      <p className="lets-talk-subtitle">{t("talk.subtitle")}</p>

      <div
        className="lets-talk-orbit"
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocus={pause}
        onBlur={resume}
      >
        <svg
          className="lets-talk-path"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <ellipse
            cx="50"
            cy="50"
            rx={radius.x}
            ry={radius.y}
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="lets-talk-sun">
          <span className="lets-talk-glow" aria-hidden="true" />
          <span className="lets-talk-ring" aria-hidden="true" />
          <button
            type="button"
            className="lets-talk-core"
            onClick={() => onOpenMove(talkMoves[0].id)}
            aria-label={t("talk.coreLabel")}
          >
            <span {...html("talk.core")} />
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <ul className="lets-talk-moves" aria-label={t("talk.moves")}>
          {talkMoves.map((move, index) => (
            <li
              key={move.id}
              ref={(node) => {
                itemRefs.current[index] = node;
              }}
              className="lets-talk-item"
            >
              <button
                type="button"
                className="lets-talk-move"
                onClick={() => onOpenMove(move.id)}
              >
                <span
                  className="lets-talk-dot"
                  style={{ background: move.color }}
                  aria-hidden="true"
                />
                {move.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
