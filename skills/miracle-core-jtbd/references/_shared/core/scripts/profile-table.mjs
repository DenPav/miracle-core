#!/usr/bin/env node
// Generated from shared/core/scripts/profile-table.mjs of the Miracle project. Do not edit this copy.
// profile-table.mjs: profile a customer file (CSV, TSV or XLSX) without printing personal data.
// Part of the Miracle Core skill miracle-core-icp. Node.js 18 or later, no other packages.
//
// Usage:
//   node profile-table.mjs <file> [options]
// Options:
//   --sheet <name>        XLSX: the sheet to read (default: the first sheet)
//   --group-by <col>      group totals by this column (repeat the option or use a comma list)
//   --value <col>         a money or number column to sum and to give the median for each group
//   --status <col>        a status column (for example won, lost, churned); gives the share of each status in each group
//   --won <values>        with --status and --value: the status values of won deals or active customers (comma list);
//                         gives the value of the won (or active) rows and its share for each group.
//                         A --value column that looks like a duration (months, days, tenure) gets a note:
//                         use the median for each group, not the sums.
//   --text <col>          print the texts of a free-text column, with emails, phones, links and the names of the
//                         file's name columns masked; with --group-by, the texts are printed under each group
//   --limit <n>           with --text: the number of texts to print (default 40)
//   --min-group <n>       groups with fewer rows show as "other (small groups)" (default 3)
//   --profile             also print the column profile when --group-by or --text is given
//   --json                print JSON instead of text
//
// The script never prints the values of columns that look like personal data
// (names, emails, phones, addresses, IDs, birth dates). It refuses to group by such a column.

import { readFileSync } from "node:fs";
import { inflateRawSync } from "node:zlib";
import { extname } from "node:path";

// ---------- arguments ----------
const argv = process.argv.slice(2);
if (!argv.length || argv.includes("--help")) {
  console.log("Usage: node profile-table.mjs <file> [--sheet <name>] [--group-by <col>] [--value <col>] [--status <col>] [--text <col>] [--limit <n>] [--min-group <n>] [--json]");
  process.exit(argv.length ? 0 : 1);
}
const file = argv[0];
const opt = { groupBy: [], limit: 40, minGroup: 3 };
for (let i = 1; i < argv.length; i++) {
  const a = argv[i], v = argv[i + 1];
  if (a === "--sheet") { opt.sheet = v; i++; }
  else if (a === "--group-by") { opt.groupBy.push(...v.split(",").map((s) => s.trim()).filter(Boolean)); i++; }
  else if (a === "--value") { opt.value = v; i++; }
  else if (a === "--status") { opt.status = v; i++; }
  else if (a === "--text") { opt.text = v; i++; }
  else if (a === "--limit") { opt.limit = Number(v); i++; }
  else if (a === "--min-group") { opt.minGroup = Number(v); i++; }
  else if (a === "--won") { opt.won = v.split(",").map((x) => x.trim().toLowerCase()).filter(Boolean); i++; }
  else if (a === "--profile") opt.profile = true;
  else if (a === "--json") opt.json = true;
  else { console.error(`Unknown option: ${a}`); process.exit(1); }
}

// ---------- readers ----------
function parseDelimited(text) {
  text = text.replace(/^﻿/, "");
  const firstLine = text.split(/\r?\n/, 1)[0];
  const counts = { ",": 0, ";": 0, "\t": 0, "|": 0 };
  let inQ = false;
  for (const ch of firstLine) { if (ch === '"') inQ = !inQ; else if (!inQ && ch in counts) counts[ch]++; }
  const sep = Object.entries(counts).sort((x, y) => y[1] - x[1])[0][0];
  const rows = [];
  let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
      else cell += ch;
    } else if (ch === '"') q = true;
    else if (ch === sep) { row.push(cell); cell = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      if (row.some((c) => c !== "")) rows.push(row);
      row = [];
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((c) => c !== "")) rows.push(row);
  return { rows, sep };
}

function unzip(buf) {
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error("not a ZIP file");
  const count = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const files = {};
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) break;
    const method = buf.readUInt16LE(p + 10);
    const csize = buf.readUInt32LE(p + 20);
    const nameLen = buf.readUInt16LE(p + 28), extraLen = buf.readUInt16LE(p + 30), commentLen = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nameLen);
    const lNameLen = buf.readUInt16LE(local + 26), lExtraLen = buf.readUInt16LE(local + 28);
    const start = local + 30 + lNameLen + lExtraLen;
    const data = buf.subarray(start, start + csize);
    files[name] = () => (method === 8 ? inflateRawSync(data) : data).toString("utf8");
    p += 46 + nameLen + extraLen + commentLen;
  }
  return files;
}

const xmlText = (s) => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");

function parseXlsx(buf, sheetName) {
  const z = unzip(buf);
  const wb = z["xl/workbook.xml"]();
  const rels = z["xl/_rels/workbook.xml.rels"] ? z["xl/_rels/workbook.xml.rels"]() : "";
  const sheets = [...wb.matchAll(/<sheet\b[^>]*\bname="([^"]*)"[^>]*\br:id="([^"]*)"/g)].map((m) => ({ name: xmlText(m[1]), rid: m[2] }));
  if (!sheets.length) throw new Error("no sheets found");
  const sheet = sheetName ? sheets.find((s) => s.name === sheetName) : sheets[0];
  if (!sheet) throw new Error(`sheet "${sheetName}" not found. Sheets: ${sheets.map((s) => s.name).join(", ")}`);
  const relM = [...rels.matchAll(/<Relationship\b[^>]*>/g)].map((m) => m[0]).find((r) => r.includes(`Id="${sheet.rid}"`));
  let target = relM ? relM.match(/Target="([^"]*)"/)[1] : "worksheets/sheet1.xml";
  target = target.startsWith("/") ? target.slice(1) : `xl/${target.replace(/^\.\//, "")}`;
  const shared = z["xl/sharedStrings.xml"] ? [...z["xl/sharedStrings.xml"]().matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => xmlText(m[1].replace(/<rPh\b[\s\S]*?<\/rPh>/g, ""))) : [];
  const xml = z[target]();
  const colIndex = (ref) => { const letters = ref.replace(/\d+/g, ""); let n = 0; for (const c of letters) n = n * 26 + (c.charCodeAt(0) - 64); return n - 1; };
  const rows = [];
  for (const rm of xml.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
    const row = [];
    for (const cm of rm[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const attrs = cm[1], inner = cm[2] || "";
      const ref = (attrs.match(/\br="([A-Z]+\d+)"/) || [])[1];
      const t = (attrs.match(/\bt="([^"]*)"/) || [])[1];
      let v = "";
      if (t === "inlineStr") v = xmlText((inner.match(/<is>([\s\S]*?)<\/is>/) || ["", ""])[1]);
      else {
        const raw = (inner.match(/<v>([\s\S]*?)<\/v>/) || ["", ""])[1];
        v = t === "s" ? (shared[Number(raw)] ?? "") : xmlText(raw);
      }
      row[ref ? colIndex(ref) : row.length] = v;
    }
    for (let i = 0; i < row.length; i++) if (row[i] === undefined) row[i] = "";
    if (row.some((c) => c !== "")) rows.push(row);
  }
  return { rows, sep: "xlsx", sheets: sheets.map((s) => s.name), sheet: sheet.name };
}

// ---------- detection ----------
const PII_HEADER = /(^|[^a-z])(name|names|first.?name|last.?name|full.?name|surname|contact|person|nombre|apellido|nom|prenom|prénom|vorname|nachname|imie|imię|nazwisko|nome|cognome|naam|achternaam|imya|имя|фамилия|ім'я|імя|прізвище|e-?mail|mail|correo|courriel|phone|telephone|telefon|teléfono|telefono|téléphone|tel|mobile|mobil|handy|cell|whatsapp|address|adresse|adres|dirección|direccion|indirizzo|street|straße|strasse|rue|calle|birth|dob|geburt|naissance|nacimiento|iban|passport|ssn|tax.?id|steuer|nif|dni|pesel|ip.?address|user.?name|login)([^a-z]|$)/i;
const ID_HEADER = /(^|[^a-z])(id|uuid|guid|customer.?no|customer.?number|kunden.?nr|kundennummer|account.?id|record.?id|order.?id|invoice|rechnung|factura|facture|company|company.?name|firma|firmenname|empresa|société|societe|azienda|organisation|organization|account.?name)([^a-z]|$)/i;
const POSTCODE_HEADER = /(post.?code|postal|zip|plz|postleitzahl|code.?postal|codigo.?postal|^cap$|^cp$|kod.?pocztowy)/i;
const NAME_HEADER = /(name|nom|prénom|prenom|vorname|nachname|nombre|apellido|cognome|nazwisko|imie|imię|naam|achternaam|surname|contact|person|имя|фамилия|ім'я|прізвище)/i;
const DATE_HEADER = /(date|datum|fecha|data|jour|day|created|closed|signup|start|end|seit|since|first|last|joined|order)/i;
const EMAIL = /[^\s@,;<>"]+@[^\s@,;<>"]+\.[a-z]{2,}/gi;
const PHONE = /(?:\+|\b00)?\d[\d ().\-\/]{6,}\d/g;
const URL = /\bhttps?:\/\/\S+|\bwww\.\S+/gi;

function toNumber(s) {
  if (s == null) return null;
  // Remove spaces (also the no-break space U+00A0), then only currency marks and a percent sign.
  let t = String(s).trim().replace(/[\s\u00A0]/g, "")
    .replace(/^(?:[€$£¥₴₽]|(?:EUR|USD|GBP|CHF|PLN|UAH|SEK|NOK|DKK|CZK|AUD|CAD)(?![a-z]))/i, "")
    .replace(/(?:[€$£¥₴₽%]|(?<![a-z])(?:EUR|USD|GBP|CHF|PLN|UAH|SEK|NOK|DKK|CZK|AUD|CAD|zł|kr))$/i, "");
  if (!t || !/^[-+]?[\d.,]+$/.test(t)) return null;
  const lastDot = t.lastIndexOf("."), lastComma = t.lastIndexOf(",");
  if (lastDot >= 0 && lastComma >= 0) {
    if (lastComma > lastDot) t = t.replace(/\./g, "").replace(",", ".");
    else t = t.replace(/,/g, "");
  } else if (lastComma >= 0) {
    const parts = t.split(",");
    t = parts.length === 2 && parts[1].length !== 3 ? t.replace(",", ".") : t.replace(/,/g, "");
  } else if ((t.match(/\./g) || []).length > 1) t = t.replace(/\./g, "");
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function toDate(s, header) {
  const t = String(s).trim();
  let m;
  if ((m = t.match(/^(\d{4})-(\d{2})-(\d{2})/))) return `${m[1]}-${m[2]}-${m[3]}`;
  if ((m = t.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})/))) {
    const a = Number(m[1]), b = Number(m[2]);
    const [d, mo] = a > 12 ? [a, b] : b > 12 ? [b, a] : [a, b]; // day first when unclear
    return `${m[3]}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }
  if (DATE_HEADER.test(header) && /^\d{5}(\.\d+)?$/.test(t)) { // Excel serial date
    const n = Number(t);
    if (n > 20000 && n < 80000) return new Date(Date.UTC(1899, 11, 30) + Math.floor(n) * 86400000).toISOString().slice(0, 10);
  }
  return null;
}

let NAME_RE = null;
const maskNames = (s) => (NAME_RE ? s.replace(NAME_RE, "[name]") : s);
const mask = (s) => maskNames(String(s)).replace(EMAIL, "[email]").replace(URL, "[link]").replace(PHONE, (x) => (x.replace(/\D/g, "").length >= 7 ? "[phone]" : x));

function classify(header, values) {
  const filled = values.filter((v) => v !== "");
  const n = filled.length || 1;
  const distinct = new Set(filled).size;
  const emailShare = filled.filter((v) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim())).length / n;
  const phoneShare = filled.filter((v) => !toDate(v, "") && /^(\+|00)?[\d ().\-\/]{7,}$/.test(v.trim()) && v.replace(/\D/g, "").length >= 7).length / n;
  if (PII_HEADER.test(header) || emailShare > 0.3 || phoneShare > 0.5) return "personal";
  if (ID_HEADER.test(header)) return "identifier";
  const spaceShare = filled.filter((v) => /\s/.test(v.trim())).length / n;
  const avgLen0 = filled.reduce((s, v) => s + v.length, 0) / n;
  if (POSTCODE_HEADER.test(header)) return distinct <= 60 || distinct / n <= 0.2 ? "category" : "text";
  if (filled.length > 10 && distinct / n > 0.6 && spaceShare >= 0.5 && avgLen0 >= 12) return "text";
  const dates = filled.map((v) => toDate(v, header)).filter(Boolean).length;
  if (filled.length && dates / n >= 0.8) return "date";
  const nums = filled.map(toNumber).filter((x) => x !== null).length;
  if (filled.length && nums / n >= 0.8) return distinct <= 12 && !/value|amount|revenue|umsatz|importe|montant|valore|price|preis|precio|prix|mrr|arr|ltv|total/i.test(header) ? "category" : "number";
  const avgLen = filled.reduce((s, v) => s + v.length, 0) / n;
  if (filled.length && distinct === filled.length && filled.length > 20 && avgLen < 40 && spaceShare < 0.2) return "identifier";
  if (avgLen > 60) return "text";
  if (distinct <= 60 || distinct / n <= 0.2) return "category";
  return "text";
}

const median = (a) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const round = (x) => (x == null ? null : Math.round(x * 100) / 100);

// ---------- main ----------
let table;
try {
  const buf = readFileSync(file);
  table = extname(file).toLowerCase() === ".xlsx" ? parseXlsx(buf, opt.sheet) : parseDelimited(buf.toString("utf8"));
} catch (e) {
  console.error(`Cannot read ${file}: ${e.message}`);
  process.exit(1);
}
const [header, ...rows] = table.rows;
if (!header) { console.error("The file has no rows."); process.exit(1); }
const headers = header.map((h, i) => (h || `column_${i + 1}`).trim());
const col = (name) => {
  const i = headers.findIndex((h) => h.toLowerCase() === String(name).toLowerCase());
  if (i < 0) { console.error(`Column "${name}" not found. Columns: ${headers.join(", ")}`); process.exit(1); }
  return i;
};

const columns = headers.map((h, i) => {
  const values = rows.map((r) => (r[i] ?? "").trim());
  const type = classify(h, values);
  const filled = values.filter((v) => v !== "");
  const info = { column: h, type, filled: filled.length, empty: values.length - filled.length, distinct: new Set(filled).size };
  if (type === "category") {
    const c = {};
    for (const v of filled) c[v] = (c[v] || 0) + 1;
    info.top = Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([value, count]) => ({ value: mask(value), count, share: round((count / (filled.length || 1)) * 100) }));
  } else if (type === "number") {
    const nums = filled.map(toNumber).filter((x) => x !== null);
    info.min = round(Math.min(...nums)); info.median = round(median(nums)); info.max = round(Math.max(...nums)); info.sum = round(nums.reduce((s, x) => s + x, 0));
  } else if (type === "date") {
    const ds = filled.map((v) => toDate(v, h)).filter(Boolean).sort();
    info.from = ds[0]; info.to = ds[ds.length - 1];
    const byYear = {};
    for (const d of ds) byYear[d.slice(0, 4)] = (byYear[d.slice(0, 4)] || 0) + 1;
    info.by_year = byYear;
  } else if (type === "text") {
    info.avg_length = round(filled.reduce((s, v) => s + v.length, 0) / (filled.length || 1));
    info.note = "free text: read it with --text, which masks emails, phones and links";
  } else info.note = type === "personal" ? "personal data: values not shown" : "identifier: values not shown";
  return info;
});

// Names of the file's own name columns: mask them in all printed text.
{
  const words = new Set();
  columns.forEach((c, i) => {
    if (c.type !== "personal" || !NAME_HEADER.test(headers[i]) || /mail/i.test(headers[i])) return;
    for (const r of rows) {
      for (const w of String(r[i] ?? "").split(/[\s,;.]+/)) {
        if (w.length >= 3 && !/\d/.test(w)) words.add(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
      }
    }
  });
  if (words.size) NAME_RE = new RegExp(`(?<![\\p{L}\\p{N}])(?:${[...words].sort((a, b) => b.length - a.length).join("|")})(?![\\p{L}\\p{N}])`, "giu");
}

const out = { file: file.split("/").pop(), format: table.sep === "xlsx" ? `xlsx, sheet "${table.sheet}"` : `delimited, separator "${table.sep === "\t" ? "tab" : table.sep}"`, rows: rows.length, columns };
if (table.sheets && table.sheets.length > 1) out.sheets = table.sheets;

if (opt.groupBy.length) {
  const gIdx = opt.groupBy.map(col);
  for (const gi of gIdx) {
    const t = columns[gi].type;
    if (t === "personal" || t === "identifier") { console.error(`Refused: "${headers[gi]}" looks like personal data or an identifier. Group by a category column.`); process.exit(2); }
  }
  const vIdx = opt.value ? col(opt.value) : -1;
  const sIdx = opt.status ? col(opt.status) : -1;
  if (opt.won && (vIdx < 0 || sIdx < 0)) { console.error("--won needs --value and --status."); process.exit(1); }
  const tIdx = opt.text ? col(opt.text) : -1;
  if (tIdx >= 0 && (columns[tIdx].type === "personal" || columns[tIdx].type === "identifier")) { console.error(`Refused: "${headers[tIdx]}" looks like personal data or an identifier.`); process.exit(2); }
  const groups = {};
  for (const r of rows) {
    const key = gIdx.map((i) => {
      const v = (r[i] ?? "").trim();
      return columns[i].type === "date" ? (toDate(v, headers[i]) || "").slice(0, 7) || "(empty)" : v || "(empty)";
    }).join(" | ");
    const g = (groups[key] ||= { rows: 0, values: [], won: [], texts: [], status: {} });
    g.rows++;
    if (vIdx >= 0) {
      const n = toNumber(r[vIdx]);
      if (n !== null) {
        g.values.push(n);
        if (opt.won && sIdx >= 0 && opt.won.includes((r[sIdx] ?? "").trim().toLowerCase())) g.won.push(n);
      }
    }
    if (tIdx >= 0) { const t = (r[tIdx] ?? "").trim(); if (t) g.texts.push(t); }
    if (sIdx >= 0) { const s = (r[sIdx] ?? "").trim() || "(empty)"; g.status[s] = (g.status[s] || 0) + 1; }
  }
  const totalValue = Object.values(groups).reduce((s, g) => s + g.values.reduce((a, b) => a + b, 0), 0);
  const totalWon = Object.values(groups).reduce((s, g) => s + g.won.reduce((a, b) => a + b, 0), 0);
  let list = Object.entries(groups).map(([key, g]) => ({ key, ...g }));
  const small = list.filter((g) => g.rows < opt.minGroup);
  list = list.filter((g) => g.rows >= opt.minGroup);
  if (small.length) list.push({ key: `other (small groups: ${small.length})`, rows: small.reduce((s, g) => s + g.rows, 0), values: small.flatMap((g) => g.values), won: small.flatMap((g) => g.won), texts: small.flatMap((g) => g.texts), status: small.reduce((acc, g) => { for (const [k, v] of Object.entries(g.status)) acc[k] = (acc[k] || 0) + v; return acc; }, {}) });
  const durationRe = /month|monat|monate|mes(es)?(?![a-z])|dauer|laufzeit|duraci[oó]n|dur[ée]e|durata|mois|mesi|miesi|maand|tenure|duration|days|tage|d[ií]as|jours|giorni|weeks|wochen|years|jahre|a[nñ]os|ans\b|anni|seit|since/i;
  const moneyRe = /value|amount|revenue|umsatz|importe|montant|valore|fatturato|price|preis|precio|prix|mrr|arr|ltv|total|eur|usd|gbp|€|\$|£/i;
  out.groups = {
    by: opt.groupBy, value: opt.value || null, status: opt.status || null, won: opt.won || null,
    ...(vIdx >= 0 && durationRe.test(headers[vIdx]) && !moneyRe.test(headers[vIdx]) ? { value_note: `"${headers[vIdx]}" looks like a duration, not money: use the median of each group; the sums and their shares are not values` } : {}),
    items: list.sort((a, b) => b.rows - a.rows).map((g) => {
      const sum = g.values.reduce((a, b) => a + b, 0);
      const item = { group: mask(g.key), rows: g.rows, share_of_rows: round((g.rows / rows.length) * 100) };
      if (vIdx >= 0) { item.value_sum = round(sum); item.value_median = round(median(g.values)); item.share_of_value = totalValue ? round((sum / totalValue) * 100) : null; }
      if (opt.won) { const w = g.won.reduce((a, b) => a + b, 0); item.won_value_sum = round(w); item.share_of_won_value = totalWon ? round((w / totalWon) * 100) : null; item.won_rows = g.won.length; }
      if (sIdx >= 0) item.status_share = Object.fromEntries(Object.entries(g.status).map(([k, v]) => [mask(k), round((v / g.rows) * 100)]));
      if (tIdx >= 0) { item.texts_count = g.texts.length; item.texts = g.texts.slice(0, opt.limit).map(mask); }
      return item;
    }),
  };
}

if (opt.text && !opt.groupBy.length) {
  const ti = col(opt.text);
  if (columns[ti].type === "personal" || columns[ti].type === "identifier") { console.error(`Refused: "${headers[ti]}" looks like personal data or an identifier.`); process.exit(2); }
  const texts = rows.map((r) => (r[ti] ?? "").trim()).filter(Boolean).slice(0, opt.limit).map(mask);
  out.texts = { column: headers[ti], shown: texts.length, of: rows.filter((r) => (r[ti] ?? "").trim()).length, items: texts };
}

if (opt.json) { console.log(JSON.stringify(out, null, 2)); process.exit(0); }
// (JSON always has the column profile; the text output shows it only when needed.)

const L = [];
L.push(`File: ${out.file} (${out.format}), ${out.rows} rows`);
if (out.sheets) L.push(`Sheets: ${out.sheets.join(", ")}`);
const showProfile = opt.profile || (!opt.groupBy.length && !opt.text);
if (showProfile) L.push("");
for (const c of showProfile ? columns : []) {
  let line = `- ${c.column} [${c.type}] filled ${c.filled}, empty ${c.empty}, distinct ${c.distinct}`;
  if (c.type === "number") line += `; min ${c.min}, median ${c.median}, max ${c.max}, sum ${c.sum}`;
  if (c.type === "date") line += `; from ${c.from} to ${c.to}; by year ${Object.entries(c.by_year).map(([y, n]) => `${y}: ${n}`).join(", ")}`;
  if (c.type === "text") line += `; average length ${c.avg_length}`;
  if (c.note) line += ` (${c.note})`;
  L.push(line);
  if (c.top) for (const t of c.top) L.push(`    ${t.value}: ${t.count} (${t.share}%)`);
}
if (out.groups) {
  L.push("", `Groups by ${out.groups.by.join(" + ")}${out.groups.value ? `, value ${out.groups.value}` : ""}${out.groups.status ? `, status ${out.groups.status}` : ""}:`);
  if (out.groups.value_note) L.push(`Note: ${out.groups.value_note}.`);
  for (const g of out.groups.items) {
    let line = `- ${g.group}: ${g.rows} rows (${g.share_of_rows}%)`;
    if ("value_sum" in g) line += `; value sum ${g.value_sum} (${g.share_of_value}%), median ${g.value_median}`;
    if ("won_value_sum" in g) line += `; value of --won rows ${g.won_value_sum} (${g.share_of_won_value}% of that value in all groups, ${g.won_rows} rows)`;
    if (g.status_share) line += `; status ${Object.entries(g.status_share).map(([k, v]) => `${k} ${v}%`).join(", ")}`;
    L.push(line);
    if (g.texts) g.texts.forEach((t, i) => L.push(`    ${i + 1}. ${t}`));
  }
}
if (out.texts) {
  L.push("", `Texts of ${out.texts.column} (${out.texts.shown} of ${out.texts.of}; emails, phones and links masked):`);
  out.texts.items.forEach((t, i) => L.push(`${i + 1}. ${t}`));
}
console.log(L.join("\n"));
