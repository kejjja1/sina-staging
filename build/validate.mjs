// @ts-check
/* Checks every lecture against the shapes in src/types.ts before anything is written.
   Errors (broken structure) stop the build, except those already listed in build/known-issues.json.
   Notes (content rules for new questions) are only reported. */
import fs from "node:fs";

/** @typedef {import("../src/types").Lecture} Lecture */
/** @typedef {import("../src/types").Mcq} Mcq */
/** @typedef {import("../src/types").Card} Card */

const isStr = (/** @type {unknown} */ x) => typeof x === "string";
const isIdx = (/** @type {unknown} */ x, /** @type {number} */ n) => Number.isInteger(x) && /** @type {number} */ (x) >= 0 && /** @type {number} */ (x) < n;

/* Pictures of clinical signs: a photo may never ship without its credit, licence and link,
   and the file must exist. Keeps the "real, licensed, credited" rule enforced by the build. */
/**
 * @param {Record<string, { cap?: string, look?: string, imgs?: Record<string, string>[] }>} signs
 * @param {string} root
 * @param {typeof import("node:fs")} fs
 * @param {typeof import("node:path")} path
 * @returns {string[]}
 */
export function validateSigns(signs, root, fs, path) {
  /** @type {string[]} */ const errors = [];
  Object.entries(signs || {}).forEach(([id, g]) => {
    if (!g.cap || !g.look) errors.push("sign " + id + ": needs cap and look");
    (g.imgs || []).forEach((im, i) => {
      const where = "sign " + id + " picture " + (i + 1) + ": ";
      ["src", "credit", "link", "lic"].forEach((k) => { if (!im[k]) errors.push(where + "missing " + k); });
      if (im.src && !fs.existsSync(path.join(root, im.src))) errors.push(where + "file not found: " + im.src);
      if (im.link && !/^https?:\/\//.test(im.link)) errors.push(where + "link must be a full URL");
    });
  });
  return errors;
}

/**
 * @param {Record<string, Lecture>} lectures
 * @param {string} knownPath
 * @returns {{ errors: string[], notes: Record<string, number> }}
 */
export function validate(lectures, knownPath) {
  /** @type {string[]} */ const errors = [];
  /** @type {Record<string, number>} */ const notes = {};
  const note = (/** @type {string} */ k) => { notes[k] = (notes[k] || 0) + 1; };
  for (const [id, L] of Object.entries(lectures)) {
    const at = (/** @type {string} */ s) => errors.push(id + ": " + s);
    if (!isStr(L.title) || !L.title) at("no title");
    if (!isStr(L.subject)) at("no subject");
    if (!Array.isArray(L.mcqs)) at("mcqs is not a list");
    if (!Array.isArray(L.cards)) at("cards is not a list");
    (L.mcqs || []).forEach((/** @type {Mcq} */ q, i) => {
      const w = (/** @type {string} */ s) => at("question " + (i + 1) + ": " + s);
      if (!q || typeof q !== "object") return w("not a question object");
      if (!isStr(q.q) || !q.q.trim()) w("empty stem");
      if (!Array.isArray(q.options) || q.options.length < 2 || !q.options.every(isStr)) return w("options must be 2 or more texts");
      const n = q.options.length;
      if (q.answers !== undefined) { if (!Array.isArray(q.answers) || !q.answers.length || !q.answers.every((a) => isIdx(a, n))) w("answers out of range"); }
      else if (!isIdx(q.answer, n)) w("answer out of range");
      if (q.notes !== undefined && (!Array.isArray(q.notes) || q.notes.length !== n)) w("notes must have one entry per option");
      if (!isStr(q.why)) w("no explanation");
      if (q.options.some((o) => /[()]/.test(o))) note("options with parentheses");
      if (!q.notes) note("questions without per-option notes");
    });
    (L.cards || []).forEach((/** @type {Card} */ c, i) => {
      const w = (/** @type {string} */ s) => at("card " + (i + 1) + ": " + s);
      if (!c || typeof c !== "object") return w("not a card object (" + JSON.stringify(c).slice(0, 60) + ")");
      if (!isStr(c.front) || !c.front.trim()) w("empty front");
      if (c.type === "cloze") {
        const ks = [...c.front.matchAll(/\{\{c(\d+)::/g)].map((m) => +m[1]);
        if (!ks.length) w("cloze card without {{c1::...}}");
        else if (c.k != null && !ks.includes(c.k)) w("cloze number " + c.k + " not in the text");
      } else if (!isStr(c.back)) w("no back");
      if (c.img != null && ![].concat(/** @type {any} */ (c.img)).every((x) => isStr(x) && fs.existsSync(x))) w("picture file missing");
    });
  }
  /** @type {string[]} */
  const known = fs.existsSync(knownPath) ? JSON.parse(fs.readFileSync(knownPath, "utf8")) : [];
  return { errors: errors.filter((e) => !known.includes(e)), notes };
}
