// Reads the visible style of a rendered page. It changes nothing and sends nothing.
// Open the page in a browser tool and run the text of this file there. The last line gives the result.
// It needs a real browser. The page check of DataForSEO cannot run it: `getComputedStyle` does not exist there
// (tested on 2026-12-31).
// Colors and fonts are the computed values, so the script finds the real style and not the theme defaults.
var meta = (function () {
  var cs = function (e) { return getComputedStyle(e); };
  var seen = function (e) { var r = e.getBoundingClientRect(), s = cs(e); return r.width > 0 && r.height > 0 && r.bottom + scrollY > 0 && r.right > 0 && r.left < innerWidth && s.visibility !== "hidden" && s.display !== "none"; };
  var clear = function (c) { return !c || c === "transparent" || /^(rgb|hsl)a\(.*,\s*0(\.0+)?\)$/.test(c) || /\/\s*0(\.0+)?%?\)$/.test(c); };
  // Each color form (rgb, oklch, oklab, color-mix) becomes hex. A see-through color keeps its share: "#6701e6 5%".
  var pen = document.createElement("canvas").getContext("2d", { willReadFrequently: true }), known = {};
  var hex = function (c) {
    if (clear(c)) return "none";
    if (known[c]) return known[c];
    pen.clearRect(0, 0, 1, 1); pen.fillStyle = "#000"; pen.fillStyle = c; pen.fillRect(0, 0, 1, 1);
    var d = pen.getImageData(0, 0, 1, 1).data, h = "#" + [d[0], d[1], d[2]].map(function (x) { return (x < 16 ? "0" : "") + x.toString(16); }).join("");
    return (known[c] = d[3] > 250 ? h : h + " " + Math.round(d[3] / 2.55) + "%");
  };
  var round = function (v) { return parseFloat(v) > 999 ? "pill" : v; };
  var text = function (e) { return (e.innerText || e.value || "").trim().replace(/\s+/g, " ").slice(0, 40); };
  var add = function (m, k, n) { if (k) m[k] = (m[k] || 0) + n; };
  var top = function (m, n) { return Object.keys(m).sort(function (a, b) { return m[b] - m[a]; }).slice(0, n).map(function (k) { return k + " | " + Math.round(m[k]); }); };
  var type = function (q) {
    var e = typeof q === "string" ? Array.prototype.filter.call(document.querySelectorAll(q), seen)[0] : q;
    if (!e) return null;
    var s = cs(e);
    return { tag: e.tagName.toLowerCase(), font: s.fontFamily, size: s.fontSize, weight: s.fontWeight, line: s.lineHeight, spacing: s.letterSpacing, transform: s.textTransform, color: hex(s.color), text: text(e) };
  };
  // The first <p> of a page is often an announcement bar. The longest one is body text.
  var longest = function (q) { return Array.prototype.filter.call(document.querySelectorAll(q), seen).sort(function (a, b) { return b.innerText.trim().length - a.innerText.trim().length; })[0]; };
  var largest = null, largestSize = 0, backs = {}, inks = {}, buttons = {}, all = document.querySelectorAll("body *"), max = Math.min(all.length, 2500);
  for (var i = 0; i < max; i++) {
    var e = all[i];
    if (!seen(e)) continue;
    var s = cs(e), r = e.getBoundingClientRect();
    if (!clear(s.backgroundColor)) add(backs, hex(s.backgroundColor), Math.min(r.width * r.height, 4e6) / 1000);
    for (var c = e.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && c.nodeValue.trim()) {
      add(inks, hex(s.color), c.nodeValue.trim().length);
      // The largest text can be a quote or a price, and the H1 can be small. So the result has both.
      if (c.nodeValue.trim().length > 12 && parseFloat(s.fontSize) > largestSize) { largestSize = parseFloat(s.fontSize); largest = e; }
      break;
    }
    var tag = e.tagName, cl = String(e.className && e.className.baseVal === undefined ? e.className : "");
    if ((tag === "BUTTON" || tag === "A" || (tag === "INPUT" && /submit|button/.test(e.type))) && r.height >= 28 && r.height <= 90 && r.width >= 60 && r.width <= 520 && text(e)) {
      var line = parseFloat(s.borderTopWidth) > 0 && !clear(s.borderTopColor);
      var image = s.backgroundImage.indexOf("gradient") !== -1 ? s.backgroundImage.replace(/(rgba?|oklch|oklab|color|hsla?|lab|lch)\([^()]*\)/g, hex).slice(0, 160) : "";
      if (!clear(s.backgroundColor) || image || line || /btn|button|cta/i.test(cl)) {
        var k = ["back " + (image || hex(s.backgroundColor)), "text " + hex(s.color), line ? "border " + s.borderTopWidth + " " + hex(s.borderTopColor) : "no border", "radius " + round(s.borderRadius), "weight " + s.fontWeight, s.textTransform].join(" ; ");
        if (!buttons[k]) buttons[k] = { count: 0, text: text(e), padding: s.padding };
        buttons[k].count++;
      }
    }
  }
  var logos = [], q = "header img, header svg, nav img, nav svg, [class*=logo] img, img[class*=logo], img[alt*=logo i], img[src*=logo i], a[href='/'] img, a[href='/'] svg";
  Array.prototype.forEach.call(document.querySelectorAll(q), function (e) {
    if (!seen(e) || logos.length >= 6) return;
    var r = e.getBoundingClientRect(), a = e.closest("a");
    logos.push({ kind: e.tagName.toLowerCase(), src: e.currentSrc || e.src || "", alt: e.alt || "", width: Math.round(r.width), height: Math.round(r.height), top: Math.round(r.top), home: !!a && new URL(a.href, location.href).pathname.split("/").filter(Boolean).length < 2 });
  });
  Array.prototype.forEach.call(document.querySelectorAll("header a, nav a, a[href='/'], [class*=logo]"), function (e) {
    var m = /url\(["']?(.*?)["']?\)/.exec(cs(e).backgroundImage), r = e.getBoundingClientRect(), a = e.closest("a");
    if (!m || !seen(e) || logos.length >= 9) return;
    logos.push({ kind: "background", src: m[1].slice(0, 300), alt: "", width: Math.round(r.width), height: Math.round(r.height), top: Math.round(r.top), home: !!a && new URL(a.href, location.href).pathname.split("/").filter(Boolean).length < 2 });
  });
  var root = {}, rs = cs(document.documentElement);
  try {
    Array.prototype.forEach.call(document.styleSheets, function (sheet) {
      var rules; try { rules = sheet.cssRules; } catch (x) { return; }
      Array.prototype.forEach.call(rules || [], function (rule) {
        if (!rule.style || !/^(:root|html|body)/.test(rule.selectorText || "")) return;
        Array.prototype.forEach.call(rule.style, function (p) {
          if (/^--/.test(p) && /primary|brand|accent|secondary/i.test(p) && Object.keys(root).length < 25) root[p] = rs.getPropertyValue(p).trim() || rule.style.getPropertyValue(p).trim();
        });
      });
    });
  } catch (x) {}
  // The most frequent box style. Tabs, pictures and buttons are not cards.
  var boxes = {};
  for (var j = 0; j < max; j++) {
    var x = all[j], xr = x.getBoundingClientRect();
    if (xr.width < 200 || xr.width > 620 || xr.height < 120 || /^(IMG|PICTURE|VIDEO|SVG|A|BUTTON|IFRAME)$/i.test(x.tagName) || x.closest("nav,header,footer") || !seen(x)) continue;
    var xs = cs(x), edge = parseFloat(xs.borderTopWidth) > 0 && !clear(xs.borderTopColor);
    if (xs.boxShadow === "none" && !edge && (clear(xs.backgroundColor) || !(parseFloat(xs.borderRadius) > 0))) continue;
    add(boxes, "radius " + round(xs.borderRadius) + " ; shadow " + xs.boxShadow.slice(0, 120) + " ; " + (edge ? "border " + xs.borderTopWidth + " " + hex(xs.borderTopColor) : "no border") + " ; back " + hex(xs.backgroundColor), 1);
  }
  // The sections. Without <main> and <section>, go up from the H1 to a parent with 3 or more large parts.
  var big = function (e) { return Array.prototype.filter.call(e.children, function (y) { var q = y.getBoundingClientRect(); return q.height > 100 && q.width > innerWidth * 0.6 && seen(y); }); };
  var parts = Array.prototype.filter.call(document.querySelectorAll("main > *, main section, body > section"), seen);
  if (parts.length < 3) { var node = document.querySelector("h1"); while (node && node !== document.body && big(node).length < 3) node = node.parentElement; if (node && big(node).length > parts.length) parts = big(node); }
  var theme = document.querySelector("meta[name=theme-color]"), icon = document.querySelector("link[rel~=icon]"), touch = document.querySelector("link[rel=apple-touch-icon]");
  return {
    url: location.href, lang: document.documentElement.lang, dir: cs(document.body).direction, page_back: hex(cs(document.body).backgroundColor),
    type: { body: type(longest("main p, article p") || longest("p") || document.body), largest: type(largest), h1: type("h1"), h2: type("h2"), h3: type("h3"), menu: type("header a, nav a") },
    backs: top(backs, 10), inks: top(inks, 8),
    buttons: Object.keys(buttons).sort(function (a, b) { return buttons[b].count - buttons[a].count; }).slice(0, 8).map(function (k) { return { style: k, count: buttons[k].count, text: buttons[k].text, padding: buttons[k].padding }; }),
    cards: top(boxes, 4),
    logos: logos, theme_color: theme ? theme.content : "", icon: icon ? icon.href : "", touch_icon: touch ? touch.href : "",
    variables: root, fonts_loaded: Array.from(document.fonts || []).filter(function (f) { return f.status === "loaded"; }).map(function (f) { return f.family + " " + f.weight; }).slice(0, 12),
    sections: parts.slice(0, 25).map(function (e) { var h = e.querySelector("h1,h2,h3"), k = typeof e.className === "string" ? e.className.trim().split(/\s+/)[0] : ""; return (h ? text(h) : "(no heading)") + " | " + e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + (k ? "." + k : "") + " | " + Math.round(e.getBoundingClientRect().height); })
  };
})();
meta;
