/* Sina boot: loads only the data this visit needs, then the app.
   data/manifest.json lists the packs (one per subject) built by build/build.mjs.
   The first screen needs only the core file; the rest of the year arrives right after.
   Compiled to js/boot.js by the build (do not edit js/boot.js by hand). */
import type { Manifest, PackFile, SinaData } from "./types";

declare const __APP__: string[];   // the app's scripts in order, with content hashes (filled in by the build)
declare global {
  interface Window {
    SINA: SinaData;
    SinaBeta?: { reindex?: () => void };
  }
}

const S: SinaData = (window.SINA = window.SINA || ({} as SinaData));
S.lectures = S.lectures || {};
S.hl = S.hl || {};
S.loadedSubjects = S.loadedSubjects || {};

const box = document.getElementById("boot");
const bar = document.getElementById("boot-ecg") as SVGPathElement | null;
const pct = document.getElementById("boot-pct");
let total = 1, got = 0, shown = false;
const showT = setTimeout(() => { shown = true; if (box) box.hidden = false; }, 180);
const showBox = () => { if (box) { box.hidden = false; box.classList.remove("out"); } };

/* modules that wait for window "load" still start when they are added after it */
const ael = window.addEventListener;
window.addEventListener = function (this: Window, type: string, fn: EventListenerOrEventListenerObject) {
  if (type === "load" && document.readyState === "complete") {
    setTimeout(() => (typeof fn === "function" ? fn.call(window, new Event("load")) : fn.handleEvent(new Event("load"))), 0);
    return;
  }
  return ael.apply(window, arguments as unknown as Parameters<typeof ael>);
} as typeof window.addEventListener;

function progress(n: number): void {
  got += n;
  const p = Math.min(1, got / total);
  if (bar) bar.style.strokeDashoffset = String(1 - p);
  if (pct) pct.textContent = Math.round(p * 100) + "%";
}

/* fetch JSON, counting bytes as they arrive so the ECG line shows real progress */
function getJSON<T>(url: string, opts?: RequestInit): Promise<T> {
  return fetch(url, opts).then((r) => {
    if (!r.ok) throw new Error(url + " " + r.status);
    if (!r.body || !window.TextDecoder) return r.text().then((t) => { progress(t.length); return JSON.parse(t) as T; });
    const rd = r.body.getReader(), dec = new TextDecoder(), parts: string[] = [];
    const pump = (): Promise<T> => rd.read().then((x) => {
      if (x.done) { parts.push(dec.decode()); return JSON.parse(parts.join("")) as T; }
      progress(x.value.length); parts.push(dec.decode(x.value, { stream: true })); return pump();
    });
    return pump();
  });
}

function readProgram(): string | null {
  try { const v = localStorage.getItem("sina:program"); return v ? JSON.parse(v) : null; } catch (e) { return null; }
}

/* add a downloaded file to window.SINA: lectures and highlights by id, lists appended, objects merged */
function merge(o: Record<string, unknown>): void {
  const T = S as Record<string, unknown>;
  Object.keys(o).forEach((k) => {
    const v = o[k] as Record<string, unknown>;
    if (k === "lectures" || k === "hl") { const dst = T[k] as Record<string, unknown>; for (const i in v) dst[i] = v[i]; }
    else if (Array.isArray(T[k]) && Array.isArray(v)) T[k] = (T[k] as unknown[]).concat(v);
    else if (T[k] && typeof T[k] === "object" && v && typeof v === "object" && !Array.isArray(v)) { const dst = T[k] as Record<string, unknown>; for (const j in v) dst[j] = v[j]; }
    else T[k] = v;
  });
}

/* run the app's scripts in order */
function runScripts(list: string[]): Promise<void> {
  return list.reduce((p, src) => p.then(() => new Promise<void>((ok) => {
    const s = document.createElement("script"); s.src = src; s.async = false;
    s.onload = () => ok(); s.onerror = () => { console.error("Sina could not load " + src); ok(); };
    document.body.appendChild(s);
  })), Promise.resolve());
}

/* screens that add up a whole year (review, weak spots, progress, search...) need the year before they draw */
const HEAVY = /^#\/(midterm|prep|progress|mistakes|saved|weak|review|find|practice\/?$|practice$|smart|planner|labs|resume|reminders)(\/|$)/;
const heavy = (h: string): boolean => HEAVY.test(h) && !/^#\/practice\/[^/]+/.test(h);

/* the subject a link needs: lecture pages, subject pages and practice */
function needFor(M: Manifest, h: string): string | null {
  let m: RegExpExecArray | null;
  if ((m = /^#\/lecture\/([^/?]+)/.exec(h)) && M.lec[m[1]]) return M.lec[m[1]][0];
  /* a single question or flashcard linked from search or the chat */
  if ((m = /^#\/find\/[qc]\/([^/?]+)/.exec(h)) && M.lec[m[1]]) return M.lec[m[1]][0];
  if ((m = /^#\/(?:subject|practice)\/([^/?]+)/.exec(h)) && M.packs[m[1]]) return m[1];
  return null;
}

/* subjects from another year opened during this visit (kept for the tab's life) */
function extra(): string[] {
  try { return JSON.parse(sessionStorage.getItem("sina:extraSubs") || "[]"); } catch (e) { return []; }
}

/* which subjects to load first: the one the link needs, the whole year for heavy screens, and subjects opened earlier in this tab */
function wanted(M: Manifest): string[] {
  let prog = readProgram(), m: RegExpExecArray | null;
  const subs: Record<string, 1> = {}, h = location.hash;
  if (!prog || !M.programs[prog]) { if ((m = /^#\/year\/([^/]+)/.exec(h)) && M.programs[m[1]]) prog = m[1]; }
  S.program = prog;
  if (heavy(h)) (M.programs[prog || ""] || []).forEach((s) => { subs[s] = 1; });
  const need = needFor(M, h); if (need) subs[need] = 1;
  extra().forEach((s) => { subs[s] = 1; });
  if (M.packs.misc) subs.misc = 1;
  S.loadedSubjects = subs;
  return Object.keys(subs).filter((s) => M.packs[s]);
}

function yearMissing(): string[] {
  const M = S.manifest; if (!M) return [];
  return (M.programs[S.program || ""] || []).filter((s) => M.packs[s] && !S.loadedSubjects[s]);
}

/* the rest of the year, fetched quietly after the first screen is up */
let yearP: Promise<void> | null = null;
function loadYear(): Promise<void> {
  if (yearP) return yearP;
  const M = S.manifest as Manifest, miss = yearMissing();
  if (!miss.length) { S.yearReady = true; return (yearP = Promise.resolve()); }
  yearP = Promise.all(miss.map((s) => getJSON<Record<string, unknown>>(M.packs[s].f).then((d) => [s, d] as const))).then((all) => {
    all.forEach(([s, d]) => { S.loadedSubjects[s] = 1; merge(d); });
    S.yearReady = true;
    try { if (window.SinaBeta && window.SinaBeta.reindex) window.SinaBeta.reindex(); if (S._reasonReset) S._reasonReset(); } catch (e) { /* the app may not be up yet */ }
    document.dispatchEvent(new CustomEvent("sina:data"));
  });
  return yearP;
}
S.whenYear = loadYear;
/* Any set of subject packs, fetched on request. The flashcard browser lists every year, so a student looking
   at the year they are not in needs that year's packs before their card counts mean anything. */
S.loadSubjects = function (ids: string[]): Promise<void> {
  const M = S.manifest as Manifest | undefined;
  if (!M) return Promise.resolve();
  const miss = ids.filter((s) => M.packs[s] && !S.loadedSubjects[s]);
  if (!miss.length) return Promise.resolve();
  return Promise.all(miss.map((s) => getJSON<Record<string, unknown>>(M.packs[s].f).then((d) => [s, d] as const))).then((all) => {
    all.forEach(([s, d]) => { S.loadedSubjects[s] = 1; merge(d); });
    try { if (window.SinaBeta && window.SinaBeta.reindex) window.SinaBeta.reindex(); } catch (e) { /* the app may not be up yet */ }
    document.dispatchEvent(new CustomEvent("sina:data"));
  });
};

/* every lecture exists in the index, so titles, links and counts of lectures stay right for subjects not loaded */
function stubs(M: Manifest): void {
  Object.keys(M.lec).forEach((id) => {
    if (!S.lectures[id]) S.lectures[id] = { title: M.lec[id][1], subject: M.lec[id][0], mcqs: [], cards: [], summary: [], _stub: true } as unknown as SinaData["lectures"][string];
  });
}

/* Registered before the app, so the app never draws a screen without its data:
   heavy screens wait for the year, and a lecture or subject that is not loaded restarts once on the same link. */
let waiting = false;
window.addEventListener("hashchange", (e) => {
  if (waiting) { e.stopImmediatePropagation(); return; }
  if (S.manifest && heavy(location.hash) && !S.yearReady) {
    e.stopImmediatePropagation(); waiting = true;
    const t = setTimeout(showBox, 150);
    const done = () => { clearTimeout(t); waiting = false; if (box) box.hidden = true; };
    loadYear().then(() => { done(); window.dispatchEvent(new HashChangeEvent("hashchange")); }, done);
    return;
  }
  const M = S.manifest, need = M && needFor(M, location.hash);
  if (!need || S.loadedSubjects[need]) return;
  e.stopImmediatePropagation();
  const x = extra(); if (x.indexOf(need) < 0) x.push(need);
  try { sessionStorage.setItem("sina:extraSubs", JSON.stringify(x)); } catch (er) { /* private mode */ }
  showBox();
  location.reload();
});

function fail(e: unknown): void {
  clearTimeout(showT);
  if (box) { box.hidden = false; box.innerHTML = '<p class="boot-err">Sina could not load. Check your connection, then <a href="">try again</a>.</p>'; }
  console.error(e);
}

const unhide = () => document.documentElement.classList.remove("sina-partial");
/* the year is complete: redraw the home screen (if it is showing and the student is not busy), then show the totals */
function finishYear(): void {
  const home = !location.hash.replace(/^#\/?$/, "");
  const busy = document.querySelector(".is-open, .rdlg, #welcome:not([hidden])") || (document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName));
  if (home && busy) { window.addEventListener("hashchange", () => { setTimeout(unhide, 0); }, { once: true }); return; }
  if (home) { const y = window.scrollY; window.dispatchEvent(new HashChangeEvent("hashchange")); window.scrollTo(0, y); }
  unhide();
}

getJSON<Manifest>("data/manifest.json", { cache: "no-cache" }).then((M) => {
  S.manifest = M;
  const files: PackFile[] = [M.core].concat(wanted(M).map((s) => M.packs[s]));
  total = files.reduce((a, f) => a + f.b, 0) || 1; got = 0;
  return Promise.all(files.map((f) => getJSON<Record<string, unknown>>(f.f))).then((all) => {
    all.forEach(merge); stubs(M);
    /* past papers that took their questions from S.paperQs share the same list again */
    S.paperQs = S.paperQs || {};
    (S.papers || []).forEach((p) => { if (p._qs && p.questions) (S.paperQs as Record<string, unknown>)[p.id] = p.questions; });
    /* keep the offline copy tidy: drop packs from older versions */
    if (window.caches) caches.open("sina-data").then((c) => {
      const keep: Record<string, 1> = {};
      files.concat(Object.keys(M.packs).map((s) => M.packs[s])).forEach((f) => { keep[f.f] = 1; });
      return c.keys().then((ks) => ks.forEach((r) => {
        const p = new URL(r.url).pathname.replace(/^.*?\/data\//, "data/");
        if (/^data\/(core|p\/)/.test(p) && !keep[p]) c.delete(r);
      }));
    }).catch(() => { /* no offline storage */ });
  });
}).then(() => runScripts(__APP__)).then(() => {
  clearTimeout(showT);
  if (box) { if (shown) { box.classList.add("out"); setTimeout(() => { box.hidden = true; }, 350); } else box.hidden = true; }
  S.yearReady = !yearMissing().length;
  /* until the whole year is here, year totals (midterm progress, per-lecture scores) stay hidden instead of showing partial numbers */
  if (!S.yearReady) document.documentElement.classList.add("sina-partial");
  const later: (f: () => void) => void = (window as Window & { requestIdleCallback?: (f: () => void) => void }).requestIdleCallback || ((f) => setTimeout(f, 300));
  later(() => { loadYear().then(finishYear).catch((e) => console.error(e)); });
  /* a new year chosen (however it gets saved): fetch its subjects in the background, then redraw */
  const set = Storage.prototype.setItem;
  Storage.prototype.setItem = function (this: Storage, k: string, v: string) {
    set.call(this, k, v);
    if (this !== window.localStorage || k !== "sina:program") return;
    let id: string | null = null; try { id = JSON.parse(v); } catch (e) { /* not JSON */ }
    const M = S.manifest;
    if (M && id && M.programs[id] && id !== S.program) {
      S.program = id; S.yearReady = false; yearP = null;
      document.documentElement.classList.add("sina-partial");
      loadYear().then(finishYear);
    }
  };
}).catch(fail);

export {};
