// Minimal .xlsx reader for the import scripts, with no dependencies: an .xlsx
// file is a zip of XML parts. Reads cell values only (no formulas or styles).
//
//   readSheet("file.xlsx")                     first sheet
//   readSheet("file.xlsx", "Question_Database") sheet by name
//
// returns rows as arrays of trimmed strings, indexed by column (A = 0).
import fs from "node:fs";
import zlib from "node:zlib";

function readZip(file) {
  const buffer = fs.readFileSync(file);
  let end = buffer.length - 22;
  while (end >= 0 && buffer.readUInt32LE(end) !== 0x06054b50) end -= 1;
  if (end < 0) throw new Error(`${file} is not a zip file`);
  const count = buffer.readUInt16LE(end + 10);
  let offset = buffer.readUInt32LE(end + 16);
  const entries = {};
  for (let i = 0; i < count; i += 1) {
    const method = buffer.readUInt16LE(offset + 10);
    const size = buffer.readUInt32LE(offset + 20);
    const nameLength = buffer.readUInt16LE(offset + 28);
    const extraLength = buffer.readUInt16LE(offset + 30);
    const commentLength = buffer.readUInt16LE(offset + 32);
    const local = buffer.readUInt32LE(offset + 42);
    const name = buffer.toString("utf8", offset + 46, offset + 46 + nameLength);
    const dataStart =
      local + 30 + buffer.readUInt16LE(local + 26) + buffer.readUInt16LE(local + 28);
    const data = buffer.subarray(dataStart, dataStart + size);
    entries[name] = method === 8 ? zlib.inflateRawSync(data) : data;
    offset += 46 + nameLength + extraLength + commentLength;
  }
  return entries;
}

// XML entities, including numeric ones such as &#224; (à) and &#x2260; (≠).
export function decodeXml(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

const textOf = (xml) =>
  decodeXml([...xml.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((m) => m[1]).join(""));

function columnIndex(ref) {
  let n = 0;
  for (const letter of ref.replace(/\d+/g, "")) n = n * 26 + letter.charCodeAt(0) - 64;
  return n - 1;
}

// Path inside the zip of the sheet called `name`, or of the first sheet.
function sheetPath(zip, name) {
  const workbook = zip["xl/workbook.xml"].toString("utf8");
  const rels = zip["xl/_rels/workbook.xml.rels"].toString("utf8");
  const sheets = [...workbook.matchAll(/<sheet\b[^>]*>/g)].map((m) => ({
    name: decodeXml(/\bname="([^"]*)"/.exec(m[0])?.[1] ?? ""),
    rel: /\br:id="([^"]*)"/.exec(m[0])?.[1],
  }));
  const sheet = name ? sheets.find((item) => item.name === name) : sheets[0];
  if (!sheet) {
    throw new Error(`No sheet "${name}"; sheets: ${sheets.map((s) => s.name).join(", ")}`);
  }
  const rel = [...rels.matchAll(/<Relationship\b[^>]*>/g)]
    .map((m) => m[0])
    .find((tag) => tag.includes(`Id="${sheet.rel}"`));
  const target = /Target="([^"]*)"/.exec(rel)[1].replace(/^\/?xl\//, "");
  return `xl/${target}`;
}

export function readSheet(file, name) {
  const zip = readZip(file);
  const shared = zip["xl/sharedStrings.xml"]
    ? [...zip["xl/sharedStrings.xml"].toString("utf8").matchAll(/<si>([\s\S]*?)<\/si>/g)].map(
        (m) => textOf(m[1]),
      )
    : [];
  const sheet = zip[sheetPath(zip, name)].toString("utf8");
  const rows = [];
  for (const row of sheet.matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)) {
    const cells = [];
    for (const cell of row[1].matchAll(/<c ([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const [, attrs, body = ""] = cell;
      const ref = /r="([A-Z]+\d+)"/.exec(attrs)[1];
      const type = /t="(\w+)"/.exec(attrs)?.[1];
      const raw = /<v>([\s\S]*?)<\/v>/.exec(body)?.[1];
      let value = "";
      if (type === "s") value = shared[Number(raw)] ?? "";
      else if (type === "inlineStr") value = textOf(body);
      else if (raw !== undefined) value = decodeXml(raw);
      cells[columnIndex(ref)] = value;
    }
    rows.push(Array.from(cells, (value) => String(value ?? "").trim()));
  }
  return rows;
}
