/* Builds an Anki deck file (.apkg) in the browser from Sina flashcards.
   Loaded only when a student taps "Download for Anki". Needs js/vendor/sql-asm.js (sql.js, MIT). */
import TPL from "./apkg-template.json";

export interface DeckCard {
  id: string;
  type: string;
  k?: number;
  front: string;
  back?: string;
  extra?: string | [string, string][];
  img?: string | string[];
}
export interface DeckPart { name: string; key: string; cards: DeckCard[] }

declare const initSqlJs: (o?: object) => Promise<any>;

const SCHEMA = `CREATE TABLE col (id integer primary key, crt integer not null, mod integer not null, scm integer not null, ver integer not null, dty integer not null, usn integer not null, ls integer not null, conf text not null, models text not null, decks text not null, dconf text not null, tags text not null);
CREATE TABLE notes (id integer primary key, guid text not null, mid integer not null, mod integer not null, usn integer not null, tags text not null, flds text not null, sfld integer not null, csum integer not null, flags integer not null, data text not null);
CREATE TABLE cards (id integer primary key, nid integer not null, did integer not null, ord integer not null, mod integer not null, usn integer not null, type integer not null, queue integer not null, due integer not null, ivl integer not null, factor integer not null, reps integer not null, lapses integer not null, left integer not null, odue integer not null, odid integer not null, flags integer not null, data text not null);
CREATE TABLE revlog (id integer primary key, cid integer not null, usn integer not null, ease integer not null, ivl integer not null, lastIvl integer not null, factor integer not null, time integer not null, type integer not null);
CREATE TABLE graves (usn integer not null, oid integer not null, type integer not null);
CREATE INDEX ix_notes_usn on notes (usn); CREATE INDEX ix_cards_usn on cards (usn); CREATE INDEX ix_revlog_usn on revlog (usn);
CREATE INDEX ix_cards_nid on cards (nid); CREATE INDEX ix_cards_sched on cards (did, queue, due); CREATE INDEX ix_revlog_cid on revlog (cid); CREATE INDEX ix_notes_csum on notes (csum);`;

const MID = { basic: 1797200000001, cloze: 1797200000002 };

function esc(s: string): string { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
/* the same rules as the site: plain text, plus b, i, br, sub, sup and ==key fact== */
function rich(s: string | undefined): string {
  return esc(String(s || "")).replace(/&lt;(\/?)(b|i|br|sub|sup)\s*\/?&gt;/g, "<$1$2>").replace(/==(.+?)==/g, '<span class="hy">$1</span>');
}
function why(x: DeckCard["extra"]): string {
  if (!x || (Array.isArray(x) && !x.length)) return "";
  const body = Array.isArray(x) ? '<ul class=whylist>' + x.map((p) => "<li>" + (p[0] ? rich(p[0]) + " : " : "") + rich(p[1]) + "</li>").join("") + "</ul>" : rich(x);
  return "<hr class=whyhr><div class=why>" + body + "</div>";
}
/* a stable whole number from a string, so the same lecture always gets the same deck id */
function hashNum(s: string): number { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(b: Uint8Array): number { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
/* a plain (stored, not compressed) zip: Anki reads it, and pictures are already compressed */
function zip(files: [string, Uint8Array<ArrayBuffer>][]): Blob {
  const parts: BlobPart[] = [], dir: Uint8Array<ArrayBuffer>[] = []; let off = 0;
  const enc = new TextEncoder();
  for (const [name, data] of files) {
    const nb = enc.encode(name), crc = crc32(data);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(8, 0, true);
    h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, nb.length, true);
    parts.push(h.buffer, nb, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true);
    c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, nb.length, true); c.setUint32(42, off, true);
    const cd = new Uint8Array(46 + nb.length); cd.set(new Uint8Array(c.buffer), 0); cd.set(nb, 46); dir.push(cd);
    off += 30 + nb.length + data.length;
  }
  const size = dir.reduce((a, d) => a + d.length, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, dir.length, true); e.setUint16(10, dir.length, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...dir, e.buffer], { type: "application/zip" });
}

/* deckName: top deck, e.g. "Sina::Semiology"; parts: one subdeck per lecture */
export async function build(deckName: string, parts: DeckPart[], progress?: (t: string) => void): Promise<Blob> {
  const SQL = await initSqlJs();
  const db = new SQL.Database(); db.exec(SCHEMA);
  const now = Date.now(), sec = Math.floor(now / 1000);
  const decks: Record<string, object> = {};
  const deck = (id: number, name: string) => ({ id, name, mod: sec, usn: -1, lrnToday: [0, 0], revToday: [0, 0], newToday: [0, 0], timeToday: [0, 0], collapsed: false, browserCollapsed: false, desc: "", dyn: 0, conf: 1, extendNew: 0, extendRev: 0 });
  decks["1"] = deck(1, "Default");
  const models: Record<string, any> = {};
  (["basic", "cloze"] as const).forEach((k) => { const m = JSON.parse(JSON.stringify((TPL as any).models[k])); m.id = MID[k]; m.mod = sec; models[String(MID[k])] = m; });
  const media: [string, string][] = []; const mediaIdx: Record<string, string> = {};
  let nid = now * 10, cid = now * 10, due = 1;
  const insN = db.prepare("INSERT INTO notes VALUES (?,?,?,?,?,?,?,?,?,?,?)");
  const insC = db.prepare("INSERT INTO cards VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)");
  for (const part of parts) {
    const did = 1500000000000 + hashNum(part.key);
    decks[String(did)] = deck(did, deckName + "::" + part.name.replace(/::/g, ":"));
    /* fill-in-the-blank cards c1, c2, c3 of one note travel as a single Anki note */
    const groups: Record<string, DeckCard[]> = {}; const order: string[] = [];
    for (const c of part.cards) { if (c.type !== "text" && c.type !== "cloze") continue; const g = c.type === "cloze" ? c.id.replace(/-c\d+$/, "") : c.id; if (!groups[g]) { groups[g] = []; order.push(g); } groups[g].push(c); }
    for (const g of order) {
      const c = groups[g][0], pics = ([] as string[]).concat(c.img || []);
      let slides = "";
      for (const src of pics) {
        if (!mediaIdx[src]) { const nm = "sina_" + src.replace(/^files\/slides\//, "").replace(/[^A-Za-z0-9._-]/g, "_"); mediaIdx[src] = nm; media.push([nm, src]); }
        slides += '<div class=slide><img src="' + mediaIdx[src] + '"></div>';
      }
      const isCloze = c.type === "cloze";
      const flds = isCloze ? [rich(c.front), why(c.extra) + slides] : [rich(c.front), rich(c.back) + why(c.extra) + slides];
      nid++;
      insN.run([nid, "sina-" + part.key + "-" + g, isCloze ? MID.cloze : MID.basic, sec, -1, " sina " + part.key.replace(/[^A-Za-z0-9_-]/g, "_") + " ", flds.join("\x1f"), 0, 0, 0, ""]);
      const ords = isCloze ? Array.from(new Set((c.front.match(/\{\{c(\d+)::/g) || []).map((m) => +m.replace(/\D/g, "") - 1))).sort((a, b) => a - b) : [0];
      for (const o of ords) { cid++; insC.run([cid, nid, did, o, sec, -1, 0, 0, due++, 0, 0, 0, 0, 0, 0, 0, 0, ""]); }
    }
  }
  insN.free(); insC.free();
  db.run("INSERT INTO col VALUES (1,?,?,?,11,0,0,0,?,?,?,?,?)", [sec - (sec % 86400), now, now, JSON.stringify((TPL as any).conf), JSON.stringify(models), JSON.stringify(decks), JSON.stringify((TPL as any).dconf), "{}"]);
  const files: [string, Uint8Array<ArrayBuffer>][] = [["collection.anki2", db.export()]]; db.close();
  const map: Record<string, string> = {};
  for (let i = 0; i < media.length; i++) {
    progress && progress("Adding pictures " + (i + 1) + " of " + media.length);
    try { const r = await fetch(media[i][1]); if (!r.ok) continue; files.push([String(i), new Uint8Array(await r.arrayBuffer())]); map[String(i)] = media[i][0]; } catch (e) { /* a missing picture leaves its card without it */ }
  }
  files.push(["media", new TextEncoder().encode(JSON.stringify(map))]);
  return zip(files);
}
