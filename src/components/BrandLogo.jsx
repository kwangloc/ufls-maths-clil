import React from "react";

// The Hunt logo: the compass mark (public/the-hunt-mark.svg) with "THE HUNT"
// to its right. The words are live text in Orbitron (loaded from Google Fonts
// in styles.css and worksheet.html), because an <img> SVG cannot load fonts.
// public/the-hunt-logo.svg is the same logo as one file, for use elsewhere.
export default function BrandLogo({ className = "" }) {
  return (
    <span className={`brand-logo ${className}`.trim()}>
      <img className="brand-logo-mark" src="/the-hunt-mark.svg" alt="" />
      <span className="brand-logo-text">
        THE <span className="brand-logo-accent">HUNT</span>
      </span>
    </span>
  );
}
