// English -> Vietnamese translation that keeps the site's Maths terms.
//
// Every Maths term in a passage is translated exactly as on the Maths terms
// page. The passage is first translated as it is; if that translation already
// uses the glossary wording for every term it is kept (it reads most
// naturally). Otherwise each term is swapped for a placeholder ("[1]") before
// translating, and the glossary Vietnamese is put back in its place.
//
// Pure functions with no data imports, so they can be tried in Node:
// worksheet-translate.js passes the terms and the online translator in.

const LETTER = "A-Za-zÀ-ÿ";

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function normalise(text) {
  return String(text ?? "")
    .toLowerCase()
    .replace(/[\s ]+/g, " ")
    .replace(/^[\s"'“”‘’.,:;!?()[\]-]+|[\s"'“”‘’.,:;!?()[\]-]+$/g, "");
}

function lessonNumberOf(lesson) {
  return Number(/^Lesson\s+(\d+)/i.exec(lesson ?? "")?.[1]) || null;
}

// "Greatest Common Divisor (GCD)" -> ["greatest common divisor", "gcd"];
// "Non-symmetric(al)" -> ["non-symmetric", "non-symmetrical"];
// "Factor / Divisor (of an integer)" -> ["factor", "divisor"].
function englishVariants(english) {
  const variants = new Set();
  for (const part of String(english).split("/")) {
    const optional = /^(.*\w)\((\w+)\)$/.exec(part.trim());
    if (optional) {
      variants.add(optional[1]);
      variants.add(optional[1] + optional[2]);
      continue;
    }
    for (const abbreviation of part.matchAll(/\(([A-Z]{2,})\)/g)) {
      variants.add(abbreviation[1]);
    }
    variants.add(part.replace(/\([^)]*\)/g, ""));
  }
  return [...variants]
    .map((variant) => variant.replace(/\s+/g, " ").trim())
    .filter((variant) => variant.replace(/[^A-Za-z]/g, "").length >= 2);
}

// "Tia (Nửa đường thẳng)" -> "Tia"; "Biểu tượng / Bảng giải thích" -> "Biểu tượng".
function mainVietnamese(vietnamese) {
  return String(vietnamese)
    .replace(/\([^)]*\)/g, "")
    .split(/[/,]/)[0]
    .replace(/\s+/g, " ")
    .trim();
}

// Every wording counted as "already uses the glossary term".
function acceptedVietnamese(vietnamese) {
  return [
    ...new Set(
      String(vietnamese)
        .split(/[/,()]/)
        .map((part) => part.replace(/\s+/g, " ").trim().toLowerCase().normalize("NFC"))
        .filter((part) => part.length >= 2),
    ),
  ];
}

/**
 * Builds the glossary from the Maths terms. A word listed in more than one
 * lesson (Square: "Lũy thừa bậc hai" in Lesson 6, "Hình vuông" in Lesson 18)
 * uses the lesson nearest to `lessonNumber`.
 */
export function buildGlossary(terms, lessonNumber = null) {
  const byVariant = new Map();
  for (const term of terms) {
    if (!term?.english || !term?.vietnamese) continue;
    const termLesson = lessonNumberOf(term.lesson);
    const distance =
      lessonNumber && termLesson ? Math.abs(termLesson - lessonNumber) : Infinity;
    for (const variant of englishVariants(term.english)) {
      const key = normalise(variant);
      const existing = byVariant.get(key);
      if (existing && existing.distance <= distance) continue;
      byVariant.set(key, {
        key,
        variant,
        distance,
        vietnamese: term.vietnamese,
        main: mainVietnamese(term.vietnamese) || term.vietnamese,
        accepted: acceptedVietnamese(term.vietnamese),
      });
    }
  }

  const entries = [...byVariant.values()];
  // Longest first, so "common factor" wins over "factor".
  const alternatives = entries
    .map((entry) => entry.key)
    .sort((a, b) => b.length - a.length)
    .map((key) => {
      let pattern = escapeRegex(key).replace(/(?:\\-| )+/g, "[\\s-]+");
      // Plurals: sets, boxes, boundaries.
      if (/y$/.test(key)) pattern = `${pattern.slice(0, -1)}(?:y|ies)`;
      else pattern += "(?:s|es)?";
      return pattern;
    });
  const matcher = alternatives.length
    ? new RegExp(`(?<![${LETTER}])(?:${alternatives.join("|")})(?![${LETTER}])`, "gi")
    : null;

  function lookup(found) {
    const key = normalise(found).replace(/[\s-]+/g, " ");
    const exact = byVariant.get(key) ?? byVariant.get(key.replace(/-/g, " "));
    if (exact) return exact;
    for (const singular of [key.replace(/ies$/, "y"), key.replace(/es$/, ""), key.replace(/s$/, "")]) {
      if (byVariant.has(singular)) return byVariant.get(singular);
    }
    return null;
  }

  return { byVariant, matcher, lookup };
}

/** The Maths terms in `text`, in order, with their positions. */
export function findTerms(glossary, text) {
  if (!glossary.matcher) return [];
  const found = [];
  for (const match of text.matchAll(glossary.matcher)) {
    const entry = glossary.lookup(match[0]);
    if (entry) found.push({ entry, index: match.index, text: match[0] });
  }
  return found;
}

// Does `translation` use a glossary wording for each occurrence of each term?
// Longer wordings are matched first and used up, so "ước" is not found inside
// "ước chung lớn nhất".
function usesGlossary(translation, groups) {
  let rest = translation.toLowerCase().normalize("NFC");
  const wanted = groups.flatMap((group) => [...group.forms].map((form) => ({ group, form })));
  wanted.sort((a, b) => b.form.length - a.form.length);
  const seen = new Map();
  for (const { group, form } of wanted) {
    const pattern = new RegExp(`(?<![\\p{L}\\p{M}])${escapeRegex(form)}(?![\\p{L}\\p{M}])`, "gu");
    rest = rest.replace(pattern, (match) => {
      if ((seen.get(group) ?? 0) >= group.count) return match;
      seen.set(group, (seen.get(group) ?? 0) + 1);
      return "#".repeat(match.length);
    });
  }
  return groups.every((group) => (seen.get(group) ?? 0) >= group.count);
}

function startsSentence(before) {
  return before.trim() === "" || /[.!?:]\s*$|\n\s*$/.test(before);
}

// Glossary words start with a capital ("Tập hợp"); mid-sentence they shouldn't.
function fitCase(word, before) {
  const first = word.charAt(0);
  return (startsSentence(before) ? first.toUpperCase() : first.toLowerCase()) + word.slice(1);
}

/**
 * Translates `text` into Vietnamese. `translateOnline(text)` returns a promise
 * of the machine translation. Resolves to
 * { text, terms: [{ english, vietnamese }], source: "glossary" | "online" | "online+glossary" }.
 */
export async function translateWithGlossary(glossary, text, translateOnline) {
  const exact = glossary.byVariant.get(normalise(text));
  if (exact) {
    return {
      text: exact.vietnamese,
      terms: [{ english: text.trim(), vietnamese: exact.vietnamese }],
      source: "glossary",
    };
  }

  const found = findTerms(glossary, text);
  if (!found.length) {
    return { text: await translateOnline(text), terms: [], source: "online" };
  }

  // One group per glossary meaning ("GCD" and "greatest common divisor" are
  // the same term), numbered in order of appearance, with how often it occurs.
  const groups = [];
  const groupOf = new Map();
  const keyOf = (entry) => entry.main.toLowerCase();
  for (const item of found) {
    let group = groupOf.get(keyOf(item.entry));
    if (!group) {
      group = { entry: item.entry, number: groups.length + 1, count: 0, forms: new Set() };
      groups.push(group);
      groupOf.set(keyOf(item.entry), group);
    }
    group.count += 1;
    group.forms.add(item.entry.main.toLowerCase().normalize("NFC"));
    for (const form of item.entry.accepted) group.forms.add(form);
  }
  let masked = "";
  let last = 0;
  for (const item of found) {
    masked += text.slice(last, item.index) + `[${groupOf.get(keyOf(item.entry)).number}]`;
    last = item.index + item.text.length;
  }
  masked += text.slice(last);

  const [plain, placeholder] = await Promise.allSettled([
    translateOnline(text),
    translateOnline(masked),
  ]);
  const terms = groups.map((group) => ({
    english: group.entry.variant,
    vietnamese: group.entry.main,
    forms: [...group.forms],
  }));

  // 1. The plain translation, when it already uses the glossary wording for
  //    every occurrence of every term.
  if (plain.status === "fulfilled" && usesGlossary(plain.value, groups)) {
    return { text: plain.value, terms, source: "online" };
  }

  // 2. The placeholder translation, with the glossary words put back.
  if (placeholder.status === "fulfilled") {
    const translated = placeholder.value;
    const allKept = groups.every((group) => translated.includes(`[${group.number}]`));
    if (allKept) {
      const result = translated.replace(/\[(\d+)\]/g, (whole, n, offset, all) => {
        const group = groups[Number(n) - 1];
        return group ? fitCase(group.entry.main, all.slice(0, offset)) : whole;
      });
      return { text: result, terms, source: "online+glossary" };
    }
  }

  // 3. Nothing better: the plain translation (or the error).
  if (plain.status === "fulfilled") return { text: plain.value, terms, source: "online" };
  throw plain.reason;
}
