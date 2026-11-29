// Translate a selection on worksheet.html into Vietnamese.
//
// Select words in a question (or the worksheet heading) and a small
// "Dịch sang tiếng Việt" button appears next to the selection. Clicking it
// replaces the selected text with its Vietnamese translation, shown with a
// dotted underline; clicking the translated text switches it back to English.
//
// Maths terms are always translated as on the Maths terms page, also inside a
// longer passage (see src/termTranslate.js); they are shown in bold. The rest
// is sent to Google Translate (falling back to MyMemory), which needs network
// access. Only the selected worksheet text is sent.
import content from "./data/content.json";
import volume2Terms from "./data/volume2Terms.json";
import { buildGlossary, normalise, translateWithGlossary } from "./termTranslate";
import "./worksheet-translate.css";

const TRANSLATABLE = ".prompt, .heading";
const MAX_LENGTH = 1000;

// A word in two lessons (Square) takes the meaning from the nearest lesson.
const worksheetLesson =
  Number(/^lesson-(\d+)$/.exec(new URLSearchParams(window.location.search).get("lesson") ?? "")?.[1]) ||
  null;
// Phrases made of glossary words that must not be split up: "prime factors" is
// not "prime" + "Factor = Ước" (Lesson 8). Same wording as the glossary's
// "Prime factorization = Phân tích ra thừa số nguyên tố".
// The glossary lists "Belong to" / "Do not belong to"; worksheets also use the
// singular forms.
const EXTRA_PHRASES = [
  { english: "Prime factor", vietnamese: "Thừa số nguyên tố", lesson: "" },
  { english: "Belongs to", vietnamese: "Thuộc", lesson: "" },
  { english: "Does not belong to", vietnamese: "Không thuộc", lesson: "" },
];
const glossary = buildGlossary(
  [...content.terms, ...volume2Terms, ...EXTRA_PHRASES],
  worksheetLesson,
);

async function translateOnline(text) {
  try {
    const url =
      "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=" +
      encodeURIComponent(text);
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const result = (data?.[0] ?? []).map((part) => part?.[0] ?? "").join("");
    if (result.trim()) return result;
    throw new Error("empty result");
  } catch {
    const url =
      "https://api.mymemory.translated.net/get?langpair=en|vi&q=" +
      encodeURIComponent(text.slice(0, 500));
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const result = data?.responseData?.translatedText;
    if (!result || data.responseStatus !== 200) throw new Error("no translation");
    return result;
  }
}

const cache = new Map();
async function translate(text) {
  const key = normalise(text);
  if (!cache.has(key)) {
    const pending = translateWithGlossary(glossary, text, translateOnline);
    cache.set(key, pending);
    pending.catch(() => cache.delete(key));
  }
  return cache.get(key);
}

// The translation as text, with the glossary words in bold.
function renderTranslation(target, text, terms) {
  target.replaceChildren();
  const words = [
    ...new Set(
      terms.flatMap((term) =>
        [term.vietnamese, ...(term.forms ?? [])].map((word) => word.toLowerCase()),
      ),
    ),
  ]
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
  if (!words.length) {
    target.textContent = text;
    return;
  }
  const escaped = words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`(${escaped.join("|")})`, "gi");
  text.split(pattern).forEach((part, index) => {
    if (!part) return;
    if (index % 2) {
      const strong = document.createElement("strong");
      strong.className = "ws-term";
      strong.textContent = part;
      target.append(strong);
    } else {
      target.append(part);
    }
  });
}

// Keep the selection's leading/trailing spaces outside the translation.
function withSameSpacing(original, translated) {
  const lead = /^\s*/.exec(original)[0];
  const trail = /\s*$/.exec(original)[0];
  return lead + translated.trim() + trail;
}

const button = document.createElement("button");
button.type = "button";
button.className = "translate-pop";
button.hidden = true;
button.innerHTML =
  '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg><span>Dịch sang tiếng Việt</span>';
document.body.append(button);

let pendingRange = null;

function hideButton() {
  button.hidden = true;
  pendingRange = null;
}

function selectionInfo() {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || !selection.rangeCount) return null;
  const range = selection.getRangeAt(0);
  const text = range.toString();
  if (!text.trim() || text.length > MAX_LENGTH) return null;
  const startEl = range.startContainer.parentElement ?? range.startContainer;
  const endEl = range.endContainer.parentElement ?? range.endContainer;
  const block = startEl.closest?.(TRANSLATABLE);
  // Stay inside one question, and don't re-translate a translation.
  if (!block || !block.contains(endEl)) return null;
  if (startEl.closest(".ws-translated") || endEl.closest(".ws-translated")) return null;
  return { range, text };
}

function showButton() {
  const info = selectionInfo();
  if (!info) {
    hideButton();
    return;
  }
  pendingRange = info.range.cloneRange();
  const rects = info.range.getClientRects();
  const rect = rects[rects.length - 1] ?? info.range.getBoundingClientRect();
  button.hidden = false;
  button.disabled = false;
  button.classList.remove("is-loading", "is-error");
  button.querySelector("span").textContent = "Dịch sang tiếng Việt";
  const width = button.offsetWidth;
  const left = Math.min(
    Math.max(8, rect.right + window.scrollX - width / 2),
    window.scrollX + document.documentElement.clientWidth - width - 8,
  );
  button.style.left = `${left}px`;
  button.style.top = `${rect.bottom + window.scrollY + 8}px`;
}

// Wait for the selection to settle after mouse or touch.
let timer = 0;
function scheduleShow() {
  clearTimeout(timer);
  timer = setTimeout(showButton, 10);
}
document.addEventListener("mouseup", (event) => {
  if (!button.contains(event.target)) scheduleShow();
});
document.addEventListener("touchend", (event) => {
  if (!button.contains(event.target)) setTimeout(scheduleShow, 250);
});
document.addEventListener("keyup", (event) => {
  if (event.key === "Escape") hideButton();
  else if (event.shiftKey) scheduleShow();
});
document.addEventListener("selectionchange", () => {
  if (!button.hidden && window.getSelection()?.isCollapsed && !button.classList.contains("is-loading")) {
    hideButton();
  }
});
window.addEventListener("resize", hideButton);

// Keep the selection when the button is pressed.
button.addEventListener("mousedown", (event) => event.preventDefault());

button.addEventListener("click", async () => {
  const range = pendingRange;
  if (!range) return;
  const original = range.toString();
  button.disabled = true;
  button.classList.add("is-loading");
  button.querySelector("span").textContent = "Đang dịch…";
  try {
    const result = await translate(original);
    const translated = withSameSpacing(original, result.text);
    const span = document.createElement("span");
    span.className = "ws-translated";
    span.tabIndex = 0;
    span.setAttribute("role", "button");
    span.dataset.original = original;
    span.dataset.translated = translated;
    span.dataset.terms = JSON.stringify(result.terms);
    span.title = translationTitle(original, result.terms);
    renderTranslation(span, translated, result.terms);
    range.deleteContents();
    range.insertNode(span);
    window.getSelection()?.removeAllRanges();
    hideButton();
  } catch {
    button.disabled = false;
    button.classList.remove("is-loading");
    button.classList.add("is-error");
    button.querySelector("span").textContent = "Không dịch được, thử lại";
  }
});

// Click a translation to switch between Vietnamese and the original English.
function translationTitle(original, terms) {
  const glossaryLines = terms.map((term) => `${term.english} = ${term.vietnamese}`);
  return [
    `${original.trim()} (bấm để xem lại tiếng Anh)`,
    ...(glossaryLines.length ? ["", "Thuật ngữ theo Maths terms:", ...glossaryLines] : []),
  ].join("\n");
}

function toggleTranslation(span) {
  const showingOriginal = span.classList.toggle("is-original");
  const terms = JSON.parse(span.dataset.terms || "[]");
  if (showingOriginal) {
    span.textContent = span.dataset.original;
    span.title = `${span.dataset.translated.trim()} (bấm để xem tiếng Việt)`;
  } else {
    renderTranslation(span, span.dataset.translated, terms);
    span.title = translationTitle(span.dataset.original, terms);
  }
}
document.addEventListener("click", (event) => {
  const span = event.target.closest?.(".ws-translated");
  if (span && window.getSelection()?.isCollapsed) toggleTranslation(span);
});
document.addEventListener("keydown", (event) => {
  const span = event.target.closest?.(".ws-translated");
  if (span && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    toggleTranslation(span);
  }
});
