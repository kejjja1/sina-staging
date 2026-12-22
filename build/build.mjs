// Sina build: turns the data scripts in js/data into small JSON packs that the page loads on demand.
// Source of truth stays js/data/*.js. Run: node build/build.mjs
// Output (all generated, safe to delete and rebuild):
//   data/manifest.json        which files exist, their sizes, which subjects each year needs
//   data/core.<hash>.json     everything that is not a lecture (subjects, papers, Clinidle, ...)
//   data/p/<subject>.<hash>.json  one pack per subject: its lectures and their slide highlights
//   build/audit.sqlite        every lecture, question, option and card, for checks (not published)
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
import { validate, validateSigns } from "./validate.mjs";
import * as esbuild from "esbuild";

/* 0. type check (src/*.ts and the build's own checker): any error stops the build */
try { execFileSync(path.join(ROOT, "node_modules/.bin/tsc"), ["--noEmit", "-p", ROOT], { stdio: "inherit" }); }
catch (e) { console.error("Type check failed: nothing was built."); process.exit(1); }
const ORDER = JSON.parse(fs.readFileSync(path.join(ROOT, "build/data-order.json"), "utf8"));

/* 1. run the data scripts in their original order, in a sandbox, exactly as the page used to */
const ctx = { console };
ctx.window = ctx; ctx.self = ctx;
vm.createContext(ctx);
vm.runInContext("var SINA = window.SINA = { lectures: {} };", ctx);
for (const f of ORDER) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
const S = JSON.parse(JSON.stringify(ctx.SINA));
require("./prep.cjs")(S);   /* same preparation the app used to do on every visit */
/* papers that took their questions from S.paperQs keep only one copy; js/boot.js points S.paperQs back at it (same array, as before) */
(S.papers || []).forEach((p) => { if (S.paperQs && S.paperQs[p.id] && JSON.stringify(S.paperQs[p.id]) === JSON.stringify(p.questions)) { p._qs = 1; delete S.paperQs[p.id]; } });   // plain data only (the build fails loudly if a data file ever adds a function)
for (const k of Object.keys(ctx.SINA)) if (JSON.stringify(ctx.SINA[k]) === undefined) throw new Error("data key " + k + " is not plain data");

/* 1b. content check: broken questions or cards stop the build (see build/validate.mjs) */
{
  const { errors, notes } = validate(S.lectures, path.join(ROOT, "build/known-issues.json"));
  Object.entries(notes).forEach(([k, n]) => console.log("note:", n, k));
  if (errors.length) { console.error(errors.length + " content error(s), nothing was built:\n  " + errors.slice(0, 40).join("\n  ")); process.exit(1); }
  const sErr = validateSigns(S.signs, ROOT, fs, path);
  if (sErr.length) { console.error(sErr.length + " sign picture error(s), nothing was built:\n  " + sErr.join("\n  ")); process.exit(1); }
  { const g = Object.values(S.signs || {}); console.log("note:", g.filter((x) => x.imgs && x.imgs.length).length + " of " + g.length + " signs have a picture", "signs"); }
}

/* 2. split lectures (and their highlights) by subject */
const subjOf = {}; (S.subjects || []).forEach((s) => (subjOf[s.id] = s));
const packs = {};
for (const [id, L] of Object.entries(S.lectures)) {
  const sid = subjOf[L.subject] ? L.subject : "misc";
  (packs[sid] = packs[sid] || { lectures: {}, hl: {} }).lectures[id] = L;
}
const lecSub = {}, lecIdx = {}; Object.entries(S.lectures).forEach(([id, L]) => { lecSub[id] = subjOf[L.subject] ? L.subject : "misc"; lecIdx[id] = [lecSub[id], L.title || id]; });
/* A slide folder is usually named after its lecture, but not always: a re-uploaded deck can sit in
   its own folder (fa-neural-26). So also map every folder a lecture's own questions point at, or
   that lecture's highlights would land in the misc pack, which no year loads, and the lines on the
   slide would never show. */
const slideSub = {};
for (const [id, L] of Object.entries(S.lectures)) {
  const re = /files\/slides\/([^/"]+)\//g; const s = JSON.stringify(L.mcqs || []); let m;
  while ((m = re.exec(s))) if (!slideSub[m[1]]) slideSub[m[1]] = lecSub[id];
}
/* a highlight is keyed by its question's wording: editing a question leaves its old highlight behind.
   Report them so they get relinked (node scripts/check-highlights.js --relink) instead of silently lost. */
{
  const qk = (q) => { const t = (q.q || "") + "|" + (q.options || []).join("|"); let h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; const k = h.toString(36); return (S.qAlias && S.qAlias[k]) || k; };
  const have = new Set();
  Object.values(S.lectures).forEach((L) => ["mcqs", "picMcqs"].forEach((f) => (L[f] || []).forEach((q) => have.add(qk(q)))));
  (S.papers || []).forEach((p) => (p.questions || []).forEach((q) => have.add(qk(q))));
  (S.vbank || []).forEach((c) => (c.qs || []).forEach((q) => have.add(qk(q))));
  const left = Object.keys(S.hl || {}).filter((k) => !have.has(k)).length;
  if (left) console.log("note:", left, "highlights belong to no question (an edited question?). Run node scripts/check-highlights.js --relink");
}
let hlLeft = 0;
for (const [k, v] of Object.entries(S.hl || {})) {
  const m = /files\/slides\/([^/]+)\//.exec(Object.keys(v)[0] || "");
  const sid = m && (lecSub[m[1]] || slideSub[m[1]]);
  if (sid) packs[sid].hl[k] = v; else { (packs.misc = packs.misc || { lectures: {}, hl: {} }).hl[k] = v; hlLeft++; }
}
delete S.lectures; delete S.hl;

/* 3. write hashed files */
const OUT = path.join(ROOT, "data");
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(path.join(OUT, "p"), { recursive: true });
const hash = (s) => crypto.createHash("sha256").update(s).digest("hex").slice(0, 10);
function write(rel, obj) {
  const s = JSON.stringify(obj), name = rel.replace("{h}", hash(s));
  fs.writeFileSync(path.join(OUT, name), s);
  return { f: "data/" + name, b: Buffer.byteLength(s) };
}
const manifest = { core: write("core.{h}.json", S), packs: {}, programs: {}, lec: lecIdx };
for (const [sid, p] of Object.entries(packs)) manifest.packs[sid] = write("p/" + sid + ".{h}.json", p);
(S.subjects || []).forEach((s) => { (manifest.programs[s.program] = manifest.programs[s.program] || []).push(s.id); });
manifest.v = hash(JSON.stringify(manifest));
fs.writeFileSync(path.join(OUT, "manifest.json"), JSON.stringify(manifest));

/* 4. audit database (stays in the build folder, never published) */
const rows = { lec: [], q: [], opt: [], card: [] };
for (const [sid, p] of Object.entries(packs)) for (const [lid, L] of Object.entries(p.lectures)) {
  rows.lec.push([lid, sid, L.title || "", (L.mcqs || []).length, (L.cards || []).length, (L.highYield || []).length]);
  (L.mcqs || []).forEach((q, i) => {
    rows.q.push([lid, i, q.q || "", JSON.stringify(q.answer), (q.why || "").length, q.notes ? 1 : 0, q.slides ? (Array.isArray(q.slides) ? q.slides.length : 1) : 0, JSON.stringify(q.sources || q.src || null)]);
    (q.options || []).forEach((o, j) => rows.opt.push([lid, i, j, o, q.notes && q.notes[j] ? String(q.notes[j]) : ""]));
  });
  (L.cards || []).forEach((c, i) => rows.card.push([lid, i, c.front || "", c.back || "", c.type || ""]));
}
fs.writeFileSync(path.join(ROOT, "build/.audit.json"), JSON.stringify(rows));
execFileSync("python3", [path.join(ROOT, "build/audit_db.py"), path.join(ROOT, "build/.audit.json"), path.join(ROOT, "build/audit.sqlite")], { stdio: "inherit" });
fs.rmSync(path.join(ROOT, "build/.audit.json"));

const mb = (b) => (b / 1e6).toFixed(2) + " MB";
console.log("core", mb(manifest.core.b));
for (const [sid, p] of Object.entries(manifest.packs)) console.log("pack", sid.padEnd(12), mb(p.b));
for (const [pid, l] of Object.entries(manifest.programs)) console.log("year", pid, mb(l.reduce((a, s) => a + (manifest.packs[s] ? manifest.packs[s].b : 0), 0)));
/* A highlight that matches no lecture lands in a pack no year loads, so its slide shows with no lines on
   it and nothing says so. This printed 73 for weeks and shipped: stop the build instead. */
if (hlLeft) {
  console.error("Build stopped: " + hlLeft + " highlight" + (hlLeft === 1 ? "" : "s") + " match no lecture, so " +
    "they would load for nobody. Each one's first slide path is files/slides/<folder>/, and that folder is " +
    "neither a lecture id nor a folder any lecture's questions point at. Fix the folder name or the question's " +
    "slide path, then build again.");
  process.exit(1);
}

/* 5a. the loader is written in TypeScript (src/boot.ts) and compiled here, with the app's script list.
       Every script URL carries a hash of its content, so browsers never mix old and new files. */
{
  const APP = ["js/fsrs.js", "js/wardle.js", "js/stats.js", "js/smart-beta.js", "js/reason.js", "js/tour.js", "js/community.js", "js/vbank.js", "js/friends.js", "js/labs.js", "js/app.js", "js/define.js", "js/vendor/gsap.min.js", "js/vendor/lenis.min.js", "js/motion.js"];
  const fh = (f) => crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, f))).digest("hex").slice(0, 8);
  /* other TypeScript modules: one browser script each */
  for (const [src, out, glob] of [["src/fsrs.ts", "js/fsrs.js"], ["src/apkg.ts", "js/apkg.js", "SinaApkg"]]) {
    await esbuild.build({ entryPoints: [path.join(ROOT, src)], outfile: path.join(ROOT, out), bundle: true, format: "iife", target: "es2017", legalComments: "none", logLevel: "warning", ...(glob ? { globalName: glob } : {}),
      banner: { js: "/* Generated from " + src + " by build/build.mjs. Edit the TypeScript, not this file. */" } });
  }
  /* the app's own scripts are served minified from js/min/ (the readable files in js/ stay the source) */
  fs.mkdirSync(path.join(ROOT, "js/min"), { recursive: true });
  const SERVE = [];
  for (const u of APP) {
    if (/vendor\//.test(u)) { SERVE.push(u); continue; }
    const out = "js/min/" + path.basename(u);
    const r = await esbuild.transform(fs.readFileSync(path.join(ROOT, u), "utf8"), { minify: true, target: "es2017", legalComments: "none", loader: "js" });
    fs.writeFileSync(path.join(ROOT, out), r.code);
    SERVE.push(out);
  }
  {
    const swPath = path.join(ROOT, "sw.js"); let sw = fs.readFileSync(swPath, "utf8");
    APP.forEach((u, k) => { if (SERVE[k] !== u) sw = sw.split('"' + u + '"').join('"' + SERVE[k] + '"'); });
    fs.writeFileSync(swPath, sw);
  }
  await esbuild.build({
    entryPoints: [path.join(ROOT, "src/boot.ts")], outfile: path.join(ROOT, "js/boot.js"),
    bundle: true, format: "iife", target: "es2017", minify: false, legalComments: "none", logLevel: "warning",
    define: { __APP__: JSON.stringify(SERVE.map((u) => u + "?v=" + fh(u))) },
    banner: { js: "/* Generated from src/boot.ts by build/build.mjs. Edit the TypeScript, not this file. */" }
  });
  const idxPath = path.join(ROOT, "index.html"); let idx = fs.readFileSync(idxPath, "utf8");
  idx = idx.replace(/src="js\/(i18n|boot)\.js(\?v=[0-9a-f]+)?"/g, (m, n) => 'src="js/' + n + ".js?v=" + fh("js/" + n + ".js") + '"');
  /* stylesheets carry a hash too, so new page code never meets an old cached stylesheet */
  idx = idx.replace(/href="css\/([a-z0-9-]+)\.css(\?v=[0-9a-f]+)?"/g, (m, n) => 'href="css/' + n + ".css?v=" + fh("css/" + n + ".css") + '"');
  fs.writeFileSync(idxPath, idx);
}

/* 5. offline cache name follows the app files' content, so a release never needs a manual version bump
      and an unchanged app keeps its cache */
{
  const swPath = path.join(ROOT, "sw.js"); let sw = fs.readFileSync(swPath, "utf8");
  const core = JSON.parse(/const CORE = (\[[\s\S]*?\]);/.exec(sw)[1]).filter((u) => u !== "./");
  const h = crypto.createHash("sha256");
  core.forEach((u) => { const f = path.join(ROOT, u); if (fs.existsSync(f)) h.update(u).update(fs.readFileSync(f)); });
  const name = "sina-" + h.digest("hex").slice(0, 10);
  sw = sw.replace(/const CACHE = "[^"]*";/, 'const CACHE = "' + name + '";');
  fs.writeFileSync(swPath, sw);
  console.log("offline cache", name);
}
