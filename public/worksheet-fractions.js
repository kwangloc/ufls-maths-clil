// Shows fractions written as "a/b" in worksheet text as a numerator over a denominator.
// Only simple operands are stacked: numbers (with decimals, thousands commas,
// superscripts, √ or π), single-letter variables and bracketed groups. Words and
// units such as km/h, kg/m³ or SAS/AAS stay as written, because a letter next to
// another letter never counts as an operand.
(function () {
  const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿˣʸ";
  const NUM = "\\d+(?:,\\d{3})*(?:\\.\\d+)?(?!\\d)";
  const GROUP = "\\((?:[^()]|\\([^()]*\\))*\\)";
  // A number may carry one variable or π (3x, 2π); a lone letter must not touch another
  // letter. Two capitals are a segment (AB/AC), never a word.
  const BASE = `(?:√?${NUM}(?:[a-zA-Zπ](?![a-zA-Z]))?|√?(?<![a-zA-Z])[a-zA-Zπ](?![a-zA-Z])|(?<![a-zA-Z])[A-Z]{2}(?![a-zA-Z])|√${GROUP}|${GROUP})`;
  const OPERAND = `${BASE}[${SUP}]*`;
  // A minus sign belongs to the fraction unless it is a subtraction (follows a value).
  const SIGN = `(?:(?<![\\w)\\]${SUP}])[−-])?`;
  // A ratio such as 60/25/15 is not a fraction.
  const FRACTION = new RegExp(
    `(?<!\\/\\d*)(${SIGN}${OPERAND})\\/([−-]?${OPERAND})(?![a-zA-Z\\d(√/])`,
    "g"
  );

  // Brackets around a whole operand only marked it as one unit: (−16)/(−40).
  function unwrap(operand) {
    if (!/^\(.*\)$/.test(operand)) return operand;
    let depth = 0;
    for (let i = 0; i < operand.length - 1; i += 1) {
      if (operand[i] === "(") depth += 1;
      else if (operand[i] === ")") depth -= 1;
      if (depth === 0) return operand;
    }
    return operand.slice(1, -1);
  }

  function splitFractions(text) {
    const parts = [];
    let last = 0;
    for (const match of String(text).matchAll(FRACTION)) {
      // A letter in front means a word such as "and/or" or a unit: leave it.
      if (/[a-zA-Z]$/.test(text.slice(0, match.index)) && !/^[−-]/.test(match[1])) continue;
      // −(2 · 5)/(5 · 7): the minus stays in front of the bar, the brackets go.
      const signed = /^([−-])(\(.*)$/.exec(match[1]);
      const before = text.slice(last, match.index) + (signed ? signed[1] : "");
      if (before) parts.push(before);
      parts.push({ num: unwrap(signed ? signed[2] : match[1]), den: unwrap(match[2]), source: signed ? match[0].slice(1) : match[0] });
      last = match.index + match[0].length;
    }
    if (last < text.length) parts.push(text.slice(last));
    return parts;
  }

  function fractionNode(part) {
    const frac = document.createElement("span");
    frac.className = "frac";
    frac.setAttribute("role", "math");
    frac.setAttribute("aria-label", part.source);
    const num = document.createElement("span");
    num.className = "frac-num";
    num.textContent = part.num;
    // Kept in the text so copying, selecting and translating still read "a/b".
    const slash = document.createElement("span");
    slash.className = "frac-slash";
    slash.textContent = "/";
    const den = document.createElement("span");
    den.className = "frac-den";
    den.textContent = part.den;
    frac.append(num, slash, den);
    return frac;
  }

  // "^?" is a missing exponent: the question mark is raised.
  function textNodes(text) {
    return text.split("^?").flatMap((piece, i) => {
      const node = document.createTextNode(piece);
      if (i === 0) return [node];
      const sup = document.createElement("sup");
      sup.textContent = "?";
      return [sup, node];
    });
  }

  // Replaces the element's content with the text, fractions stacked.
  function setMathText(element, text) {
    element.replaceChildren(
      ...splitFractions(text || "").flatMap((part) =>
        typeof part === "string" ? textNodes(part) : fractionNode(part)
      )
    );
  }

  const api = { splitFractions, setMathText };
  if (typeof window !== "undefined") window.WorksheetFractions = api;
  if (typeof module !== "undefined") module.exports = api;
})();
