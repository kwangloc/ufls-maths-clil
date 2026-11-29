import React from "react";
import {
  Layers3,
  ArrowRight,
  NotebookPen,
  PencilRuler,
  Star,
  UsersRound,
} from "lucide-react";
import Starfield, { makeStars } from "../components/Starfield";

const HERO_STARS = makeStars(140);

const HERO_GLINTS = [
  { left: 78, top: 3, size: 26, delay: 0 },
  { left: 41, top: 72, size: 20, delay: -1.6 },
  { left: 92, top: 38, size: 16, delay: -3.1 },
  { left: 63, top: 18, size: 14, delay: -0.8 },
  { left: 55, top: 88, size: 12, delay: -2.4 },
  { left: 86, top: 70, size: 18, delay: -4.2 },
  { left: 30, top: 12, size: 12, delay: -2.9 },
];

// Shooting stars: position (%), tail length (px), seconds per cycle, start delay.
// Add a row to get another one; a smaller duration makes it appear more often.
const HERO_SHOOTING_STARS = [
  { left: 70, top: 10, width: 140, duration: 6, delay: 0.5 },
  { left: 95, top: 28, width: 100, duration: 7, delay: 2.5 },
  { left: 55, top: 4, width: 120, duration: 8, delay: 4.5 },
  { left: 88, top: 55, width: 90, duration: 6.5, delay: 3.5 },
  { left: 40, top: 20, width: 110, duration: 9, delay: 6 },
  { left: 100, top: 8, width: 160, duration: 7.5, delay: 1.5 },
];

export default function HomePage({ navigate }) {
  return (
    <section className="home-page hunt-homepage">
      <div className="hunt-hero">
        <Starfield
          stars={HERO_STARS}
          glints={HERO_GLINTS}
          shootingStars={HERO_SHOOTING_STARS}
        />
        <div className="hunt-copy">
          <h1>Welcome to The Hunt</h1>
          <p className="hunt-quote">"Hunt the terms, grasp Mathematics"</p>
          <p className="hunt-sub">
            — assisting you with Mathematics teaching materials.
          </p>
        </div>
      </div>

      <div className="section-heading">
        <h2>
          Where will we <em>start?</em>
        </h2>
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
          <strong>Maths terms</strong>
          <p>
            Discover key concepts in English, with examples and pronunciation.
          </p>
          <span className="feature-bottom">
            Explore glossary <ArrowRight size={15} />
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
          <strong>Flashcards</strong>
          <p>Flip each card, test your memory, and make new words stick.</p>
          <span className="feature-bottom">
            Start practising <ArrowRight size={15} />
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
          <strong>Worksheets</strong>
          <p>Find lesson materials and continue learning beyond the screen.</p>
          <span className="feature-bottom">
            Browse resources <ArrowRight size={15} />
          </span>
        </button>

        <button
          className="feature-card feature-card-simple"
          onClick={() => navigate("tips")}
        >
          <Star className="feature-card-icon" size={44} strokeWidth={1.3} />
          <strong>Teaching tips</strong>
          <p>Find practical ideas for engaging, language-rich maths lessons.</p>
          <span className="feature-bottom">
            Explore teaching tips <ArrowRight size={15} />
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
          <strong>About us</strong>
          <p>Get to know about us</p>
          <span className="feature-bottom">
            Learn about us <ArrowRight size={15} />
          </span>
        </button>
      </div>

    </section>
  );
}
