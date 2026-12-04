// Puts each part of a question ((a) ... (b) ..., a) ... b) ..., (A) ... (B) ...) on its own line.
// Only markers in order from the first one (a, b, c...) count, and only after punctuation
// or at the start of a line, so "part (a)", GCD(a, b) and (x + 1) stay as written.
(function () {
  const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii"];
  const LETTERS = [..."abcdefghijkl"];
  const NUMBERS = LETTERS.map((_, index) => String(index + 1));
  const STYLES = [
    ["(", LETTERS],
    ["", LETTERS],
    ["(", LETTERS.map((letter) => letter.toUpperCase())],
    ["(", NUMBERS],
    ["", NUMBERS],
    ["(", ROMAN],
  ];
  const BEFORE = /(?:^|\n|[.;:,?!)”"'…]\s+(?:and\s+|or\s+)?)$/;

  // Where `marker` starts a part at or after `from`, or -1.
  function findMarker(text, marker, from, before) {
    // "(A)0" without a space is a part too; "(A), (B)" and "(a)²" are not.
    const after = marker[0] === "(" ? /[\s\p{L}\d(√∠△Δ'"“−-]/u : /\s/;
    for (let at = text.indexOf(marker, from); at >= 0; at = text.indexOf(marker, at + 1)) {
      if (after.test(text[at + marker.length] || "") && before.test(text.slice(0, at))) return at;
    }
    return -1;
  }

  // In a prompt the first part may follow a word: "Explain why (a) ...; (b) ...".
  function splitParts(text, isPrompt = false) {
    let result = text;
    for (const [open, names] of STYLES) {
      const firstBefore = isPrompt && open && names !== NUMBERS ? /(?:^|\s)$/ : BEFORE;
      const starts = [];
      // A question can have several lists: options (A)-(D) under a) and again under b).
      for (let from = 0; ; ) {
        const list = [];
        for (const name of names) {
          const marker = `${open}${name})`;
          const start = findMarker(result, marker, from, list.length ? BEFORE : firstBefore);
          if (start < 0) break;
          list.push(start);
          from = start + marker.length;
        }
        if (!list.length) break;
        if (list.length > 1) starts.push(...list);
      }
      for (const start of starts.reverse()) {
        if (start > 0) result = `${result.slice(0, start).trimEnd()}\n${result.slice(start)}`;
      }
    }
    return result;
  }

  window.WorksheetParts = { splitParts };
})();
