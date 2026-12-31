#!/usr/bin/env node
// Makes the brand style files from tokens.json: tokens.css, one HTML file for each block, a start page and a preview page.
// Zero dependencies. No network. No credentials.
//
// Usage:
//   node build-style.mjs --dir .marketing/core/style
//   node build-style.mjs --dir .marketing/core/style --check
//   node build-style.mjs --dir .marketing/core/style --page header,hero-form,reasons,faq,footer --out page.html [--index]
//
// --dir:    the folder with tokens.json. The script writes tokens.css, blocks/<name>.html,
//           start-page.html and preview.html there.
// --check:  checks tokens.json and the assets only. It writes no file.
// --page:   joins blocks to one HTML page that works alone. The logo is inside the file. The page has `noindex`.
// --index:  leaves out `noindex`. Use it only for a page that search engines must show.
// --fonts:  the page loads the fonts from Google Fonts, when `source` or `fallback_source` says so. The browser of each
//           visitor then contacts Google. Use it only after a yes of the user.
// --out:    the file for --page. The script does not replace a file that exists.
//
// tokens.json: see "tokens.json" in the workspace contract. The values can come from a web page, so the script
// accepts only safe values: hex colors, plain font names, sizes, and assets inside the folder.
//
// Prints a JSON summary: contrast results, derived colors, blocks and warnings. Exit code 1: an error, no file written.

import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync, realpathSync } from "node:fs";
import { join, resolve, extname, sep } from "node:path";

const fail = (m) => { console.error(`Error: ${m}`); process.exit(1); };
const warnings = [];
const warn = (m) => { warnings.push(m); console.error(`Warning: ${m}`); };

// ---------- Arguments ----------
const args = {};
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const name = argv[i].replace(/^--/, "");
  if (!argv[i].startsWith("--") || !["dir", "check", "page", "index", "fonts", "out"].includes(name)) fail(`Unknown option "${argv[i]}". Options: --dir, --check, --page, --index, --fonts, --out.`);
  if (name === "check" || name === "index" || name === "fonts") { args[name] = true; continue; }
  const v = argv[++i];
  if (v === undefined || v.startsWith("--")) fail(`Give a value for --${name}.`);
  args[name] = v;
}
const dir = args.dir || ".marketing/core/style";
if (args.page && !args.out) fail("--page needs --out <file>.");
const src = join(dir, "tokens.json");
if (!existsSync(src)) fail(`Missing file: ${src}`);
let t;
try { t = JSON.parse(readFileSync(src, "utf8").replace(/^\uFEFF/, "")); } catch (e) { fail(`${src} is not valid JSON: ${e.message}`); }

// ---------- Read and check the values ----------
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const color = (v, name, need) => {
  if (v === undefined || v === null || v === "") { if (need) fail(`color.${name} is missing. Give a hex color, for example "#1f5f4a".`); return null; }
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(v).trim());
  if (!m) fail(`color.${name} "${v}" is not a hex color. Use the form "#1f5f4a".`);
  const h = m[1].length === 3 ? m[1].split("").map((x) => x + x).join("") : m[1];
  return "#" + h.toLowerCase();
};
const number = (v, name, def, min, max) => {
  if (v === undefined || v === null || v === "") return def;
  const n = Number(v);
  if (!Number.isFinite(n) || n < min || n > max) fail(`${name} "${v}" must be a number from ${min} to ${max}.`);
  return n;
};
const lum = (h) => {
  const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const mix = (a, b, share) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - share) + parseInt(b.slice(i, i + 2), 16) * share).toString(16).padStart(2, "0")).join("");
// Moves a color to black or white in small steps until it has the contrast on all backgrounds.
const readable = (c, backs, min) => {
  const ok = (x) => backs.every((b) => ratio(x, b) >= min);
  if (ok(c)) return c;
  for (const end of lum(backs[0]) > 0.179 ? ["#000000", "#ffffff"] : ["#ffffff", "#000000"]) {
    for (let s = 0.04; s <= 1.0001; s += 0.04) { const x = mix(c, end, Math.min(1, s)); if (ok(x)) return x; }
  }
  return lum(backs[0]) > 0.179 ? "#000000" : "#ffffff";
};

const c = t.color || {};
const derived = [];
const give = (name, value) => { derived.push(name); return value; };
const col = {};
col.brand = color(c.brand, "brand", true);
col.back = color(c.back, "back") || give("back", "#ffffff");
col.text = color(c.text, "text") || give("text", readable("#1d2125", [col.back], 7));
col.panel = color(c.panel, "panel") || give("panel", mix(col.back, col.text, 0.045));
col["on-brand"] = color(c.on_brand, "on_brand") || give("on-brand", lum(col.brand) > 0.179 ? "#000000" : "#ffffff");
col.soft = color(c.soft, "soft") || give("soft", readable(mix(col.text, col.back, 0.32), [col.back, col.panel], 4.5));
col.line = color(c.line, "line") || give("line", mix(col.back, col.text, 0.16));
col.accent = color(c.accent, "accent") || give("accent", col.brand);
col.error = color(c.error, "error") || give("error", readable("#a3261b", [col.back], 4.5));
// Text in the brand color (links, small marks). It moves only when the brand color is hard to read on the page.
col.link = color(c.link, "link") || give("link", readable(col.brand, [col.back, col.panel], 4.5));
// The area of the last call has normal text on the brand color, so it needs a readable form of it.
col.band = color(c.band, "band") || give("band", readable(col.brand, [col["on-brand"]], 4.5));
// The headline color, when it is not the text color.
col.heading = color(c.heading, "heading") || give("heading", col.text);
col.field = readable(mix(col.back, col.text, 0.5), [col.back], 3);

const pairs = [
  ["Text on the page", col.text, col.back, 4.5], ["Headline on the page", col.heading, col.back, 3], ["Headline on a panel", col.heading, col.panel, 3], ["Text on a panel", col.text, col.panel, 4.5],
  ["Quiet text on the page", col.soft, col.back, 4.5], ["Quiet text on a panel", col.soft, col.panel, 4.5],
  ["Button text", col["on-brand"], col.brand, 4.5], ["Text of the last call", col["on-brand"], col.band, 4.5], ["Links on the page", col.link, col.back, 4.5],
  ["Links on a panel", col.link, col.panel, 4.5], ["Error text", col.error, col.back, 4.5],
].map(([name, a, b, min]) => ({ name, text: a, back: b, ratio: Math.floor(ratio(a, b) * 100) / 100, min, ok: ratio(a, b) >= min }));
for (const p of pairs) if (!p.ok) warn(`Low contrast: ${p.name} (${p.text} on ${p.back}) has ${p.ratio}:1. WCAG level AA needs ${p.min}:1.`);
if (ratio(col.brand, col.back) < 3) warn(`The brand color ${col.brand} is near the page color ${col.back} (${ratio(col.brand, col.back).toFixed(2)}:1). Buttons get a thin border.`);

const family = (v, name) => {
  const s = String(v || "").trim();
  if (s && !/^[\p{L}\p{N} ._+-]{1,60}$/u.test(s)) fail(`${name} "${v}" is not a plain font name. Give one name without quotes, commas or brackets, for example "DM Sans".`);
  return s;
};
const stacks = {
  "sans-serif": 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  serif: 'Georgia, "Times New Roman", serif',
  monospace: 'ui-monospace, Menlo, Consolas, monospace',
};
const font = {};
for (const k of ["body", "heading"]) {
  const f = (t.font || {})[k] || (k === "heading" ? (t.font || {}).body : {}) || {};
  const kind = f.kind || "sans-serif";
  if (!stacks[kind]) fail(`font.${k}.kind "${kind}" must be one of: ${Object.keys(stacks).join(", ")}.`);
  const names = [family(f.family, `font.${k}.family`), family(f.fallback, `font.${k}.fallback`)].filter(Boolean);
  font[k] = { family: names[0] || "", stack: [...names.map((n) => `"${n}"`), stacks[kind]].join(", "), weight: number(f.weight, `font.${k}.weight`, k === "heading" ? 700 : 400, 100, 950), source: String(f.source || ""), license: String(f.license || ""), fallback: names.length > 1 || !f.family ? family(f.fallback, "") : "", fallbackWeight: number(f.fallback_weight, `font.${k}.fallback_weight`, 0, 0, 950), fallbackSource: String(f.fallback_source || "") };
  if (!names.length) warn(`font.${k}.family is empty. The blocks use the system font.`);
}
const size = t.size || {};
const base = number(size.base, "size.base", 17, 14, 22);
const h1 = number(size.h1, "size.h1", 50, 24, 96), h2 = number(size.h2, "size.h2", 34, 20, 72), h3 = number(size.h3, "size.h3", 20, 15, 40);
const line = number(size.line, "size.line", 1.6, 1.2, 2), headLine = number(size.heading_line, "size.heading_line", 1.12, 0.9, 1.6);
const spacing = number(size.heading_spacing, "size.heading_spacing", 0, -0.08, 0.2);
const shape = t.shape || {};
const radius = number(shape.radius, "shape.radius", 8, 0, 60);
const buttonRadius = shape.button_radius === "pill" ? 999 : number(shape.button_radius, "shape.button_radius", radius, 0, 60);
const width = number(shape.width, "shape.width", 1120, 640, 1600);
const shadow = { none: "none", soft: "0 1px 2px rgb(0 0 0 / .06), 0 8px 24px rgb(0 0 0 / .08)", hard: "0 2px 0 rgb(0 0 0 / .9)" }[shape.shadow || "none"];
if (shadow === undefined) fail(`shape.shadow "${shape.shadow}" must be none, soft or hard.`);
const button = t.button || {};
const buttonWeight = number(button.weight, "button.weight", 700, 100, 950);
const upper = button.uppercase === true;
const headUpper = ((t.font || {}).heading || {}).uppercase === true;
const langCode = /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(t.lang || "") ? t.lang : "en";
const rtl = t.dir === "rtl" || (!t.dir && /^(ar|he|fa|ur)\b/.test(langCode));
const brandName = String(t.brand || "").trim();
if (!brandName) fail("brand is missing. Give the name of the business.");

// ---------- Logo and assets ----------
const mime = { ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".ico": "image/x-icon", ".avif": "image/avif" };
function asset(rel, name) {
  if (!rel) return null;
  const p = resolve(dir, String(rel));
  if (!existsSync(p)) { warn(`${name}: the file ${rel} does not exist.`); return null; }
  if (!(realpathSync(p) + sep).startsWith(realpathSync(dir) + sep)) fail(`${name}: "${rel}" is outside the style folder. Copy the file into assets/.`);
  const type = mime[extname(p).toLowerCase()];
  if (!type) fail(`${name}: "${rel}" is not an image file.`);
  const data = readFileSync(p);
  // An SVG file can have scripts. An <img> does not run them, but a CMS can put the file into the page.
  if (type === mime[".svg"]) {
    const x = data.toString("utf8");
    if (!/<svg[\s>]/i.test(x)) fail(`${name}: "${rel}" has no <svg> element. It can be an error page.`);
    if (/<script|<foreignObject|<!ENTITY|\son[a-z]+\s*=|javascript:/i.test(x)) fail(`${name}: "${rel}" has a script or an event in the SVG. Export a clean file, or use a PNG.`);
  }
  return { rel: String(rel), type, data, bytes: statSync(p).size };
}
const logoT = t.logo || {};
const logo = asset(logoT.file, "logo.file");
const logoDark = asset(logoT.file_on_dark, "logo.file_on_dark");
const logoHeight = number(logoT.height, "logo.height", 36, 12, 120);
if (!logo) warn("No logo file. The header and the footer show the name as text.");
const uri = (a) => `data:${a.type};base64,${a.data.toString("base64")}`;
const logoTag = (srcOf, a = logo) => (a ? `<img class="mb-logo" src="${srcOf(a)}" alt="${esc(brandName)}" height="${logoHeight}">` : `<span class="mb-logo mb-logo-text">${esc(brandName)}</span>`);

// ---------- CSS ----------
// All rules are inside `.mb`, so the blocks do not change the rest of a site, and the site changes the blocks less.
const vars = [
  ...["brand", "on-brand", "band", "accent", "link", "text", "heading", "soft", "line", "back", "panel", "error", "field"].map((k) => `--${k}: ${col[k]};`),
  `--font: ${font.body.stack};`, `--font-heading: ${font.heading.stack};`, `--heading-weight: ${font.heading.weight};`,
  `--radius: ${radius}px;`, `--button-radius: ${buttonRadius}px;`, `--shadow: ${shadow};`, `--width: ${width}px;`,
];
const px = (n) => `${Math.round((n / 16) * 1000) / 1000}rem`;
const fluid = (n, low) => (n <= low ? px(n) : `clamp(${px(low)}, ${px(low * 0.55)} + ${Math.round(((n - low * 0.55) / 12) * 100) / 100}vw, ${px(n)})`);
const thin = ratio(col.brand, col.back) < 3 ? `1px solid ${col.field}` : "1px solid transparent";
const css = `/* Brand style of ${brandName.replace(/[*/\\<>]/g, "")}. Made by build-style.mjs from tokens.json. Change tokens.json, then run the script again. */
.mb { ${vars.join(" ")} }
.mb, .mb * { box-sizing: border-box; }
.mb { font: ${font.body.weight} ${px(base)}/${line} var(--font); color: var(--text); background: var(--back); padding: clamp(2.5rem, 6vw, 5rem) 0; text-align: start; }
.mb.mb-panel { background: var(--panel); }
.mb.mb-panel + .mb.mb-panel { padding-top: 0; }
.mb-wrap { max-width: var(--width); margin: 0 auto; padding: 0 1.25rem; }
.mb h1, .mb h2, .mb h3 { font-family: var(--font-heading); font-weight: var(--heading-weight); line-height: ${headLine}; letter-spacing: ${spacing}em; color: var(--heading); margin: 0 0 1rem; text-wrap: balance; text-transform: ${headUpper ? "uppercase" : "none"}; }
.mb h1 { font-size: ${fluid(h1, 32)}; }
.mb h2 { font-size: ${fluid(h2, 25)}; }
.mb h3 { font-size: ${px(h3)}; line-height: ${Math.max(headLine, 1.25)}; margin-bottom: .4rem; }
.mb p, .mb ul, .mb ol { font-size: inherit; margin: 0 0 1rem; max-width: 65ch; }
.mb a { color: var(--link); text-decoration: underline; text-underline-offset: .15em; }
.mb img { max-width: 100%; height: auto; border-radius: var(--radius); }
.mb .mb-logo { height: ${logoHeight}px; width: auto; max-width: 14rem; object-fit: contain; border-radius: 0; display: block; }
.mb .mb-logo-text { height: auto; max-width: none; font: var(--heading-weight) ${px(h3)}/1.2 var(--font-heading); }
.mb .mb-lead { font-size: 1.15em; }
.mb.mb-soft, .mb .mb-soft { color: var(--soft); }
.mb.mb-small, .mb .mb-small { font-size: .9em; }
.mb a.mb-button, .mb button.mb-button { display: inline-flex; align-items: center; justify-content: center; min-height: 3rem; padding: .7rem 1.5rem; font: ${buttonWeight} 1em/1.25 var(--font); ${upper ? "text-transform: uppercase; letter-spacing: .04em; " : ""}color: var(--on-brand); background: var(--brand); border: ${thin}; border-radius: var(--button-radius); text-decoration: none; text-align: center; cursor: pointer; }
.mb a.mb-button:hover, .mb button.mb-button:hover { filter: brightness(.93); }
.mb a.mb-button.mb-button-2 { color: var(--link); background: transparent; border: 1.5px solid currentColor; }
.mb :focus-visible { outline: 3px solid var(--link); outline-offset: 3px; }
.mb a[href^="tel:"] { direction: ltr; unicode-bidi: isolate; display: inline-block; }
.mb-actions { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1.5rem; }
.mb-grid { display: grid; gap: clamp(1.5rem, 3vw, 2.5rem); }
.mb .mb-card { background: var(--back); border: 1px solid var(--line); border-radius: var(--radius); box-shadow: var(--shadow); padding: 1.5rem; }
.mb .mb-card > :last-child, .mb .mb-grid p:last-child { margin-bottom: 0; }
.mb.mb-header, .mb.mb-footer { padding: 1rem 0; }
.mb-header .mb-wrap { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: .75rem 1.5rem; }
.mb.mb-footer { border-top: 1px solid var(--line); padding: 2rem 0; }
.mb-footer .mb-logo { margin-bottom: 1rem; }
.mb .mb-price { font: var(--heading-weight) ${px(h2)}/1.1 var(--font-heading); margin: 0 0 .5rem; }
.mb .mb-number { font: var(--heading-weight) ${px(h2 * 1.1)}/1.1 var(--font-heading); color: var(--link); margin: 0 0 .25rem; }
.mb ul.mb-list { list-style: none; padding: 0; }
.mb ul.mb-list li { position: relative; padding-inline-start: 1.75rem; margin-bottom: .5rem; }
.mb ul.mb-list li::before { content: ""; position: absolute; inset-inline-start: .2rem; top: .42em; width: .9rem; height: .45rem; border: solid var(--link); border-width: 0 0 2.5px 2.5px; transform: rotate(-45deg); }
.mb ol.mb-steps { list-style: none; counter-reset: mb; padding: 0; margin: 0; max-width: none; }
.mb ol.mb-steps li { counter-increment: mb; }
.mb ol.mb-steps li::before { content: counter(mb); display: grid; place-items: center; width: 2.5rem; height: 2.5rem; margin-bottom: 1rem; font: var(--heading-weight) 1.1rem/1 var(--font-heading); color: var(--on-brand); background: var(--brand); border: ${thin}; border-radius: min(var(--radius), 50%); }
.mb blockquote { margin: 0; padding: 0; border: 0; font-style: normal; }
.mb .mb-product img { width: 100%; aspect-ratio: 1; object-fit: cover; }
.mb .mb-product > :first-child { margin-bottom: 1rem; }
.mb .mb-product h3 a { color: inherit; }
.mb-scroll { overflow-x: auto; }
.mb table { width: 100%; border-collapse: collapse; font-size: inherit; }
.mb th, .mb td { padding: .85rem 1rem; border: 0; border-bottom: 1px solid var(--line); text-align: start; vertical-align: top; background: transparent; }
.mb thead th { font-family: var(--font-heading); }
.mb .mb-own { background: var(--panel); font-weight: 600; }
.mb details { border-top: 1px solid var(--line); padding: 1rem 0; max-width: 48rem; }
.mb details:last-of-type { border-bottom: 1px solid var(--line); }
.mb summary { font-weight: 600; cursor: pointer; }
.mb details p { margin: .75rem 0 0; }
.mb label { display: block; font-weight: 600; margin-bottom: 1rem; }
.mb input, .mb textarea { display: block; width: 100%; margin-top: .35rem; padding: .7rem .85rem; font: 400 max(1em, 16px)/1.4 var(--font); color: var(--text); background: var(--back); border: 1px solid var(--field); border-radius: min(var(--radius), 14px); }
.mb form .mb-button { width: 100%; }
.mb.mb-last { color: var(--on-brand); background: var(--band); text-align: center; }
.mb.mb-last h2 { color: inherit; }
.mb.mb-last p { margin-inline: auto; }
.mb.mb-last .mb-actions { justify-content: center; }
.mb.mb-last a.mb-button { color: var(--band); background: var(--on-brand); border-color: transparent; }
.mb.mb-last :focus-visible { outline-color: currentColor; }
@media (min-width: 48rem) { .mb-2 { grid-template-columns: 1.1fr 1fr; align-items: center; } .mb-3, .mb ol.mb-steps { grid-template-columns: repeat(3, 1fr); } .mb.mb-first { padding-top: 3rem; } .mb .mb-3:has(> :only-child) { grid-template-columns: minmax(0, 44rem); } }
@media (max-width: 47.99rem) { .mb-hero .mb-button { width: 100%; } }
`;

// ---------- Blocks ----------
// Each text that needs a fact or a decision has the mark [NEEDED: ...]. Never publish a page with this mark.
const N = (s) => `[NEEDED: ${s}]`;
const wrap = (cls, inner, tag = "section") => `<${tag} class="mb ${cls}">\n  <div class="mb-wrap">\n${inner.trim().split("\n").map((l) => "    " + l).join("\n")}\n  </div>\n</${tag}>`;
const cta = `<a class="mb-button" href="${N("link of the main action")}">${N("result of the click, for example Get my price")}</a>`;
const blocks = {
  header: { job: "Show the brand and one contact. A page for ads has no menu.", make: (l) => wrap("mb-header", `${logoTag(l)}\n<a href="${N("tel: number or contact page")}">${N("phone or contact")}</a>`, "header") },
  hero: { job: "Say what it is, for whom, and what to do now.", make: () => wrap("mb-hero mb-first", `<div class="mb-grid mb-2">
  <div>
    <h1>${N("main promise in the words of the customer")}</h1>
    <p class="mb-lead">${N("for whom, and which result")}</p>
    <div class="mb-actions">${cta}</div>
    <p class="mb-soft mb-small" style="margin-top:1rem">${N("one proof with its source, or delete this line")}</p>
  </div>
  <div><img src="${N("own image of the product, the team or the work")}" alt="${N("what the image shows")}" width="960" height="720"></div>
</div>`) },
  "hero-form": { job: "The same as hero, with a short form. For leads.", make: () => wrap("mb-hero mb-first", `<div class="mb-grid mb-2">
  <div>
    <h1>${N("main promise in the words of the customer")}</h1>
    <p class="mb-lead">${N("for whom, and which result")}</p>
    <p class="mb-price">${N("price or from price, or delete this line")}</p>
    <ul class="mb-list"><li>${N("fact 1")}</li><li>${N("fact 2")}</li><li>${N("fact 3")}</li></ul>
    <p class="mb-soft mb-small">${N("one proof with its source, or delete this line")}</p>
  </div>
  <form class="mb-card" id="mb-form" action="${N("https address of the form")}" method="post">
    <h2>${N("what the visitor gets")}</h2>
    <label>${N("label: name")} <input name="name" autocomplete="name" required></label>
    <label>${N("label: email")} <input name="email" type="email" autocomplete="email" required></label>
    <label>${N("one question about the need")} <textarea name="need" rows="3"></textarea></label>
    <button class="mb-button" type="submit">${N("result of the click, for example Get my price")}</button>
    <p class="mb-soft mb-small" style="margin-top:1rem">${N("what happens next and when")} <a href="${N("privacy page")}">${N("label: privacy policy")}</a></p>
  </form>
</div>`) },
  reasons: { job: "Give 3 facts that make the difference. Not general words such as quality.", make: () => wrap("mb-panel", `<h2>${N("why this business")}</h2>
<div class="mb-grid mb-3">
${[1, 2, 3].map((i) => `  <div class="mb-card"><h3>${N(`fact ${i}`)}</h3><p>${N("one or two sentences with the proof")}</p></div>`).join("\n")}
</div>`) },
  "image-text": { job: "Explain one thing with a real image.", make: () => wrap("", `<div class="mb-grid mb-2">
  <div><img src="${N("own image")}" alt="${N("what the image shows")}" width="960" height="720" loading="lazy"></div>
  <div><h2>${N("one result for the customer")}</h2><p>${N("two or three sentences")}</p><ul class="mb-list"><li>${N("detail 1")}</li><li>${N("detail 2")}</li></ul></div>
</div>`) },
  numbers: { job: "Show 3 numbers that are true. Each has its source or its date.", make: () => wrap("", `<div class="mb-grid mb-3">
${[1, 2, 3].map((i) => `  <div><p class="mb-number">${N(`number ${i}`)}</p><p>${N("what it means")}</p><p class="mb-soft mb-small">${N("source or date")}</p></div>`).join("\n")}
</div>`) },
  quotes: { job: "Show real reviews. Use only a review with permission.", make: () => wrap("mb-panel", `<h2>${N("what customers say")}</h2>
<div class="mb-grid mb-3">
${[1, 2, 3].map(() => `  <blockquote class="mb-card"><p>${N("real review, word for word")}</p><p class="mb-soft mb-small">${N("name, source, date")}</p></blockquote>`).join("\n")}
</div>`) },
  steps: { job: "Show what happens after the click, in 3 steps.", make: () => wrap("", `<h2>${N("how it works")}</h2>
<ol class="mb-steps mb-grid">
${[1, 2, 3].map((i) => `  <li><h3>${N(`step ${i}`)}</h3><p>${N("what happens, and how long it takes")}</p></li>`).join("\n")}
</ol>`) },
  comparison: { job: "Compare with the alternative. Each cell must be true and possible to check.", make: () => wrap("", `<h2>${N("the question of the comparison")}</h2>
<div class="mb-scroll" tabindex="0" role="region" aria-label="${N("name of the table")}">
  <table>
    <thead><tr><th scope="col">${N("criterion")}</th><th scope="col" class="mb-own">${esc(brandName)}</th><th scope="col">${N("alternative")}</th></tr></thead>
    <tbody>
${[1, 2, 3].map((i) => `      <tr><th scope="row">${N(`criterion ${i}`)}</th><td class="mb-own">${N("fact")}</td><td>${N("fact")}</td></tr>`).join("\n")}
    </tbody>
  </table>
</div>
<p class="mb-soft mb-small" style="margin-top:1rem">${N("sources and date of the comparison")}</p>`) },
  offer: { job: "Say what is included and what it costs.", make: () => wrap("mb-panel", `<div class="mb-grid mb-2">
  <div><h2>${N("name of the offer")}</h2><p>${N("for whom it is")}</p></div>
  <div class="mb-card"><p class="mb-price">${N("price or from price")}</p><p class="mb-soft mb-small">${N("tax, period, conditions")}</p><ul class="mb-list"><li>${N("included 1")}</li><li>${N("included 2")}</li><li>${N("included 3")}</li></ul>${cta}</div>
</div>`) },
  products: { job: "Show 3 products with photo, name, price and link. For shops.", make: () => wrap("", `<h2>${N("name of the selection")}</h2>
<div class="mb-grid mb-3">
${[1, 2, 3].map((i) => `  <div class="mb-product"><img src="${N(`own photo of product ${i}`)}" alt="${N("name of the product")}" width="600" height="600" loading="lazy"><h3><a href="${N("product page")}">${N(`name of product ${i}`)}</a></h3><p><strong>${N("price")}</strong> <span class="mb-soft mb-small">${N("tax or delivery note, or delete this")}</span></p></div>`).join("\n")}
</div>`) },
  faq: { job: "Answer the objections before the decision.", make: () => wrap("", `<h2>${N("label: questions")}</h2>
${[1, 2, 3].map((i) => `<details><summary>${N(i === 1 ? "most common objection as a question" : "question")}</summary><p>${N("short answer")}</p></details>`).join("\n")}`) },
  "last-call": { job: "Repeat the offer and the same action.", make: () => wrap("mb-last", `<h2>${N("the offer in one line")}</h2>
<p>${N("what happens after the click")}</p>
<div class="mb-actions">${cta}</div>`) },
  footer: { job: "Show who is behind the page, and the legal links.", make: (l) => wrap("mb-footer mb-small mb-soft", `${logoTag(l)}
<p>${N("company, address, registration if the law asks for it")}</p>
<p><a href="${N("privacy page")}">${N("label: privacy")}</a> · <a href="${N("legal page")}">${N("label: legal details")}</a></p>`, "footer") },
};

const summary = { brand: brandName, contrast: pairs, derived_colors: derived, fonts: Object.fromEntries(Object.entries(font).map(([k, f]) => [k, { family: f.family || "system font", source: f.source, license: f.license }])), logo: logo ? { file: logo.rel, bytes: logo.bytes } : null, blocks: Object.keys(blocks), written: [], warnings };
const done = () => { console.log(JSON.stringify(summary, null, 2)); process.exit(0); };
if (args.check) done();

const doc = (title, body, { extra = "", robots = true, links = "" } = {}) => `<!doctype html>
<html lang="${langCode}"${rtl ? ' dir="rtl"' : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${robots ? '<meta name="robots" content="noindex">\n' : ""}${links}<style>
body { margin: 0; background: ${col.back}; }
${css}${extra}</style>
</head>
<body>
${body}
</body>
</html>
`;

// ---------- Fonts from Google ----------
// One link for each weight: Google answers with an error for a weight that a font does not have.
const isGoogle = (x) => /^google fonts$/i.test(x);
const load = [];
for (const [k, weights] of [["heading", [font.heading.weight]], ["body", [font.body.weight, 600, buttonWeight]]]) {
  const f = font[k];
  if (f.family && isGoogle(f.source)) load.push(...weights.map((w) => [f.family, w]));
  else if (f.fallback && isGoogle(f.fallbackSource)) load.push(...(k === "heading" ? [f.fallbackWeight || f.weight] : weights).map((w) => [f.fallback, w]));
}
const links = [...new Set(load.map(([f, w]) => `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(f).replace(/%20/g, "+")}:wght@${w}&display=swap">\n`))].join("");
// A paid brand font can have the bold in its name and the weight 400. Its fallback then needs its own weight.
const alone = font.heading.fallbackWeight && !isGoogle(font.heading.source) ? `.mb { --heading-weight: ${font.heading.fallbackWeight}; }\n` : "";
if (args.fonts && !links) warn("--fonts has no effect: no font has the source Google Fonts.");

// ---------- One page from blocks ----------
if (args.page) {
  const names = args.page.split(",").map((s) => s.trim()).filter(Boolean);
  const bad = names.filter((n) => !blocks[n]);
  if (bad.length || !names.length) fail(`Unknown block: ${bad.join(", ") || "(none)"}. Blocks: ${Object.keys(blocks).join(", ")}.`);
  const heroes = names.filter((n) => n.startsWith("hero")).length;
  if (heroes !== 1) warn(`The page has ${heroes} hero blocks. A page needs one, because the H1 is in it.`);
  if (existsSync(args.out)) fail(`${args.out} exists. Give a different name, or ask the user before you delete the file.`);
  const main = names.filter((n) => n !== "header" && n !== "footer").map((n) => blocks[n].make(uri)).join("\n\n");
  writeFileSync(args.out, doc(N("offer | company"), [names.includes("header") ? blocks.header.make(uri) : "", `<main>\n${main}\n</main>`, names.includes("footer") ? blocks.footer.make(uri) : ""].filter(Boolean).join("\n\n"), { robots: !args.index, extra: alone, links: args.fonts ? links : "" }));
  if (!args.fonts && (font.body.family || font.heading.family)) warn("The page does not load the brand font. See \"Fonts\" in blocks-and-assets.md.");
  summary.written.push(args.out);
  done();
}

// ---------- Files ----------
mkdirSync(join(dir, "blocks"), { recursive: true });
const put = (rel, text) => { writeFileSync(join(dir, rel), text); summary.written.push(rel); };
put("tokens.css", css);
for (const [name, b] of Object.entries(blocks)) put(`blocks/${name}.html`, `<!-- Block: ${name}. ${b.job} It needs tokens.css. Replace each [NEEDED: ...]. -->\n${b.make((a) => `../${a.rel}`)}\n`);

const start = ["hero", "reasons", "steps", "faq", "last-call"];
put("start-page.html", doc(N("offer | company"), `<!-- How to use this file:
1. Copy it. The script writes this file again, but not your copy.
2. Add, remove or move blocks between <main> and </main>. All blocks are in blocks/. In a block, change "../assets/" to "assets/".
3. Replace each [NEEDED: ...]. Delete a line that has no true fact.
4. Remove the line with "noindex" only for a page that search engines must show.
5. The fonts: see "Fonts" in style.md. -->
${blocks.header.make((a) => a.rel)}

<main>
${start.map((n) => blocks[n].make((a) => a.rel)).join("\n\n")}
</main>

${blocks.footer.make((a) => a.rel)}`, { extra: alone }));

// Preview: the style on one page, for the user. It loads the fonts from Google Fonts when `source` says so.
// The blocks, tokens.css and the pages of --page never load a file from another server.
// `labels` in tokens.json can translate the headings. `samples` gives example texts, only for this preview.
const L = { title: "Brand style", colors: "Colors", type: "Fonts", logo: "Logo", buttons: "Buttons", contrast: "Easy to read?", blocks: "Page blocks", derived: "calculated", yes: "yes", no: "too low", sample: "The quick brown fox jumps over the lazy dog 0123456789", button: "Button", heading: "Headline", body: "Body text", system_font: "system font", font_missing: "The page shows this font only when it is installed on this computer.", rules: "Rules", ...(t.labels || {}) };
const names = { brand: "brand", "on-brand": "on-brand", band: "band", accent: "accent", link: "link", text: "text", heading: "heading", soft: "soft", line: "line", back: "back", panel: "panel", error: "error" };
const ink = (h) => (lum(h) > 0.179 ? "#000000" : "#ffffff");
const head = (s) => `<h2 class="pv-h">${esc(s)}</h2>`;
const fontRow = (k, label) => `<div><p class="mb-soft mb-small">${esc(label)} · ${esc(font[k].family || L.system_font)} ${font[k].weight}${font[k].source ? ` · ${esc(font[k].source)}` : ""}</p><p style="font:${font[k].weight} ${k === "heading" ? px(h2) : px(base)}/1.35 var(--font${k === "heading" ? "-heading" : ""});max-width:none">${esc(L.sample)}</p></div>`;
const rules = Array.isArray(t.rules) ? t.rules : [];
const preview = `<section class="mb"><div class="mb-wrap">
<h1>${esc(L.title)}: ${esc(brandName)}</h1>
${head(L.logo)}
<div class="pv-logos"><div style="background:${col.back}">${logoTag((a) => a.rel)}</div>${logoDark ? `<div style="background:${lum(col.text) < 0.179 ? col.text : "#111111"}">${logoTag((a) => a.rel, logoDark)}</div>` : ""}</div>
${head(L.colors)}
<div class="pv-colors">${Object.keys(names).map((k) => `<div style="background:${col[k]};color:${ink(col[k])}"><strong>${esc((L.color_names || {})[k] || names[k])}</strong><br><bdi dir="ltr">${col[k]}</bdi>${derived.includes(k) ? `<br><small>${esc(L.derived)}</small>` : ""}</div>`).join("")}</div>
${head(L.contrast)}
<div class="mb-scroll"><table>${pairs.map((p) => `<tr><td><span class="pv-s" style="color:${p.text};background:${p.back}">Aa</span></td><td>${esc((L.pairs || {})[p.name] || p.name)}</td><td><bdi dir="ltr">${p.text} / ${p.back}</bdi></td><td>${p.ratio}:1</td><td>${esc(p.ok ? L.yes : L.no)}</td></tr>`).join("")}</table></div>
${head(L.type)}
${fontRow("heading", L.heading)}${fontRow("body", L.body)}${Object.values(font).some((f) => f.family && !isGoogle(f.source)) ? `<p class="mb-soft mb-small">${esc(L.font_missing)}</p>` : ""}
${head(L.buttons)}
<div class="mb-actions"><a class="mb-button" href="#">${esc(L.button)}</a><a class="mb-button mb-button-2" href="#">${esc(L.button)}</a></div>
${rules.length ? head(L.rules) + `<ul>${rules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
${head(L.blocks)}
</div></section>
${Object.entries(blocks).map(([n, b]) => `<p class="pv-name">${n}</p>\n${b.make((a) => a.rel).replace(/<img (?!class="mb-logo")[^>]*>/g, '<div class="pv-img"></div>').replace(/<h1>/g, '<h1 class="pv-h1">').replace(/href="\[NEEDED[^"]*"/g, 'href="#"').replace(/action="[^"]*" method="post"/g, 'onsubmit="return false"').replace(/\[NEEDED: ([^\]]*)\]/g, (m, k) => (t.samples && t.samples[k] ? esc(t.samples[k]) : m))}`).join("\n")}`;
const extra = `.pv-h { margin-top: 3rem !important; }
.pv-logos { display: flex; flex-wrap: wrap; gap: 1rem; } .pv-logos > div { padding: 1.75rem 2rem; border: 1px solid ${col.line}; border-radius: ${radius}px; }
.pv-colors { display: grid; grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr)); gap: .75rem; } .pv-colors > div { min-height: 7rem; padding: .9rem; font-size: .9rem; border: 1px solid ${col.line}; border-radius: ${radius}px; }
.pv-s { padding: .25rem .6rem; font-weight: 700; } .pv-name { margin: 0; padding: .4rem 1.25rem; font: 600 .8rem/1.4 ui-monospace, Menlo, Consolas, monospace; color: #fff; background: #333; }
.pv-img { aspect-ratio: 4 / 3; border-radius: ${radius}px; background: linear-gradient(135deg, ${col.line}, ${col.panel}); }
`;
put("preview.html", doc(`${esc(L.title)}: ${esc(brandName)}`, preview, { extra: alone + extra, links }));
done();
