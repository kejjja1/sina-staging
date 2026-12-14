/* FSRS-6 flashcard scheduling for Sina (lecture flashcards, AnKing, misconception reviews).
   Port of py-fsrs 6.3 with its default parameters; build/fsrs-parity checks it against the Python library.
   Compiled to js/fsrs.js by the build, which exposes window.SinaFSRS.

   Saved entries keep the shape the rest of the app already reads:
     [due day, interval in days (0 while learning), 250, lapses, fsrs]
   where fsrs = [state, step, stability, difficulty, due ms, last review ms, lapses, reviews]
   and state is 0 new, 1 learning, 2 review, 3 relearning.
   Old entries (before FSRS) have no fifth item and are converted the first time they are reviewed. */

export type FsrsCard = [number, number | null, number | null, number | null, number, number | null, number, number];
export type Entry = [number, number, number, number, FsrsCard?];
export type Grade = 1 | 2 | 3 | 4;

const W = [0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542];
const MIN = 60000, DAY = 864e5;
export const CFG = { retention: 0.9, learn: [1 * MIN, 10 * MIN], relearn: [10 * MIN], maxIvl: 36500, fuzz: true };
const DECAY = -W[20], FACTOR = Math.pow(0.9, 1 / DECAY) - 1;

const clampD = (d: number) => Math.min(Math.max(d, 1), 10);
const clampS = (s: number) => Math.max(s, 0.001);
const initS = (g: number) => clampS(W[g - 1]);
function initD(g: number, clamp: boolean): number { const d = W[4] - Math.exp(W[5] * (g - 1)) + 1; return clamp ? clampD(d) : d; }
function ivlDays(s: number): number { const n = Math.round(s / FACTOR * (Math.pow(CFG.retention, 1 / DECAY) - 1)); return Math.min(Math.max(n, 1), CFG.maxIvl); }
function shortS(s: number, g: number): number { let inc = Math.exp(W[17] * (g - 3 + W[18])) * Math.pow(s, -W[19]); if (g >= 2) inc = Math.max(inc, 1); return clampS(s * inc); }
function nextD(d: number, g: number): number { const a2 = d + (10 - d) * (-(W[6] * (g - 3))) / 9; return clampD(W[7] * initD(4, false) + (1 - W[7]) * a2); }
export function retrievability(c: FsrsCard, now: number): number {
  if (c[5] == null || c[2] == null) return 0;
  const el = Math.max(0, Math.floor((now - c[5]) / DAY));
  return Math.pow(1 + FACTOR * el / c[2], DECAY);
}
function nextS(d: number, s: number, r: number, g: number): number {
  if (g === 1) return clampS(Math.min(W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp((1 - r) * W[14]), s / Math.exp(W[17] * W[18])));
  return clampS(s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp((1 - r) * W[10]) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1)));
}
function fuzz(days: number, rnd: () => number): number {
  if (days < 2.5) return days;
  let delta = 1;
  ([[2.5, 7, 0.15], [7, 20, 0.1], [20, Infinity, 0.05]] as const).forEach((x) => { delta += x[2] * Math.max(Math.min(days, x[1]) - x[0], 0); });
  let lo = Math.max(2, Math.round(days - delta));
  const hi = Math.min(Math.round(days + delta), CFG.maxIvl); lo = Math.min(lo, hi);
  return Math.min(Math.floor(rnd() * (hi - lo + 1) + lo), CFG.maxIvl);
}
const blank = (): FsrsCard => [0, 0, null, null, 0, null, 0, 0];

/** One review. Returns the new card and the interval in ms. rnd: false turns fuzz off (tests, previews). */
export function review(card: FsrsCard | null, g: Grade, now: number, rnd?: (() => number) | false): [FsrsCard, number] {
  const c = (card || blank()).slice() as FsrsCard;
  let st = c[0] === 0 ? 1 : c[0], ivl: number;
  const since = c[5] != null ? Math.floor((now - c[5]) / DAY) : null;
  if (st === 1 || st === 3) {
    const steps = st === 1 ? CFG.learn : CFG.relearn;
    if (c[2] == null || c[3] == null) { c[2] = initS(g); c[3] = initD(g, true); }
    else if (since !== null && since < 1) { c[2] = shortS(c[2], g); c[3] = nextD(c[3], g); }
    else { c[2] = nextS(c[3], c[2], retrievability(c, now), g); c[3] = nextD(c[3], g); }
    let step: number | null = c[1] || 0;
    if (!steps.length || (step >= steps.length && g >= 2)) { st = 2; step = null; ivl = ivlDays(c[2]) * DAY; }
    else if (g === 1) { step = 0; ivl = steps[0]; }
    else if (g === 2) { ivl = step === 0 ? (steps.length === 1 ? steps[0] * 1.5 : (steps[0] + steps[1]) / 2) : steps[step]; }
    else if (g === 3) { if (step + 1 === steps.length) { st = 2; step = null; ivl = ivlDays(c[2]) * DAY; } else { step++; ivl = steps[step]; } }
    else { st = 2; step = null; ivl = ivlDays(c[2]) * DAY; }
    c[1] = step;
  } else {
    c[2] = since !== null && since < 1 ? shortS(c[2] as number, g) : nextS(c[3] as number, c[2] as number, retrievability(c, now), g);
    c[3] = nextD(c[3] as number, g);
    if (g === 1 && CFG.relearn.length) { st = 3; c[1] = 0; ivl = CFG.relearn[0]; c[6]++; }
    else { ivl = ivlDays(c[2]) * DAY; if (g === 1) c[6]++; }
  }
  if (st === 2 && ivl >= DAY && CFG.fuzz && rnd !== false) ivl = fuzz(Math.round(ivl / DAY), rnd || Math.random) * DAY;
  c[0] = st; c[4] = now + ivl; c[5] = now; c[7]++;
  return [c, ivl];
}

/** The old SM-2 entry [due day, interval days, ease x100, lapses] as an FSRS card:
    interval ~ stability at 90% retention, difficulty from ease (130% -> 9, 250% -> 5, 350%+ -> 2). */
export function fromSm2(e: Entry | null | undefined, now: number): FsrsCard | null {
  if (!e) return null;
  if (e[4]) return e[4];
  const dueMs = e[0] * DAY, ivl = e[1], ease = e[2] || 250, d = clampD(5 + (250 - ease) / 30);
  if (!ivl) return [1, 0, initS(3), d, Math.min(dueMs, now), now - MIN, e[3] || 0, 1];
  return [2, null, clampS(ivl), d, dueMs, dueMs - ivl * DAY, e[3] || 0, 1];
}

/** Entry in the shape the app reads, from an FSRS card. */
function toEntry(c: FsrsCard, ivl: number): Entry {
  const learning = c[0] === 1 || c[0] === 3;
  return [Math.floor(c[4] / DAY), learning ? 0 : Math.max(1, Math.round(ivl / DAY)), 250, c[6], c];
}

/** What the app calls when a card is rated. */
export function next(e: Entry | null | undefined, g: Grade, now = Date.now()): Entry {
  const r = review(fromSm2(e, now), g, now);
  return toEntry(r[0], r[1]);
}

/** Interval in ms each button would give right now, without fuzz, ordered like Anki (Hard <= Good < Easy for day intervals). */
export function preview(e: Entry | null | undefined, now = Date.now()): number[] {
  const c = fromSm2(e, now);
  const out = ([1, 2, 3, 4] as Grade[]).map((g) => review(c, g, now, false)[1]);
  const D = (x: number) => x >= DAY;
  if (D(out[1]) && D(out[2]) && out[1] > out[2]) out[1] = out[2];
  if (D(out[2]) && D(out[1]) && out[2] <= out[1]) out[2] = out[1] + DAY;
  if (D(out[3]) && D(out[2]) && out[3] <= out[2]) out[3] = out[2] + DAY;
  return out;
}

/** Anki-style button label: <1m, <6m, <10m, <15m, 1h, 2d, 1.2mo, 1.5y. "<" marks Anki's 20 minute learn-ahead window. */
export function label(ms: number): string {
  const m = ms / MIN;
  if (m < 20) return "<" + Math.max(1, Math.round(m)) + "m";
  if (m < 60) return Math.round(m) + "m";
  const h = m / 60; if (h < 24) return Math.round(h) + "h";
  const d = ms / DAY; if (d < 30) return Math.round(d) + "d";
  if (d < 365) { const mo = Math.round(d / 30 * 10) / 10; return (mo % 1 ? mo.toFixed(1) : String(mo)) + "mo"; }
  const y = Math.round(d / 365 * 10) / 10; return (y % 1 ? y.toFixed(1) : String(y)) + "y";
}

declare global { interface Window { SinaFSRS: typeof api } }
const api = { next, preview, label, review, fromSm2, retrievability, CFG };
if (typeof window !== "undefined") window.SinaFSRS = api;
