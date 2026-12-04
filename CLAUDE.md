# Maths CLIL ("The Hunt")

Static site for teachers of Grade 6 Mathematics using CLIL (Content and Language
Integrated Learning), following the Vietnamese *Kết nối tri thức với cuộc sống*
curriculum, Volume 1. It offers an English/Vietnamese glossary, flashcards, and
links to worksheets and teaching tips.

React 18 + Vite 6, plain JSX and CSS. There is no backend, database, router
library, test suite or linter. All content is compiled in from one JSON file.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs to dist/
npm run preview
```

---

## Where things live

```
Materials for MathsCLILweb.xlsx   source of truth for all content
scripts/import_excel.py           workbook -> src/data/content.json
src/data/content.json             generated; imported directly by pages
src/constants/chapterMeta.js      volumes and chapters (hand-written, not from the workbook)
src/App.jsx                       page state, URL sync, breadcrumbs
src/routing.js                    page ids, menu items, buildUrl (no data imports)
src/worksheets.js                 every Grade 6 worksheet: id, chapter, lesson, title, href
src/gradeWorksheets.js            other grades' PDF worksheets, src/pages/worksheet/grade-<n>/Chapter_<roman>/
src/learningPath.js               learn -> practise -> apply steps and What's next
src/data/worksheetTitles.json     generated from public/worksheet-content*.js (Grade 7: worksheetTitlesGrade7.json)
src/pages/                        one file per page
src/components/                   SiteHeader, Breadcrumb, VolumeChapterPage, ...
src/styles.css                    app styling; imports header.css
src/header.css                    header styling, shared with the standalone pages
src/site-header.jsx               mounts SiteHeader on worksheet.html
worksheet.html                    standalone worksheet page (Vite input, see vite.config.js)
public/                           logos, worksheet scripts, referenced by absolute path
public/videos/user-guide.mp4      user guide video on Home (components/UserGuideVideo.jsx), above Questions & Feedback
public/term-images/               term pictures, lesson-<n>-<english slug>.png (npm run term-images)
grade 7/                          Grade 7 terms workbook and pictures (source for the importer)
scripts/import-grade-terms.mjs    grade N workbook -> src/data/gradeNTerms.json + public/term-images/grade-N/
src/termSets.js                   each grade's terms, lessons and chapters behind one shape
```

**Pages are React state in `App.jsx`, kept in step with the URL.** `readRoute`
turns `?page=...&chapter=...&lesson=lesson-18&tip=...&grade=7` into state on load
and on Back/Forward, and an effect writes the URL back with `buildUrl`: a new page
pushes a history entry, a filter change on the same page replaces it. Invalid
values fall back to the nearest valid page. Chapter, lesson, tip and grade all live
in `App`; `FlashcardsPage` gets its chapter as a prop and is keyed by it.

**A Maths terms chapter opens straight into its first lesson.** `LessonDetailPage`
shows three columns: the chapter's lessons, the lesson's terms, and the selected
term with its picture. `?page=terms-chapter` URLs redirect there in `readRoute`.
Pictures come from `src/data/termImages.json`, generated from `public/term-images/`
(file name = `termImageName(term)` in `src/termImages.js`, e.g.
`lesson-1-do-not-belong-to.png`).

**Maths terms and flashcards exist for Grades 6–9; worksheets for Grades 6, 7 and 8.**
`READY_GRADES` in `routing.js` says which grades each section has (the header's grade
menu shows "Coming soon" for the rest). Grade 7 comes from `grade 7/Maths terms grade
7.xlsx` via `npm run grade-terms -- 7`, which writes `src/data/grade7Terms.json` (volumes,
chapters, lessons and terms, each term with its picture) and copies the pictures to
`public/term-images/grade-7/`, matched by position (`g7-ch<chapter>-<nn>-...`). Lesson
names repeat between grades, so pages look lessons up in `getTermSet(grade)`
(`src/termSets.js`), and the grade travels in the URL
(`?page=terms-lesson&lesson=lesson-3&grade=7`, `?page=flashcards-chapter&chapter=chapter-2&grade=7`).
Grade 7 has no real-life section. Its learning path comes from `getGradePathSteps` and
`getGradeNextSteps*` in `learningPath.js` (the term set is passed in, so worksheet.html does
not load term data). Both term searches (the pill on the
chapters page and the box on a lesson page) search every grade (`ALL_TERMS`), list the
page's own grade first and label other grades' results; opening one switches grade.

Grade 7 flashcards are its Maths terms, chapter by chapter (`FlashcardsPage` with
`grade`); Grade 6 keeps its own `flashcard` sheet. **Fill-the-gap** shows on the flashcards page for Grades 6–9
(`FILL_THE_GAP_GRADES` in `FlashcardsPage.jsx`). Each grade's workbook is in
`fill in the gaps 6-7-8-9/` (`final_G6_fill_the_gap.xlsx`, `final_7_gop_T1_T2.xlsx`,
`final_G8_...`, `final_G9_...`; sheet `Question_Database`, columns read by header name) and is
imported with `npm run fill-the-gap -- "fill in the gaps 6-7-8-9/<file>.xlsx"`, which writes
`src/data/fillTheGapGrade<n>Volume1.json` and `...Volume2.json`; the grade and volume come from
the IDs (`G7V2_...`), chapters from the Roman numeral (Grade 6: `chapter-<n>`; others: that
grade's terms JSON). `FillTheGap.jsx` loads every `fillTheGapGrade*Volume*.json` by itself.
The importer warns when an answer is not in the word bank or blanks and answers differ in number.
A word may fill as many gaps as the answers use it. Both importers share `scripts/lib/xlsx.mjs`.

Grade 7 worksheets are the PDFs from `worksheet grade 7/`, copied to
`src/pages/worksheet/grade-7/Chapter_<roman>/` (`Lesson_NN_...pdf`, `Mixed_Practice_N.pdf`,
`Chapter_<roman>_Review.pdf`; `gradeWorksheets.js` reads the place from the file name).
Their interactive versions are `window.WORKSHEET_SETS_GRADE_7` in
`public/worksheet-content-grade-7*.js`, opened as `worksheet.html?lesson=...&grade=7`.
Their questions are word for word from the PDFs, so change both together.
Grade 8 works the same way (`worksheet grade 8/`, `WORKSHEET_SETS_GRADE_8`,
`public/worksheet-content-grade-8*.js`): all 49 PDFs have a word-for-word interactive version.
The PDFs have no answers, so the suggested answers were worked out for the site. Tables are
pictures cropped from the PDFs. Pictures go in `public/worksheet-figures/grade-<n>-<worksheet id>/`.
Their titles are the headings printed on the PDFs ("LESSON 13. TWO EQUAL TRIANGLES..." ->
"Lesson 13: Two Equal Triangles. ..."); keep them in step with the PDFs, not with the
Maths terms lesson names, which differ. `npm run worksheet-titles` copies them to
`src/data/worksheetTitlesGrade7.json` (and `...Grade8.json`) for the cards, breadcrumbs and learning path
(`gradeWorksheetTitle`). Other grades' PDFs show on `?page=worksheet-view`
(`WorksheetViewPage`).

Grades 8 and 9 have Maths terms and flashcards made from them (`npm run grade-terms -- 8` /
`-- 9`, from `grade 8/` and `grade 9/`, whose chapter rows put the English title on a second
line instead of in brackets; the importer reads both). Grade 9 has no
worksheets yet, so its learning path shows step 3 as "Coming soon". To add another grade: run the
importer, add the JSON to `IMPORTED` in `termSets.js` and the grade to `READY_GRADES`.

**Lessons follow a learning path: 1 learn the terms -> 2 practise flashcards -> 3
practice with worksheet.** `learningPath.js` decides where each step and "What's next"
link goes; `components/LearningPath.jsx` draws them. They appear on a lesson's
terms page, a chapter's flashcards page (App) and on worksheet.html (via
`src/worksheet-path.jsx`). Flashcards are per chapter, so step 2 is always the
whole chapter. A lesson without a worksheet PDF shows step 3 as "Coming soon".
A worksheet leads on to the next lesson's terms, or to the chapter review after a
chapter's last lesson.

**Worksheet cards and links come from `src/worksheets.js`,** which lists the PDFs
in `src/pages/worksheet/` and takes titles from `worksheetTitles.json`. That file
is regenerated by `npm run worksheet-titles` (also before dev and build) from the
titles in `public/worksheet-content*.js`, so edit titles there. The `worksheet`
sheet's Google Drive links in `content.json` are no longer shown anywhere.

**Teaching tips opens with "Let's talk Math!"** (`components/LetsTalkOrbit.jsx`): five talk
moves orbit a "Let's talk" button. Each opens `?page=talk-moves&move=<id>`
(`pages/TalkMovesPage.jsx`); the centre button opens Read. The 25 sentence frames are in
`src/data/talkMoves.js`, taken from the teachers' document "25 khung câu chung": teacher
question, Vietnamese and the teacher's line of the first (Chapter I) example only. The
English frame titles ("Read symbols") were written for the site; the document names
them in Vietnamese.

**There are no "Back" buttons; breadcrumbs replace them.** `getBreadcrumbRoutes`
in `App.jsx` builds the trail. `worksheet.html` has its own static breadcrumb
markup. The header is the same `SiteHeader` component everywhere:
inside the app it switches pages in place, on the standalone page its items are
ordinary links.

**There is no way to submit work to a teacher.** Worksheet answers stay in the
pupil's browser (`localStorage`). A file-based submit and a `/grade.html` marking
page were removed until there is a backend; they are in the git history (commit
`498cf1e` and earlier).

---

## Changing content

Edit the workbook, then regenerate. Never hand-edit `content.json`, because the
next import overwrites it.

```bash
python -m pip install openpyxl
python scripts/import_excel.py                     # or pass a workbook path
```

Superscript and subscript runs in a cell become Unicode characters (`2³`), so powers
keep their format. The importer reads columns by position, so reordering columns silently puts data
in the wrong fields:

| Sheet | Rows read | Columns |
|---|---|---|
| `Maths term` | from row 3 | number, lesson, Vietnamese, English, example, IPA |
| `flashcard` | from row 3 | id, chapter code, Vietnamese, English, example |
| `worksheet` | all rows | chapter, lesson, URL |
| `teaching tips` | all rows | first cell starting with `http` |

- A blank lesson or chapter cell inherits the value above it, which handles merged cells.
- `worksheet` has no header skip, so a header row would be imported as a resource.
- Lesson names are grouped by exact string and shown as written, so `LESSON 1: SET`
  really is capitalised differently from `Lesson 2: ...`.

Current data: 53 terms across 7 lessons, 53 flashcards, 8 worksheet links (lessons
1-7 plus a revision sheet). Everything belongs to Chapter I.

---

## Things that will bite

**Only Chapter I has content, and that is hardcoded in three places.** Terms,
Flashcards and Worksheets each check `chapterId === "chapter-1"` and show an empty
state otherwise. Nothing filters on `chapterCode` or the worksheet `chapter` field,
and terms have no chapter field at all. Adding Chapter II to the workbook will not
make it appear, and if imported as-is its data would show up under Chapter I. Volume
2 exists in `chapterMeta.js` but every page passes `volumeId="volume-1"`.

**The feedback form discards what people type.** `FeedbackForm` calls an optional
`onSubmit`, and no caller passes one. Pressing "Comment" does nothing: nothing is
sent or stored, and the fields do not clear. Do not describe this as a working
feature.

**`vite.config.js` only lists the three HTML entry points.** `@vitejs/plugin-react`
is installed but not loaded, and `typescript` is installed but unused. JSX is
compiled by Vite's built-in esbuild step, so every JSX file needs
`import React from "react"`. Keep that import until the config adds the plugin. With
no `base` set and logos at `/Main-logo.svg`, deploying under a subpath such as
GitHub Pages also needs `base` configured and those paths changed. A new standalone
HTML page must be added to `build.rollupOptions.input`, or it is left out of `dist/`.

**`VolumeChapterPage` renders `title` with `dangerouslySetInnerHTML`** so headings
can contain `<em>`. Only pass hardcoded strings, never workbook or user data.

**The page needs network access for some features.** Fonts load from Google Fonts
via `@import` in `styles.css`, worksheets open from Google Drive, and teaching tips
from Google Docs. Those Drive and Docs links only work for visitors if their sharing
settings allow it.

**Worksheet text shows fractions stacked.** `public/worksheet-fractions.js` turns `a/b` in
prompts, `promptAfter` and answers into numerator-over-denominator markup (units such as
km/h and word pairs such as SAS/AAS are left alone); a hidden "/" keeps selected text as `a/b`.
A question's picture is `worksheet-figures/<set>/<number>.png`; a second one is
`<number>-2.png`, shown after it. Text below the pictures goes in `promptAfter` (in the
row-style files, give the prompt as `[before, after]`).

**Parts of a question show on separate lines.** `public/worksheet-parts.js` starts a new line
before each (a), (b), a), (A), (1)... when a worksheet loads, so prompts and answers may keep
them on one line in the data.

**Worksheet translation sends text to Google.** `src/worksheet-translate.js` shows a
"Dịch sang tiếng Việt" button when a pupil selects text in a question or the heading.
Maths terms in the selection are always given their glossary Vietnamese
(`src/termTranslate.js`: a word in two lessons, such as Square, takes the nearest
lesson's meaning); if the machine translation does not already use that wording, each
term is sent as a placeholder such as `[1]` and put back afterwards. The rest goes to the
unofficial `translate.googleapis.com` endpoint (MyMemory as fallback). Neither is a
supported API and either may rate-limit or stop working. Translations are not saved.

**Text-to-speech depends on the browser.** It uses `speechSynthesis` with `en-US`
and always speaks the English term, even from a card's Vietnamese side.

---

## Known bugs (found by reading the code, not yet fixed)

All in `FlashcardsPage.jsx` unless noted:

- **Review list can open the wrong card.** The handler stores an index into
  `content.flashcards`, but `cardIndex` indexes `filteredCards`. They differ while a
  search is active.
- **A search stays active with no way to see it.** Multiple-choice mode hides the
  search box but still uses `filteredCards`, so switching modes after searching
  quietly limits the deck.
- **Active recall accepts only the whole string.** The check is an exact match after
  lowercasing and collapsing spaces. `FC_02` (`Element/member`) and `FC_51`
  (`Brackets / parentheses`) reject "element" and "brackets".
- **Auto-advance timers are never cancelled.** After a correct answer, the 450 ms
  (active recall) or 550 ms (multiple choice) timer still fires, so clicking Next within
  that window skips an extra card. (Active recall now ignores Check, Skip and Enter
  while a correct answer is waiting; in active recall the first Skip shows the
  answer and a second Skip or Enter moves on.)

---

## Conventions

**Style with the tokens on `:root` in `styles.css`** (`--ink`, `--green`, `--paper`,
and so on) instead of new literal colours. Breakpoints are 1100px and 760px. Icons
come from `lucide-react`.

**The interface is English or Vietnamese; content is never translated.** The flag
menu in `SiteHeader` (`components/LanguageSwitcher.jsx`) sets the language, kept in
`localStorage` under `maths-clil-language`. App text goes through `t()` / `useT()`
from `src/i18n.js` (keyed messages, both languages side by side); new UI text must
be added there in both languages, never as a literal. `html(key)` renders a message
containing `<em>`/`<strong>`: pass only numbers as its vars. worksheet.html,
`drawing-pad.js` and `drawing-check.js` use `T()` from `public/worksheet-i18n.js`,
keyed by the English text; that page reloads itself when the language changes.
Terms, lesson and chapter titles, worksheet questions and answers, and teaching
tips stay as written in the data files.

**The name is not settled in the code.** Home and the logo (`components/BrandLogo.jsx`:
`public/the-hunt-mark.svg` plus "THE HUNT" as Orbitron text) and the About page say "The Hunt"; the
page title says "Maths CLIL". `public/Main-logo.svg` is the old logo, no longer used. `siteName`, `tagline` and `sourceWorkbook`
in `content.json` are generated but not read by any page, so changing them has no
effect on the site.

**The README is partly out of date.** Its project structure predates `pages/` and
`components/`, and it mentions unzipping the project. Trust this file and the code.
