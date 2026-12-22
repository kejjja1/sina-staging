/* Page checks run inside the browser by scripts/sitecheck/ui.py on every view.
   Returns { issues, links, h1, title, textLen }. Each issue: { c, lvl, sel, text, msg, mk }.
   mk is a data-sc attribute put on the element, so ui.py can outline it in a screenshot. */
(o) => {
  const W = document.documentElement.clientWidth, H = window.innerHeight, out = [];
  let n = 0;
  document.querySelectorAll("[data-sc]").forEach((e) => e.removeAttribute("data-sc"));
  const mark = (el) => { if (!el || !el.setAttribute) return null; const id = "i" + n++; el.setAttribute("data-sc", id); return id; };
  const cssPath = (el) => {
    const parts = [];
    for (let e = el, d = 0; e && e.nodeType === 1 && d < 4 && e !== document.body && e !== document.documentElement; e = e.parentElement, d++) {
      let s = e.tagName.toLowerCase();
      if (e.id && !/^\d/.test(e.id) && !/^(i\d+|q\d+|x\d+)$/.test(e.id)) { parts.unshift(s + "#" + e.id); break; }
      const cls = [...e.classList].filter((c) => !/^(on|open|is-|page-in|picked|correct|wrong|done|cur|show|active|sel|first|tick|low|hdr-|leaving|ready|fresh)/.test(c)).slice(0, 2);
      if (cls.length) s += "." + cls.join(".");
      if (e.getAttribute("data-k")) s += '[data-k="' + e.getAttribute("data-k") + '"]';
      parts.unshift(s);
    }
    return parts.join(" > ");
  };
  const txt = (el) => ((el.innerText || el.textContent || el.getAttribute("aria-label") || "") + "").replace(/\s+/g, " ").trim().slice(0, 60);
  /* the part of an element left visible by ancestors that clip their content (collapsed lists, scrollers) */
  const visRect = (el) => {
    const r = el.getBoundingClientRect();
    let L = r.left, T = r.top, R = r.right, B = r.bottom;
    for (let e = el.parentElement; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.overflowX !== "visible" || cs.overflowY !== "visible") {
        const q = e.getBoundingClientRect();
        if (cs.overflowX !== "visible") { L = Math.max(L, q.left); R = Math.min(R, q.right); }
        if (cs.overflowY !== "visible") { T = Math.max(T, q.top); B = Math.min(B, q.bottom); }
        if (R - L < 1 || B - T < 1) return null;
      }
      if (cs.position === "fixed") break;
    }
    return { left: L, top: T, right: R, bottom: B, width: R - L, height: B - T };
  };
  const shown = (el) => {
    if (!el.isConnected) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    if (el.closest('[aria-hidden="true"], .sr-only, .visually-hidden')) return false;
    if (!visRect(el)) return false;
    return true;
  };
  const onScreenX = (r) => r.right > 0 && r.left < W;
  const push = (c, lvl, el, msg) => out.push({ c, lvl, sel: el ? cssPath(el) : "", text: el ? txt(el) : "", msg: msg || "", mk: el ? mark(el) : null });
  const layer = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const p = getComputedStyle(e).position; if (p === "fixed" || p === "sticky") return e; } return null; };

  const CLICK = 'a[href], button, [role="button"], [role="tab"], [role="menuitem"], [role="menuitemradio"], [role="checkbox"], [role="switch"], [role="option"], input:not([type="hidden"]), select, textarea, summary';
  const clickables = [...document.querySelectorAll(CLICK)].filter((el) => shown(el) && onScreenX(el.getBoundingClientRect()));

  /* 1. the page scrolls sideways */
  const sw = document.documentElement.scrollWidth;
  if (sw > W + 1) push("page-horizontal-scroll", "hard", null, "page is " + sw + "px wide in a " + W + "px window");

  /* 2. elements sticking out of the window on the left or right (topmost only) */
  const flagged = new Set();
  const all = document.body.querySelectorAll("*");
  const scrollerOK = (el) => {
    for (let e = el.parentElement; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.overflowX !== "visible") { const r = e.getBoundingClientRect(); if (r.left >= -1 && r.right <= W + 1) return true; }
    }
    return false;
  };
  for (const el of all) {
    if (/^(SCRIPT|STYLE|svg|path|g|defs|BR|OPTION)$/i.test(el.tagName)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const out1 = (r.right > W + 1 && r.left < W - 1) || (r.left < -1 && r.right > 1);
    if (!out1 || !shown(el)) continue;
    if (el.parentElement && flagged.has(el.parentElement)) { flagged.add(el); continue; }
    if (scrollerOK(el)) continue;
    flagged.add(el);
    push("element-off-screen", "hard", el, "box " + Math.round(r.left) + " to " + Math.round(r.right) + "px in a " + W + "px window");
  }

  /* 3. text cut off by its own box */
  const INLINE = /^(SPAN|B|STRONG|I|EM|SMALL|SUB|SUP|A|CODE|MARK|ABBR|BR|U|S|Q|CITE|KBD|TIME)$/;
  for (const el of all) {
    if (/^(SCRIPT|STYLE|INPUT|TEXTAREA|SELECT|svg|OPTION)$/i.test(el.tagName)) continue;
    const own = [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim());
    const phrasing = !own && el.children.length && [...el.children].every((c) => INLINE.test(c.tagName)) && (el.innerText || "").trim();
    if (!own && !phrasing) continue;
    if (el.clientWidth < 4 || !shown(el)) continue;
    const cs = getComputedStyle(el);
    const clipX = cs.overflowX === "hidden" || cs.overflowX === "clip", clipY = cs.overflowY === "hidden" || cs.overflowY === "clip";
    if (cs.overflowX === "auto" || cs.overflowX === "scroll") continue;
    if (cs.textOverflow === "ellipsis" && el.scrollWidth > el.clientWidth + 1) { push("text-truncated", "warn", el, "shown with an ellipsis: " + el.scrollWidth + " > " + el.clientWidth + "px"); continue; }
    if (clipX && el.scrollWidth > el.clientWidth + 2) push("text-clipped", "hard", el, "text needs " + el.scrollWidth + "px, box is " + el.clientWidth + "px");
    else if (clipY && el.scrollHeight > el.clientHeight + 3 && cs.webkitLineClamp === "none" && el.clientHeight > 8) push("text-clipped-vertically", "warn", el, "text needs " + el.scrollHeight + "px high, box is " + el.clientHeight + "px");
  }

  /* 4. clickable things on top of each other (same layer), and clickables covered by something else */
  /* shapes inside an SVG diagram (orbit walls, regions) are not rectangles: their boxes overlap by design */
  const rects = clickables.filter((el) => !el.ownerSVGElement).map((el) => { const r = visRect(el); return { el, r, L: layer(el), x: r.left + scrollX, y: r.top + scrollY }; });
  /* an inline link that wraps onto two lines has a bounding box as wide as the paragraph: compare its line boxes instead */
  const boxes = (x) => getComputedStyle(x.el).display === "inline" ? [...x.el.getClientRects()].map((q) => ({ x: q.left + scrollX, y: q.top + scrollY, w: q.width, h: q.height })) : [{ x: x.x, y: x.y, w: x.r.width, h: x.r.height }];
  rects.forEach((x) => { x.b = boxes(x); });
  for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
    const a = rects[i], b = rects[j];
    if (a.L !== b.L || a.el.contains(b.el) || b.el.contains(a.el)) continue;
    if ((a.el.tagName === "LABEL" || b.el.tagName === "LABEL") || a.el.closest("label") === b.el.closest("label") && a.el.closest("label")) continue;
    let hit = null;
    for (const p of a.b) for (const q of b.b) {
      const w = Math.min(p.x + p.w, q.x + q.w) - Math.max(p.x, q.x), h = Math.min(p.y + p.h, q.y + q.h) - Math.max(p.y, q.y);
      if (w <= 2 || h <= 2) continue;
      const area = w * h, small = Math.min(p.w * p.h, q.w * q.h);
      if (area > 40 && area > 0.25 * small) { hit = [w, h]; break; }
    }
    if (hit) push("clickables-overlap", "hard", a.el, "overlaps " + cssPath(b.el) + ' "' + txt(b.el) + '" by ' + Math.round(hit[0]) + "x" + Math.round(hit[1]) + "px");
  }
  for (const { el, r, L } of rects) {
    if (r.top < 0 || r.bottom > H || r.width < 4 || r.height < 4) continue;
    const hit = document.elementFromPoint(Math.min(W - 1, Math.max(0, r.left + r.width / 2)), r.top + r.height / 2);
    if (!hit || el.contains(hit) || hit.contains(el)) continue;
    const lab = el.closest("label"); if (lab && lab.contains(hit)) continue;
    const hl = layer(hit);
    if (hl !== L && hl) continue;   /* scrolled under the sticky header or a toast */
    if (hit.closest("#boot, .toast, .upd-bar")) continue;
    push("click-covered", "hard", el, "its centre is covered by " + cssPath(hit) + (txt(hit) ? ' "' + txt(hit).slice(0, 30) + '"' : ""));
  }

  /* 5. names, tap sizes, empty headings, duplicate ids */
  const nameOf = (el) => {
    let s = el.getAttribute("aria-label") || el.getAttribute("title") || "";
    const lb = el.getAttribute("aria-labelledby"); if (!s && lb) s = lb.split(/\s+/).map((id) => { const x = document.getElementById(id); return x ? x.textContent : ""; }).join(" ");
    if (!s && el.labels && el.labels.length) s = [...el.labels].map((x) => x.textContent).join(" ");
    if (!s) s = (el.innerText || el.textContent || "");
    if (!s.trim()) { const im = el.querySelector("img[alt]"); if (im) s = im.alt; }
    if (!s.trim()) { const t = el.querySelector("svg title"); if (t) s = t.textContent; }
    if (!s.trim() && /^(INPUT|TEXTAREA)$/.test(el.tagName)) s = el.getAttribute("placeholder") || (/^(button|submit|reset)$/.test(el.type) ? el.value : "");
    return s.trim();
  };
  for (const el of [...document.querySelectorAll(CLICK)].filter(shown)) if (!nameOf(el)) push("no-accessible-name", "warn", el, el.tagName.toLowerCase() + " with no text, label or aria-label");
  if (o.phone) for (const { el, r } of rects) {
    let R = r;
    if (el.tagName === "INPUT" && /^(checkbox|radio)$/.test(el.type) && el.closest("label")) R = el.closest("label").getBoundingClientRect();
    if (el.tagName === "A" && getComputedStyle(el).display === "inline") { const p = el.parentElement; if (p && (p.innerText || "").trim().length > txt(el).length + 8) continue; }
    if (R.width < 32 || R.height < 32) push("tap-target-small", "warn", el, Math.round(R.width) + "x" + Math.round(R.height) + "px");
  }
  for (const h of document.querySelectorAll("h1,h2,h3,h4,h5,h6")) if (shown(h) && !h.textContent.trim() && !h.getAttribute("aria-label")) push("empty-heading", "warn", h, "");
  const ids = {}; for (const e of document.querySelectorAll("[id]")) { ids[e.id] = (ids[e.id] || 0) + 1; }
  for (const [id, c] of Object.entries(ids)) if (c > 1 && id) push("duplicate-id", "warn", document.getElementById(id), "id \"" + id + "\" is used " + c + " times");

  /* 6. broken local pictures */
  for (const im of document.images) {
    const src = im.currentSrc || im.src || "";
    if (!src.startsWith(location.origin)) continue;
    if (im.complete && im.naturalWidth === 0 && im.getAttribute("src")) push("image-broken", "hard", im, src.replace(location.origin + "/", ""));
  }

  /* 7. wrong data on screen: undefined, NaN, [object Object], raw markup */
  const body = document.body.innerText || "";
  /* find the visible element whose own text matches, so the screenshot can point at it */
  const findText = (re) => {
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let t = tw.nextNode(); t; t = tw.nextNode()) { if (re.test(t.textContent) && t.parentElement && shown(t.parentElement)) return t.parentElement; }
    return null;
  };
  const textRule = (c, lvl, re) => {
    const m = re.exec(body); if (!m) return;
    const snip = '"' + body.slice(Math.max(0, m.index - 45), m.index + 40).replace(/\s+/g, " ") + '"';
    push(c, lvl, findText(new RegExp(re.source, re.flags.replace("g", ""))), snip);
  };
  textRule("bad-text", "hard", /\bundefined\b|\bNaN\b|\[object \w+\]|\bInfinity\b/);
  textRule("raw-markup-visible", "hard", /\{\{c\d+::|<\/?(?:b|i|br|strong|em|sub|sup|p|span|div|li|ul)\b[^>\n]{0,40}>|&(?:amp|lt|gt|quot|nbsp|#\d+);/);
  textRule("null-on-screen", "warn", /(?:^|[\s:(])null(?:[,.)%]|\s*$)/m);   /* "null hypothesis", "almost null flow" are real words */

  /* 8. contrast of text against its background */
  if (o.contrast) {
    const rgb = (s) => { const m = /rgba?\(([^)]+)\)/.exec(s); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; };
    const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
    const rootBg = rgb(getComputedStyle(document.body).backgroundColor) || [255, 255, 255, 1];
    let nC = 0;
    for (const el of all) {
      if (nC > 25) break;
      if (![...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim().length > 1)) continue;
      if (!shown(el) || el.closest("button[disabled], [aria-disabled='true'], .wl-paper, svg, canvas, video, figure")) continue;
      const cs = getComputedStyle(el); let fg = rgb(cs.color); if (!fg) continue;
      let bg = null, img = false;
      for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.backgroundImage !== "none") { img = true; break; } const b = rgb(s.backgroundColor); if (b && b[3] > 0.6) { bg = b; break; } }
      if (img) continue; bg = bg || rootBg;
      if (fg[3] < 1) fg = [0, 1, 2].map((k) => fg[k] * fg[3] + bg[k] * (1 - fg[3]));
      const L1 = lum(fg), L2 = lum(bg), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      const big = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.6 && +cs.fontWeight >= 700);
      if (ratio < 1.5) push("text-nearly-invisible", "hard", el, "contrast " + ratio.toFixed(2) + ":1 (" + cs.color + " on rgb(" + bg.slice(0, 3).join(",") + "))");
      else if (ratio < (big ? 2.2 : 3)) { nC++; push("low-contrast", "warn", el, "contrast " + ratio.toFixed(2) + ":1 (" + cs.color + " on rgb(" + bg.slice(0, 3).join(",") + "))"); }
    }
  }

  const links = [...document.querySelectorAll('a[href^="#/"]')].map((a) => a.getAttribute("href"));
  const h1 = document.querySelector("#app h1");
  return { issues: out, links: [...new Set(links)], h1: h1 ? h1.textContent.trim() : "", title: document.title, textLen: ((document.getElementById("app") || {}).innerText || "").trim().length };
}
