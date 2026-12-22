/* Checks the green highlights on slides, and whether a question's slide backs its answer.
   Usage: node scripts/check-highlights.js              check everything, print a summary, write the report
          node scripts/check-highlights.js --fix        also tighten boxes that run wider or taller than the text under them
          node scripts/check-highlights.js --relink     also give highlights left behind by an edited question back to it
          node scripts/check-highlights.js --show <key> print one question's slides, boxes and the text under each box
   The first run reads every highlighted slide with tesseract (about an hour on two cores) and keeps the words and their
   positions in .cache/slide-ocr.json, so later runs only read new or changed slides.
   The report goes to .cache/highlight-report.json. Like build-repeats, its flags are for a person to read, not verdicts:
   a box over a diagram label that tesseract cannot read shows up as "no text under the box" even when it is right.

   What is flagged:
   - left behind: editing a question's wording or options changes its key, so its highlight no longer reaches it.
     --relink matches each such highlight to the question that now cites the same slide and has none of its own, using the
     words under the boxes against that question's stem, right answer and explanation. Only a clear winner is relinked;
     highlights that match nothing are dropped, and so are boxes on a slide the question no longer cites.
   - broken: a box outside the picture or with no size, a highlighted slide that is not one of the question's slides,
     a picture that does not exist, a highlight that belongs to no question. These are always errors.
   - loose box: the words under a box fill less than 60% of its width (or 50% of its height), or the box runs more than
     4% of the picture past its words on one side, so the green spills over
     the picture or onto the next column. --fix shrinks such a box to its words.
   - no text under the box: tesseract finds no word inside it.
   - off answer: none of the words under the boxes on a slide appear in the right answer or the explanation.
   - slide does not back: the whole slide shares no rare word with the right answer and the explanation. */
const fs = require("fs"), path = require("path"), cp = require("child_process"), os = require("os");
const ROOT = path.join(__dirname, ".."), DATA = path.join(ROOT, "js", "data");
const CACHE_DIR = path.join(ROOT, ".cache"), CACHE = path.join(CACHE_DIR, "slide-ocr.json"), REPORT = path.join(CACHE_DIR, "highlight-report.json");
const args = process.argv.slice(2), FIX = args.includes("--fix"), RELINK = args.includes("--relink"), SHOW = args.includes("--show") ? args[args.indexOf("--show") + 1] : null;

/* read the built data (run npm run build first): the questions and highlights exactly as the app receives them */
const M = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "manifest.json"), "utf8"));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, M.core.f), "utf8"));
S.lectures = S.lectures || {}; const HL = {};
Object.values(M.packs).forEach((f) => {
  const p = JSON.parse(fs.readFileSync(path.join(ROOT, f.f), "utf8"));
  Object.assign(S.lectures, p.lectures || {}); Object.assign(HL, p.hl || {});
});
Object.assign(HL, S.hl || {});
function qKey(q) { const t = (q.q || "") + "|" + (q.options || []).join("|"); let h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; const k = h.toString(36); return (S.qAlias && S.qAlias[k]) || k; }

/* every question that can carry slides: lecture banks, past papers, the case bank */
const Q = new Map();
function addQ(q, where) { if (!q || !q.options) return; const k = qKey(q); if (!Q.has(k)) Q.set(k, { q, where }); }
Object.keys(S.lectures || {}).forEach((id) => ["mcqs", "picMcqs"].forEach((f) => (S.lectures[id][f] || []).forEach((q) => addQ(q, "lecture " + id))));
(S.papers || []).forEach((p) => (p.questions || (S.paperQs && S.paperQs[p.id]) || []).forEach((q) => addQ(q, "paper " + p.id)));
(S.vbank || []).forEach((c) => (c.qs || []).forEach((q) => addQ(q, "case " + c.id)));
Object.keys(S.stepq || {}).forEach((id) => [].concat(S.stepq[id] || []).forEach((q) => addQ(q, "step " + id)));

/* ---------- OCR cache ---------- */
const cache = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, "utf8")) : {};
function stamp(src) { const st = fs.statSync(path.join(ROOT, src)); return "v2:" + st.size + ":" + Math.round(st.mtimeMs); }
function ocrOne(src) {
  return new Promise((res) => {
    cp.execFile("tesseract", [path.join(ROOT, src), "-", "tsv"], { maxBuffer: 1 << 24 }, (err, out) => {
      if (err) return res(null);
      let W = 0, H = 0; const words = [];
      out.split("\n").slice(1).forEach((l) => {
        const c = l.split("\t"); if (c.length < 12) return;
        if (c[0] === "1") { W = +c[8]; H = +c[9]; }
        const t = (c[11] || "").trim();
        if (c[0] === "5" && +c[10] >= 0 && /[A-Za-z0-9]/.test(t)) words.push([t, +c[6], +c[7], +c[8], +c[9], Math.round(+c[10])]);
      });
      /* positions as percentages of the picture, like the highlights */
      res({ s: stamp(src), w: W, h: H, words: words.map((x) => [x[0], r1(x[1] / W * 100), r1(x[2] / H * 100), r1(x[3] / W * 100), r1(x[4] / H * 100), x[5]]) });
    });
  });
}
const r1 = (x) => Math.round(x * 10) / 10;
async function ocrAll(srcs) {
  const todo = srcs.filter((s) => fs.existsSync(path.join(ROOT, s)) && (!cache[s] || cache[s].s !== stamp(s)));
  if (!todo.length) return;
  console.log("reading " + todo.length + " slides with tesseract (cached in .cache/slide-ocr.json)");
  let i = 0, done = 0; const N = Math.max(1, os.cpus().length);
  const save = () => { fs.mkdirSync(CACHE_DIR, { recursive: true }); fs.writeFileSync(CACHE, JSON.stringify(cache)); };
  await Promise.all(Array.from({ length: N }, async () => {
    while (i < todo.length) {
      const s = todo[i++]; const r = await ocrOne(s); if (r) cache[s] = r;
      if (++done % 100 === 0) { save(); console.log("  " + done + " / " + todo.length); }
    }
  }));
  save();
}

/* ---------- words ---------- */
const STOP = new Set("the and for with that this from into than then they them their there these those which what when where while about above below after before between both each also only more most other such some very will would could should have has had been being were was are its it's not but can may per via one two three four five over under same does done made make many much less least lower upper left right side".split(" "));
const stem = (w) => w.replace(/(ies)$/, "y").replace(/(ing|ed|es|s)$/, "");
function toks(s) { return String(s || "").toLowerCase().replace(/<[^>]+>/g, " ").normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[a-z][a-z0-9]{3,}/g)?.filter((w) => !STOP.has(w)).map(stem) || []; }
function rightText(q) {
  const ans = Array.isArray(q.answers) ? q.answers : Array.isArray(q.answer) ? q.answer : [q.answer];
  return ans.filter((a) => a != null).map((a) => q.options[a] || "").join(" ") + " " + (q.why || "");
}
const inBox = (w, b, pad) => { const cx = w[1] + w[3] / 2, cy = w[2] + w[4] / 2; return cx >= b[0] - pad && cx <= b[0] + b[2] + pad && cy >= b[1] - pad && cy <= b[1] + b[3] + pad; };

/* document frequency of each word over all cached slides, for "rare word" weighting */
function dfTable() { const df = new Map(); let n = 0; for (const s in cache) { n++; new Set(cache[s].words.filter((w) => w[5] >= 40).flatMap((w) => toks(w[0]))).forEach((t) => df.set(t, (df.get(t) || 0) + 1)); } return { df, n }; }

/* ---------- checks ---------- */
(async () => {
  const srcs = new Set(); for (const k in HL) for (const s in HL[k]) srcs.add(s);
  for (const [, v] of Q) (v.q.slides || []).forEach((s) => s && s.src && srcs.add(s.src));
  await ocrAll([...srcs]);
  const { df, n: NS } = dfTable();
  const idf = (t) => Math.log((NS + 1) / ((df.get(t) || 0) + 1));

  if (SHOW) { show(SHOW); return; }
  let relinked = 0, dropped = 0, pruned = 0;
  if (RELINK) {
    const orphans = Object.keys(HL).filter((k) => !Q.has(k));
    const bySrc = {}; for (const [k, v] of Q) if (!HL[k]) (v.q.slides || []).forEach((s) => s && s.src && (bySrc[s.src] = bySrc[s.src] || []).push(k));
    const claimed = new Set();
    const score = (k, words) => { const q = Q.get(k).q, want = new Set(toks(q.q + " " + rightText(q))); const got = new Set(words.flatMap((w) => toks(w[0]))); let sc = 0; want.forEach((t) => { if (got.has(t)) sc += idf(t); }); return sc; };
    for (const ok of orphans) {
      const words = []; let srcs = Object.keys(HL[ok]);
      srcs.forEach((sl) => { const oc = cache[sl]; if (oc) HL[ok][sl].forEach((b) => words.push(...oc.words.filter((w) => w[5] >= 40 && inBox(w, b, 0.4)))); });
      const cands = [...new Set(srcs.flatMap((sl) => bySrc[sl] || []))].filter((k) => !claimed.has(k));
      const ranked = cands.map((k) => [k, score(k, words)]).sort((a, b) => b[1] - a[1]);
      const best = ranked[0], second = ranked[1];
      if (best && best[1] >= 3 && (!second || best[1] >= 1.5 * second[1])) {
        const mine = new Set((Q.get(best[0]).q.slides || []).map((s) => s.src)), keep = {};
        srcs.forEach((sl) => { if (mine.has(sl)) keep[sl] = HL[ok][sl]; });
        if (Object.keys(keep).length) { HL[best[0]] = keep; claimed.add(best[0]); relinked++; }
        else dropped++;
      } else dropped++;
      delete HL[ok];
    }
    /* boxes on a slide the question no longer cites are never shown */
    for (const k in HL) { const mine = new Set((Q.get(k).q.slides || []).map((s) => s && s.src)); for (const sl in HL[k]) if (!mine.has(sl)) { delete HL[k][sl]; pruned++; } if (!Object.keys(HL[k]).length) delete HL[k]; }
    console.log("relinked " + relinked + " highlights to their edited question, dropped " + dropped + " that match no question, removed " + pruned + " boxes on slides no longer cited");
  }
  const out = { broken: [], loose: [], empty: [], offAnswer: [], notBacked: [] };
  let fixed = 0;
  for (const k in HL) {
    const e = Q.get(k);
    if (!e) { out.broken.push({ key: k, why: "highlight belongs to no question" }); continue; }
    const q = e.q, mine = new Set((q.slides || []).map((s) => s && s.src));
    const want = new Set(toks(rightText(q)));
    for (const src in HL[k]) {
      const boxes = HL[k][src], where = { key: k, where: e.where, src, q: String(q.q).slice(0, 90) };
      if (!fs.existsSync(path.join(ROOT, src))) { out.broken.push({ ...where, why: "picture not found" }); continue; }
      if (!mine.has(src)) out.broken.push({ ...where, why: "highlighted slide is not one of the question's slides" });
      const oc = cache[src]; const all = oc ? oc.words : [], words = all.filter((w) => w[5] >= 40);
      const under = [];
      boxes.forEach((b, i) => {
        if (!(b[2] > 0 && b[3] > 0) || b[0] < -1 || b[1] < -1 || b[0] + b[2] > 101 || b[1] + b[3] > 101) { out.broken.push({ ...where, box: i, why: "box outside the picture or with no size" }); return; }
        if (!oc) return;
        const ws = words.filter((w) => inBox(w, b, 0.4)); under.push(...ws);
        /* the edges of the text use every word tesseract saw, even unsure ones, so tightening never cuts off a hard-to-read word */
        const ext = all.filter((w) => w[5] >= 10 && inBox(w, b, 0.4));
        if (!ext.length) { out.empty.push({ ...where, box: i }); return; }
        const x0 = Math.min(...ext.map((w) => w[1])), x1 = Math.max(...ext.map((w) => w[1] + w[3])), y0 = Math.min(...ext.map((w) => w[2])), y1 = Math.max(...ext.map((w) => w[2] + w[4]));
        const fw = (x1 - x0) / b[2], fh = (y1 - y0) / b[3];
        const spill = Math.max(x0 - b[0], b[0] + b[2] - x1);
        if (fw < 0.6 || fh < 0.5 || spill > 4) {
          out.loose.push({ ...where, box: i, fill: Math.round(fw * 100) + "% wide, " + Math.round(fh * 100) + "% tall", text: ext.map((w) => w[0]).join(" ").slice(0, 80) });
          if (FIX) { boxes[i] = [r1(x0 - 0.6), r1(y0 - 0.5), r1(x1 - x0 + 1.2), r1(y1 - y0 + 1)]; fixed++; }
        }
      });
      if (!oc || !want.size) continue;
      /* does the highlighted text share a rare word with the answer, and does the slide at all */
      const hit = (ws) => { const got = new Set(ws.flatMap((w) => toks(w[0]))); let sc = 0; want.forEach((t) => { if (got.has(t)) sc += idf(t); }); return sc; };
      if (under.length && hit(under) < 1.5) out.offAnswer.push({ ...where, text: under.map((w) => w[0]).join(" ").slice(0, 100) });
      if (words.length > 8 && hit(words) < 1.5) out.notBacked.push({ ...where, answer: rightText(q).slice(0, 100) });
    }
  }
  /* questions with slides but no highlight entry are fine: the slide shows without green */
  fs.mkdirSync(CACHE_DIR, { recursive: true }); fs.writeFileSync(REPORT, JSON.stringify(out, null, 1));
  if ((FIX && fixed) || RELINK) {
    /* write the result back into the source file the build reads */
    const p = path.join(DATA, "highlights.js"), T = fs.readFileSync(p, "utf8"), a = T.indexOf("SINA.hl = ") + 10, b = T.lastIndexOf("};") + 1;
    if (RELINK) fs.writeFileSync(p, T.slice(0, a) + JSON.stringify(HL) + T.slice(b));
    else {
      const src = JSON.parse(T.slice(a, b));
      for (const k in src) for (const sl in src[k]) if (HL[k] && HL[k][sl]) src[k][sl] = HL[k][sl];
      fs.writeFileSync(p, T.slice(0, a) + JSON.stringify(src) + T.slice(b));
    }
  }
  console.log("broken " + out.broken.length + " | loose boxes " + out.loose.length + (FIX ? " (" + fixed + " tightened)" : "") + " | no text under box " + out.empty.length +
    " | highlight off the answer " + out.offAnswer.length + " | slide shares no word with the answer " + out.notBacked.length);
  console.log("report: " + path.relative(ROOT, REPORT));
  out.broken.slice(0, 20).forEach((x) => console.log("BROKEN", x.key, x.src || "", x.why));
  if (out.broken.length) process.exitCode = 1;

  function show(k) {
    const e = Q.get(k); if (!e) { console.log("no question with key " + k); return; }
    console.log(e.where + "\n" + e.q.q + "\nright: " + rightText(e.q));
    for (const src in HL[k] || {}) {
      console.log("\n" + src);
      (HL[k][src]).forEach((b, i) => console.log("  box " + i + " " + JSON.stringify(b) + ": " + ((cache[src] || { words: [] }).words.filter((w) => inBox(w, b, 0.4)).map((w) => w[0]).join(" ") || "(no text)")));
    }
  }
})();
