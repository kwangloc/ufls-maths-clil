import termImages from "./data/termImages.json";

// "Do not belong to" -> "do-not-belong-to"; "Element/member" -> "element-member".
// Must match the file names described in scripts/build-term-images.mjs.
export function termImageSlug(english) {
  return String(english ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// File name (without extension) for a term's picture in one lesson,
// e.g. "lesson-18-square". Some terms (Square, Rectangle, ...) appear in
// several lessons with different pictures, so the lesson number comes first.
export function termImageName(term) {
  const lesson = /^Lesson\s+(\d+)/.exec(term?.lesson ?? "")?.[1];
  const slug = termImageSlug(term?.english);
  return lesson ? `lesson-${lesson}-${slug}` : slug;
}

// URL of the term's illustration, or null when there is none yet. Terms of
// other grades carry their own `image` (scripts/import-grade-terms.mjs). For
// Grade 6 a picture named for the lesson wins; one named after the term alone
// is the fallback.
export function getTermImage(term) {
  if (!term) return null;
  if (term.grade && term.grade !== 6) return term.image ?? null;
  return (
    termImages[termImageName(term)] ??
    termImages[termImageSlug(term.english)] ??
    null
  );
}
