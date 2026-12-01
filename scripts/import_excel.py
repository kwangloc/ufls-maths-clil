import json
import re
import sys
from pathlib import Path
from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "Materials for MathsCLILweb.xlsx"
if not SOURCE.is_absolute():
    SOURCE = (Path.cwd() / SOURCE).resolve()

# rich_text keeps formatting runs, so a superscript "3" in "23" can become "2³".
wb = load_workbook(SOURCE, data_only=True, rich_text=True)

SUPERSCRIPT = str.maketrans("0123456789+-=()n", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿ")
SUBSCRIPT = str.maketrans("0123456789+-=()", "₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎")


def text(value):
    """A cell's text, with superscript/subscript runs as Unicode characters."""
    if value is None:
        return ""
    if hasattr(value, "__iter__") and not isinstance(value, str):  # CellRichText
        parts = []
        for block in value:
            if isinstance(block, str):
                parts.append(block)
                continue
            align = getattr(block.font, "vertAlign", None)
            if align == "superscript":
                parts.append(block.text.translate(SUPERSCRIPT))
            elif align == "subscript":
                parts.append(block.text.translate(SUBSCRIPT))
            else:
                parts.append(block.text)
        return "".join(parts).strip()
    return str(value).strip()


terms = []
current_lesson = "General"
for row in wb["Maths term"].iter_rows(min_row=3, values_only=True):
    row = list(row) + [None] * 6
    number, lesson, vi, en, example, ipa = row[:6]
    if lesson and str(lesson).strip():
        current_lesson = re.sub(r"\s+", " ", str(lesson)).strip()
    if vi is None and en is None:
        continue
    terms.append({
        "id": str(number if number is not None else len(terms) + 1),
        "lesson": current_lesson,
        "vietnamese": text(vi),
        "english": text(en),
        "example": text(example),
        "ipa": text(ipa)
    })

flashcards = []
for row in wb["flashcard"].iter_rows(min_row=3, values_only=True):
    row = list(row) + [None] * 5
    card_id, chapter_code, vietnamese, english, example = row[:5]
    if not any(v is not None for v in [card_id, chapter_code, vietnamese, english, example]):
        continue
    flashcards.append({
        "id": str(card_id).strip() if card_id is not None else f"FC_{len(flashcards)+1:02d}",
        "chapterCode": text(chapter_code),
        "vietnamese": text(vietnamese),
        "english": text(english),
        "example": text(example)
    })

worksheets = []
current_chapter = "Resources"
for row in wb["worksheet"].iter_rows(values_only=True):
    row = list(row) + [None] * 3
    chapter, lesson, url = row[:3]
    if chapter is not None and str(chapter).strip():
        current_chapter = str(chapter).strip()
    if lesson or url:
        worksheets.append({
            "chapter": current_chapter,
            "lesson": str(lesson).strip() if lesson is not None else "Resource",
            "url": text(url)
        })

tips_url = ""
for row in wb["teaching tips"].iter_rows(values_only=True):
    for cell in row:
        if cell and str(cell).strip().startswith("http"):
            tips_url = str(cell).strip()
            break
    if tips_url:
        break

data = {
    "siteName": "Maths CLIL",
    "tagline": "Understand the maths concept",
    "terms": terms,
    "flashcards": flashcards,
    "worksheets": worksheets,
    "teachingTipsUrl": tips_url,
    "sourceWorkbook": SOURCE.name
}
target = ROOT / "src" / "data" / "content.json"
target.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Updated {target}")
print(f"Imported {len(terms)} terms, {len(flashcards)} flashcards, {len(worksheets)} worksheet/resource links.")
