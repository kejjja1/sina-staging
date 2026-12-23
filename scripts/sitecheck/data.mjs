// Data checks on the BUILT data (data/manifest.json, its core file and the subject packs).
// Usage: node scripts/sitecheck/data.mjs [--max N] [--json]
//   --max N   examples printed per rule (default 8). The full list always goes to scripts/sitecheck/out/data-report.json
//             and scripts/sitecheck/out/data-report.txt.
// Three levels:
//   hard   breaks the site or shows a student wrong data (bad answer key, missing file, dead link). Exit code 1.
//   warn   content rules (per-option notes, parentheses in options, http links, PDF links, orphans).
//   style  wording rules (semicolons, em and en dashes) over every text a student can see.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const OUT = path.join(ROOT, "scripts/sitecheck/out");
const args = process.argv.slice(2);
const MAX = args.includes("--max") ? +args[args.indexOf("--max") + 1] : 8;
const t0 = Date.now();

const rd = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), "utf8"));
const M = rd("data/manifest.json");
const S = rd(M.core.f);
const L = {}, HL = {}, packOf = {};
for (const [sid, p] of Object.entries(M.packs)) {
  const d = rd(p.f);
  for (const [id, lec] of Object.entries(d.lectures || {})) { L[id] = lec; packOf[id] = sid; }
  Object.assign(HL, d.hl || {});
}
Object.assign(HL, S.hl || {});

/* ---------- findings ---------- */
const RULES = {};   // rule -> { level, items: [{id, msg}] }
function add(level, rule, id, msg) { (RULES[rule] = RULES[rule] || { level, items: [] }).items.push({ id, msg: msg || "" }); }
const hard = (r, id, m) => add("hard", r, id, m), warn = (r, id, m) => add("warn", r, id, m), style = (r, id, m) => add("style", r, id, m);

const exists = (rel) => { try { return fs.statSync(path.join(ROOT, decodeURIComponent(rel.split(/[?#]/)[0]))).isFile(); } catch (e) { return false; } };
const isLocal = (s) => typeof s === "string" && s && !/^(https?:|data:|blob:|\/\/|#|mailto:)/i.test(s);
const short = (s, n = 90) => { s = String(s == null ? "" : s).replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1) + "…" : s; };

/* the app's question key (js/app.js qKey), with aliases */
function qKey(q) { const t = (q.q || "") + "|" + (q.options || []).join("|"); let h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; const k = h.toString(36); return (S.qAlias && S.qAlias[k]) || k; }

/* ---------- every question the site can show ---------- */
const Q = [];   // { id, q, kind }
const subjIds = new Set((S.subjects || []).map((s) => s.id));
for (const [lid, lec] of Object.entries(L)) {
  (lec.mcqs || []).forEach((q, i) => Q.push({ id: q._sk ? "stepq " + q._sk : q.occ ? "atlas-tile " + lid + " q" + (i + 1) : "lecture " + lid + " q" + (i + 1), q, kind: q._sk ? "stepq" : "lecture" }));
  (lec.picMcqs || []).forEach((q, i) => Q.push({ id: "lecture " + lid + " picture-q" + (i + 1), q, kind: "picture" }));
}
for (const [lid, arr] of Object.entries(S.repeatByLec || {})) (arr || []).forEach((q, i) => Q.push({ id: "repeat " + lid + " q" + (i + 1), q, kind: "repeat" }));
(S.papers || []).forEach((p) => (p.questions || (S.paperQs || {})[p.id] || []).forEach((q, i) => Q.push({ id: "paper " + p.id + " q" + (i + 1), q, kind: "paper" })));
(S.vbank || []).forEach((c) => (c.qs || []).forEach((q, i) => Q.push({ id: "case " + c.id + ((c.qs || []).length > 1 ? " q" + (i + 1) : ""), q, kind: "case" })));
(S.cases || []).forEach((c) => (c.qs || []).forEach((q, i) => Q.push({ id: "old-case " + c.id + " q" + (i + 1), q, kind: "oldcase" })));
/* follow-up questions hang off a main question */
Q.slice().forEach((e) => {
  const q = e.q;
  if (q.follow && q.follow.options) Q.push({ id: e.id + " follow-up", q: q.follow, kind: "follow" });
  const fu = q.followUps || (q.follow && !q.follow.options ? q.follow : null);
  if (fu && typeof fu === "object") Object.entries(fu).forEach(([k, arr]) => [].concat(arr || []).forEach((x, j) => Q.push({ id: e.id + " drill " + k + "." + (j + 1), q: x, kind: "follow" })));
});

const PAREN = /[()]/;
for (const { id, q, kind } of Q) {
  if (!q || typeof q !== "object") { hard("question-shape", id, "not an object"); continue; }
  if (!String(q.q || "").trim()) hard("question-empty", id, "no question text");
  const o = q.options;
  if (!Array.isArray(o) || o.length < 2) { hard("options-missing", id, "fewer than 2 options"); continue; }
  o.forEach((x, n) => { if (typeof x !== "string" || !x.trim()) hard("option-empty", id, "option " + "ABCDEFGH"[n] + " is empty"); });
  const seen = {}, seenCI = {};
  o.forEach((x, n) => {
    const k = String(x).trim().replace(/\s+/g, " "), ki = k.toLowerCase();
    if (seen[k] != null) hard("option-duplicate", id, "options " + "ABCDEFGH"[seen[k]] + " and " + "ABCDEFGH"[n] + ": " + short(x, 50));
    else if (seenCI[ki] != null) warn("option-differs-only-in-case", id, "options " + "ABCDEFGH"[seenCI[ki]] + " and " + "ABCDEFGH"[n] + ": " + short(x, 50));
    seen[k] = seen[k] != null ? seen[k] : n; seenCI[ki] = seenCI[ki] != null ? seenCI[ki] : n;
  });
  const ok = (a) => Number.isInteger(a) && a >= 0 && a < o.length;
  let ans;
  if (q.answers !== undefined) {
    ans = q.answers;
    if (!Array.isArray(ans) || !ans.length) hard("answer-missing", id, "answers is empty");
    else {
      if (!ans.every(ok)) hard("answer-out-of-range", id, "answers " + JSON.stringify(ans) + " with " + o.length + " options");
      if (new Set(ans).size !== ans.length) hard("answer-duplicate", id, "answers " + JSON.stringify(ans));
    }
    if (q.answer !== undefined && Array.isArray(ans) && !ans.includes(q.answer)) hard("answer-conflict", id, "answer " + q.answer + " is not in answers " + JSON.stringify(ans));
  } else {
    if (!ok(q.answer)) hard(q.answer === undefined ? "answer-missing" : "answer-out-of-range", id, "answer " + JSON.stringify(q.answer) + " with " + o.length + " options");
    ans = [q.answer];
  }
  if (!Array.isArray(ans)) ans = [];
  /* multi-answer consistency */
  if (kind === "case" && ans.length > 1) hard("multi-in-single-mode", id, "the case bank takes one tap per case, but " + ans.length + " answers are right");
  if (q._fmt === "single" && ans.length > 1) hard("multi-in-single-mode", id, "marked single choice with " + ans.length + " right answers");
  if (q.multi === true && q.answers === undefined) warn("multi-without-answers", id, "multi:true but only answer is set");
  if (ans.length > 1 && q.multi !== true && kind !== "case") warn("multi-flag-missing", id, ans.length + " right answers but multi is not true");
  if (q.hint && /^1 or more/i.test(q.hint) && q.answers === undefined) warn("multi-hint-mismatch", id, "hint says several answers can be right, but the question has a single answer");
  if (ans.length === o.length && o.length > 1) warn("all-options-right", id, "every option is right");
  /* per-option notes */
  if (q.notes !== undefined) {
    if (!Array.isArray(q.notes) || q.notes.length !== o.length) hard("notes-length", id, "notes has " + (Array.isArray(q.notes) ? q.notes.length : typeof q.notes) + " entries for " + o.length + " options");
    else q.notes.forEach((nt, n) => { if (!String(nt || "").trim() && !ans.includes(n)) warn("note-missing-wrong-option", id, "no note for wrong option " + "ABCDEFGH"[n] + " (" + short(o[n], 40) + ")"); });
  } else if (kind !== "follow" && !q.occ) warn("notes-missing", id, "no per-option notes");
  if (!q.occ && kind !== "follow" && !String(q.why || "").trim() && !(q.notes && q.notes.some((x) => x))) warn("no-explanation", id, "no explanation and no notes");
  /* wording rules for options */
  o.forEach((x, n) => { if (typeof x === "string" && PAREN.test(x)) warn(kind === "paper" ? "option-parentheses-paper" : q.occ ? "option-parentheses-atlas" : "option-parentheses", id, "option " + "ABCDEFGH"[n] + ": " + short(x, 60)); });
  /* slides and pictures */
  if (q.slides !== undefined) {
    if (!Array.isArray(q.slides)) hard("slides-shape", id, "slides is not a list");
    else q.slides.forEach((s, n) => {
      if (!s || typeof s !== "object" || !s.src) return hard("slides-shape", id, "slide " + (n + 1) + " has no src");
      if (!exists(s.src)) hard("slide-file-missing", id, s.src);
      if (!s.lec) warn("slide-no-label", id, "slide " + s.src + " has no lecture name");
    });
  }
  [].concat(q.img || []).forEach((src) => { if (isLocal(src) && !exists(src)) hard("image-missing", id, src); });
  if (q.ansFig && q.ansFig.src && isLocal(q.ansFig.src) && !exists(q.ansFig.src)) hard("image-missing", id, q.ansFig.src);
  if (q.sign && !(S.signs || {})[q.sign]) hard("sign-unknown", id, "sign " + q.sign + " is not in signs");
  (q.links || []).forEach((l) => { if (typeof l === "string" && !L[l] && !M.lec[l]) hard("question-link-lecture-missing", id, "links to lecture " + l); });
}

/* question ids that are used twice in the same lecture (same key = the app treats them as one question) */
for (const [lid, lec] of Object.entries(L)) {
  const ks = {};
  (lec.mcqs || []).forEach((q, i) => { const k = qKey(q); if (ks[k] != null && !q.occ) warn("question-repeated-in-lecture", "lecture " + lid + " q" + (i + 1), "same text and options as q" + (ks[k] + 1)); else ks[k] = i; });
}

/* ---------- flashcards and lectures ---------- */
for (const [lid, lec] of Object.entries(L)) {
  const at = "lecture " + lid;
  if (!String(lec.title || "").trim()) hard("lecture-no-title", at);
  if (!subjIds.has(lec.subject)) hard("lecture-unknown-subject", at, "subject " + lec.subject);
  (lec.cards || []).forEach((c, i) => {
    const id = at + " card" + (i + 1) + (c && c.id ? " (" + c.id + ")" : "");
    if (!c || typeof c !== "object") return hard("card-shape", id);
    if (!String(c.front || "").trim()) hard("card-no-front", id);
    if (c.type === "cloze") { const ks = [...String(c.front || "").matchAll(/\{\{c(\d+)::/g)].map((m) => +m[1]); if (!ks.length) hard("cloze-no-blank", id); else if (c.k != null && !ks.includes(c.k)) hard("cloze-number-missing", id, "k=" + c.k); }
    else if (!String(c.back || "").trim() && !c.target) hard("card-no-back", id);
    [].concat(c.img || []).forEach((src) => { if (isLocal(src) && !exists(src)) hard("image-missing", id, src); });
  });
  const v = lec.visual;
  if (v) {
    (v.images || []).forEach((im, i) => { if (im && isLocal(im.src) && !exists(im.src)) hard("image-missing", at + " visual image " + (i + 1), im.src); });
    (v.models || []).forEach((im, i) => { if (im && isLocal(im.src) && !exists(im.src)) hard("image-missing", at + " visual model " + (i + 1), im.src); });
  }
  if (!(lec.summary || []).length) warn("lecture-no-summary", at);
  if ((lec.summary || []).length && !String(lec.verified || "").trim()) warn("lecture-no-check-date", at, "no verified date: the Summary footer leaves the date out");
  if (!(lec.mcqs || []).length) warn("lecture-no-questions", at);
}

/* subject groups vs lectures (both ways) */
const listed = {};
(S.subjects || []).forEach((s) => (s.groups || []).forEach((g) => (g.items || []).forEach((it) => {
  const at = "subject " + s.id + " / " + g.name;
  if (listed[it.id]) hard("lecture-listed-twice", "lecture " + it.id, "in " + listed[it.id] + " and " + at);
  listed[it.id] = at;
  if (!L[it.id]) (s.status === "live" ? hard : warn)("lecture-in-menu-not-built", "lecture " + it.id, at + (s.status === "live" ? "" : " (subject status " + s.status + ")"));
  else if (L[it.id].subject !== s.id) hard("lecture-in-wrong-subject", "lecture " + it.id, "listed in " + s.id + ", data says " + L[it.id].subject);
})));
for (const lid of Object.keys(L)) if (!listed[lid]) hard("lecture-not-in-any-menu", "lecture " + lid, "built but no subject group lists it, so students cannot reach it");
for (const [pid, subs] of Object.entries(M.programs)) subs.forEach((s) => { if (!M.packs[s]) hard("program-pack-missing", "program " + pid, "subject " + s + " has no pack"); });
for (const [lid, v] of Object.entries(M.lec)) if (!L[lid]) hard("manifest-lecture-missing", "lecture " + lid, "in manifest.lec but in no pack");

/* ---------- highlights, slide errors, step questions, case bank ---------- */
const byKey = new Map();
for (const e of Q) { const k = qKey(e.q); if (!byKey.has(k)) byKey.set(k, e); }
for (const [k, v] of Object.entries(HL)) {
  const e = byKey.get(k);
  if (!e) { hard("highlight-orphan", "highlight " + k, "belongs to no question (first slide " + Object.keys(v || {})[0] + ")"); continue; }
  const mine = new Set((e.q.slides || []).map((s) => s && s.src).concat([].concat(e.q.img || [])));
  for (const [src, boxes] of Object.entries(v || {})) {
    if (!exists(src)) hard("highlight-file-missing", "highlight " + k + " (" + e.id + ")", src);
    else if (!mine.has(src)) hard("highlight-slide-not-cited", "highlight " + k + " (" + e.id + ")", src + " is not one of the question's slides");
    (boxes || []).forEach((b, i) => { if (!(b && b[2] > 0 && b[3] > 0) || b[0] < -1 || b[1] < -1 || b[0] + b[2] > 101 || b[1] + b[3] > 101) hard("highlight-box-bad", "highlight " + k + " (" + e.id + ")", src + " box " + (i + 1) + " " + JSON.stringify(b)); });
  }
}
for (const src of Object.keys(S.slideErr || {})) if (!exists(src)) hard("slideErr-file-missing", "slideErr " + src, "no such file");
for (const k of Object.keys(S.slideNotes || {})) if (!L[k]) hard("slideNotes-lecture-missing", "slideNotes " + k, "no such lecture");
for (const [k, txt] of Object.entries(S.stepQ || {})) { const lid = k.split("|")[0]; if (!L[lid]) hard("stepq-lecture-missing", "stepq " + k, "lecture " + lid); }
for (const [k, v] of Object.entries(S.stepSlides || {})) {
  const lid = k.split("|")[0]; if (!L[lid]) hard("stepq-lecture-missing", "stepSlides " + k, "lecture " + lid);
  if (!Array.isArray(v) || !v.length) { hard("stepslides-shape", "stepSlides " + k); continue; }
  v.slice(1).forEach((n) => { const f = "files/slides/" + v[0] + "/" + (n < 10 ? "0" : "") + n + ".jpg"; if (!exists(f)) hard("slide-file-missing", "stepSlides " + k, f); });
}
const vbIds = {};
(S.vbank || []).forEach((c) => {
  const at = "case " + c.id;
  if (vbIds[c.id]) hard("case-id-duplicate", at); vbIds[c.id] = 1;
  if (!(c.lecs || []).length) hard("case-no-lecture", at);
  (c.lecs || []).forEach((l) => { if (!L[l]) hard("case-lecture-missing", at, "lecture " + l); });
  if (!subjIds.has(c.subject)) hard("case-unknown-subject", at, "subject " + c.subject);
  if (!String(c.stem || "").trim()) hard("case-no-stem", at);
  if (!String(c.title || "").trim()) warn("case-no-title", at);
  if (!c.teach && !(c.source && c.source.u)) warn("case-real-without-link", at, "not a teaching case, but no article link");
  if (c.teach && c.source) warn("case-teach-with-source", at, "teaching case that also carries a source");
  if (c.img && isLocal(c.img) && !exists(c.img)) hard("image-missing", at, c.img);
});
(S.cases || []).forEach((c) => (c.lecs || []).forEach((l) => { if (!L[l]) hard("case-lecture-missing", "old-case " + c.id, "lecture " + l); }));

/* other references to lectures */
const lecRef = (where, lid) => { if (!L[lid] && !M.lec[lid]) hard("lecture-reference-missing", where, "lecture " + lid); };
(S.midterms || []).forEach((m) => (m.groups || []).forEach((g) => (g.items || []).forEach((l) => lecRef("midterm " + m.id, l))));
Object.entries(S.paperLec || {}).forEach(([k, l]) => lecRef("paperLec " + k, l));
Object.keys(S.repeatByLec || {}).forEach((l) => lecRef("repeatByLec", l));
Object.keys(S.midOff || {}).forEach((l) => lecRef("midOff", l));
(S.offExam || []).forEach((l) => lecRef("offExam", l));
Object.keys(S.photos || {}).forEach((l) => lecRef("photos", l));
Object.entries(S.photos || {}).forEach(([l, ph]) => { if (ph && ph.src && !exists(ph.src)) hard("image-missing", "photos " + l, ph.src); });
Object.entries(S.occl || {}).forEach(([k, f]) => {
  if (f.src && !exists(f.src)) hard("image-missing", "occl " + k, f.src);
  (f.lecs || []).forEach((l) => lecRef("occl " + k, l));
  Object.values(f.lecMap || {}).forEach((l) => lecRef("occl " + k + " lecMap", l));
});
(S.papers || []).forEach((p) => { if (!subjIds.has(p.subject) && !(S.otherPaperGroups || {})[p.subject]) warn("paper-unknown-subject", "paper " + p.id, "subject " + p.subject + " (shown under Other papers only if a group names it)"); });
const pIds = {}; (S.papers || []).forEach((p) => { if (pIds[p.id]) hard("paper-id-duplicate", "paper " + p.id); pIds[p.id] = 1; });

/* ---------- walk every string: files, links, wording ---------- */
const SKIP_TEXT_KEYS = new Set(["id", "src", "url", "u", "link", "href", "f", "img", "shape", "base", "d", "path", "svg", "sourceUrl", "sourcePdf", "file", "style", "styleNote", "examProfile", "clipSuggestions", "api", "vapid", "_sk", "pts", "target", "lec", "domain", "papersFolder", "papersFolders", "keyBy", "qAlias", "paperLec", "paperKeyBy", "midOff", "stepSlides", "repeatSeen", "hl", "occ", "parts", "sel", "icon", "kind", "t0"]);
const NOT_SHOWN_TOP = new Set(["qAlias", "paperLec", "paperKeyBy", "repeatSeen", "midOff", "stepSlides", "reasonKeys", "m3d"]);
const FILE_RE = /(?:^|["'(\s=])((?:files|icons|fonts|img|images|css|js|data)\/[^"'()\s<>]+?\.(?:jpe?g|png|webp|svg|gif|pdf|mp4|webm|mp3|json|glb|gltf|apkg|pptx?|docx?))(?=$|["')\s<>?#])/gi;
const URL_RE = /https?:\/\/[^\s"'<>)\]]+/g;
const HASH_RE = /(?:href=["']|^|\s)(#\/[^\s"'<>)]*)/g;
const ext = new Map();   // url -> first place seen
const hashLinks = [];    // { link, where }
const fileSeen = new Set();
const textTotals = { semicolon: 0, dash: 0 };

function plain(s) { return s.replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]*>/g, " ").replace(/&[#a-zA-Z0-9]+;/g, " ").replace(/https?:\/\/\S+/g, " "); }
function whereOf(pathArr) {
  /* readable id from the walk path: lecture <id> mcqs[3].notes[1] -> lecture <id> q4 notes */
  return pathArr.join(".").replace(/\.(\d+)(?=\.|$)/g, "[$1]");
}
function walk(o, p, top, visible) {
  if (typeof o === "string") {
    const key = p[p.length - 1];
    let m;
    FILE_RE.lastIndex = 0;
    while ((m = FILE_RE.exec(o))) { const f = m[1]; if (fileSeen.has(f + "|" + whereOf(p))) continue; fileSeen.add(f + "|" + whereOf(p)); if (!exists(f)) hard("file-missing", whereOf(p), f); }
    if (typeof key === "string" && /^(src|img)$/.test(key) && isLocal(o) && /\.[a-z0-9]{2,5}$/i.test(o) && !exists(o) && !/^files\//.test(o)) hard("file-missing", whereOf(p), o);
    URL_RE.lastIndex = 0;
    while ((m = URL_RE.exec(o))) { const u = m[0].replace(/[.,;:]+$/, ""); if (!ext.has(u)) ext.set(u, whereOf(p)); }
    HASH_RE.lastIndex = 0;
    while ((m = HASH_RE.exec(o))) hashLinks.push({ link: m[1].replace(/[.,;:]+$/, ""), where: whereOf(p) });
    if (visible && !SKIP_TEXT_KEYS.has(key) && !/^https?:/.test(o)) {
      const t = plain(o);
      if (t.includes(";")) { textTotals.semicolon++; style("text-semicolon", whereOf(p), short(t.slice(Math.max(0, t.indexOf(";") - 50), t.indexOf(";") + 30), 90)); }
      const dm = /[\u2013\u2014]/.exec(t);
      if (dm) { textTotals.dash++; const between = /\d\s*[\u2013]\s*\d/.test(t); style(between ? "text-en-dash-in-range" : dm[0] === "\u2014" ? "text-em-dash" : "text-en-dash", whereOf(p), short(t.slice(Math.max(0, dm.index - 40), dm.index + 30), 80)); }
    }
    return;
  }
  if (Array.isArray(o)) { o.forEach((x, i) => walk(x, p.concat(x && typeof x === "object" && !Array.isArray(x) && typeof x.id === "string" ? x.id : i), top, visible)); return; }
  if (o && typeof o === "object") for (const k of Object.keys(o)) walk(o[k], p.concat(k), top, visible && !SKIP_TEXT_KEYS.has(k));
}
for (const k of Object.keys(S)) walk(S[k], [k], k, !NOT_SHOWN_TOP.has(k) && typeof S[k] !== "string");
for (const [lid, lec] of Object.entries(L)) walk(lec, ["lecture " + lid], "lecture", true);

/* source links: https, not a PDF */
function srcLink(where, u) {
  if (!u || typeof u !== "string") return;
  if (!/^https?:\/\//.test(u)) { if (!isLocal(u)) return; return; }
  if (/^http:\/\//.test(u)) warn("source-link-not-https", where, u);
  if (/\.pdf($|[?#])/i.test(u)) warn("source-link-pdf", where, u);
}
for (const { id, q } of Q) { (q.refs || []).forEach((r) => srcLink(id + " refs", r && (r.u || r.url))); (q.sources || []).forEach((r) => srcLink(id + " sources", r && (r.url || r.u))); }
for (const [lid, lec] of Object.entries(L)) {
  (lec.sources || []).forEach((r) => srcLink("lecture " + lid + " sources", r && r.url));
  (lec.resources || []).forEach((r) => srcLink("lecture " + lid + " resources", r && r.url));
  (lec.deeper || []).forEach((d, i) => { const re = /href=["']([^"']+)["']/g; let m; while ((m = re.exec(d.html || ""))) srcLink("lecture " + lid + " deeper " + (i + 1), m[1]); });
}
(S.vbank || []).forEach((c) => c.source && srcLink("case " + c.id + " source", c.source.u));
(S.cases || []).forEach((c) => c.source && srcLink("old-case " + c.id + " source", c.source.u || c.source.url));
Object.entries(S.slideNotes || {}).forEach(([l, arr]) => (arr || []).forEach((n) => (n.refs || []).forEach((r) => srcLink("slideNotes " + l, r.url || r.u))));
for (const [u, w] of ext) if (/^http:\/\//.test(u) && !/^http:\/\/(localhost|127\.)/.test(u)) warn("link-not-https", w, u);

/* internal #/ links: must point at a route the app knows */
const appJs = fs.readFileSync(path.join(ROOT, "js/app.js"), "utf8");
const routeFn = /function route\(\) \{([\s\S]*?)\n  \}/.exec(appJs);
const ROUTES = new Set([""]);
if (routeFn) { const re = /parts\[0\] === "([a-z0-9-]+)"/g; let m; while ((m = re.exec(routeFn[1]))) ROUTES.add(m[1]); }
const subjOk = (id) => (S.subjects || []).some((s) => s.id === id && s.groups);
function routeOk(h) {
  const parts = h.replace(/^#\/?/, "").split(/[?]/)[0].split("/").filter(Boolean);
  if (!parts.length) return "";
  if (!ROUTES.has(parts[0])) return "unknown route #/" + parts[0];
  if (parts[0] === "lecture" && !M.lec[parts[1]]) return "no lecture " + parts[1];
  if ((parts[0] === "subject" || parts[0] === "practice") && parts[1] && !subjOk(parts[1])) return "no subject " + parts[1];
  if (parts[0] === "subject" && parts[3] && !M.lec[parts[3]] && !/^(midterm|g\d+)$/.test(parts[3])) return "no lecture " + parts[3];
  if (parts[0] === "paper" && !(S.papers || []).some((p) => p.id === parts[1])) return "no paper " + parts[1];
  if (parts[0] === "find" && parts[2] && !M.lec[parts[2]]) return "no lecture " + parts[2];
  if (parts[0] === "midterm" && parts[1] && !(S.midterms || []).some((m) => m.id === parts[1])) return "no midterm " + parts[1] + " in the built-in list (may still come from the Sheet)";
  return "";
}
const hashSeen = new Set();
for (const { link, where } of hashLinks) { const why = routeOk(link); if (why && !hashSeen.has(link + where)) { hashSeen.add(link + where); (/midterm/.test(why) ? warn : hard)("internal-link-broken", where, link + ": " + why); } }

/* ---------- report ---------- */
fs.mkdirSync(OUT, { recursive: true });
const levels = { hard: 0, warn: 0, style: 0 };
const rows = Object.entries(RULES).sort((a, b) => ["hard", "warn", "style"].indexOf(a[1].level) - ["hard", "warn", "style"].indexOf(b[1].level) || b[1].items.length - a[1].items.length);
rows.forEach(([, r]) => (levels[r.level] += r.items.length));
const extList = [...ext.entries()].sort((a, b) => a[0].localeCompare(b[0]));
const domains = {}; extList.forEach(([u]) => { const d = u.split("/")[2]; domains[d] = (domains[d] || 0) + 1; });
fs.writeFileSync(path.join(OUT, "data-report.json"), JSON.stringify({ when: new Date().toISOString(), counts: levels, questions: Q.length, lectures: Object.keys(L).length, rules: RULES, internalLinks: [...new Set(hashLinks.map((x) => x.link))], externalLinks: extList.map(([u, w]) => ({ url: u, firstSeen: w })) }, null, 1));
let txt = "Sina data check, " + new Date().toISOString() + "\n" + Q.length + " questions, " + Object.keys(L).length + " lectures, " + (S.vbank || []).length + " cases, " + (S.papers || []).length + " papers\n\n";
rows.forEach(([rule, r]) => { txt += "[" + r.level.toUpperCase() + "] " + rule + " (" + r.items.length + ")\n" + r.items.map((x) => "  " + x.id + (x.msg ? "  ::  " + x.msg : "")).join("\n") + "\n\n"; });
txt += "External links (" + extList.length + ", not fetched)\n" + extList.map(([u, w]) => "  " + u + "  ::  " + w).join("\n") + "\n";
fs.writeFileSync(path.join(OUT, "data-report.txt"), txt);
fs.writeFileSync(path.join(OUT, "external-links.txt"), extList.map(([u, w]) => u + "\t" + w).join("\n") + "\n");

const pad = (s, n) => String(s).padEnd(n);
console.log("\nDATA CHECK  " + Q.length + " questions, " + Object.keys(L).length + " lectures, " + (S.vbank || []).length + " cases, " + (S.papers || []).length + " papers, " + Object.keys(HL).length + " highlights");
console.log(pad("level", 7) + pad("rule", 34) + "count  examples");
rows.forEach(([rule, r]) => {
  console.log(pad(r.level, 7) + pad(rule, 34) + pad(r.items.length, 7) + (r.items[0] ? short(r.items[0].id + (r.items[0].msg ? " :: " + r.items[0].msg : ""), 110) : ""));
  if (r.level === "hard") r.items.slice(1, MAX).forEach((x) => console.log(pad("", 48) + short(x.id + (x.msg ? " :: " + x.msg : ""), 110)));
});
console.log("external links: " + extList.length + " unique on " + Object.keys(domains).length + " domains (listed in out/external-links.txt, not fetched)");
console.log("local file references checked: " + new Set([...fileSeen].map((x) => x.split("|")[0])).size + " unique");
console.log("internal #/ links in data: " + new Set(hashLinks.map((x) => x.link)).size + " unique");
console.log("data: " + levels.hard + " hard, " + levels.warn + " warnings, " + levels.style + " wording notes  (" + ((Date.now() - t0) / 1000).toFixed(1) + " s). Full list: scripts/sitecheck/out/data-report.txt");
process.exitCode = levels.hard ? 1 : 0;
