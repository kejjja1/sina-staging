/* Build-time preparation of lecture data (moved out of js/app.js so the page does not redo it on every visit,
   and so subjects loaded later arrive ready). Same code as before, run once by build/build.mjs on the full data. */
module.exports = function prep(S) {
  function isBoxFig(fig) { var ks = Object.keys(fig.parts || {}); return ks.length > 0 && ks.every(function (id) { return /^\s*<rect/.test(fig.parts[id].shape || ""); }); }
  /* past papers turned into online quizzes live in js/data/paperqs.js */
  (S.papers || []).forEach(function (p) { var q = S.paperQs && S.paperQs[p.id]; if (q && !(p.questions && p.questions.length)) { p.questions = q; p.keyBy = (S.paperKeyBy || {})[p.id] || p.keyBy; } });
  /* Picture (diagram) questions are kept out of quizzes until the new picture-question design is approved.
     They stay in each lecture as picMcqs, and the Visual tab and picture flashcards are unchanged. */
  Object.keys(S.lectures || {}).forEach(function (lid) {
    var L = S.lectures[lid]; if (!L.mcqs) return;
    L.picMcqs = L.mcqs.filter(function (q) { return q.target; });
    L.mcqs = L.mcqs.filter(function (q) { return !q.target; });
  });
  /* Flowchart questions (model D): box diagrams become a vertical chain of steps with one step blank. */
  function flowOrder(fig) {
    if (fig._flow) return fig._flow;
    var box = {}, keys = Object.keys(fig.parts || {});
    keys.forEach(function (k) { var m = /x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/.exec(fig.parts[k].shape || ""); if (m) box[k] = [+m[1], +m[2], +m[3], +m[4]]; });
    function near(x, y) { var best = null, bd = 1e9; keys.forEach(function (k) { var b = box[k]; if (!b) return; var dx = Math.max(b[0] - x, 0, x - b[0] - b[2]), dy = Math.max(b[1] - y, 0, y - b[1] - b[3]), d = dx * dx + dy * dy; if (d < bd) { bd = d; best = k; } }); return bd < 900 ? best : null; }
    var next = {}, indeg = {}; keys.forEach(function (k) { indeg[k] = 0; next[k] = []; });
    String(fig.base || "").replace(/<line[^>]*x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g, function (_, a, b, c, d) { var u = near(+a, +b), v = near(+c, +d); if (u && v && u !== v && next[u].indexOf(v) < 0) { next[u].push(v); indeg[v]++; } });
    var pos = function (k) { var b = box[k] || [0, 0]; return b[1] * 10 + b[0]; }, order = [], linked = {};
    keys.forEach(function (k) { if (next[k].length) { linked[k] = 1; next[k].forEach(function (v) { linked[v] = 1; }); } });
    var q = keys.filter(function (k) { return !indeg[k] && linked[k]; }).sort(function (a, b) { return pos(a) - pos(b); });
    while (q.length) { var k = q.shift(); order.push(k); next[k].forEach(function (v) { if (--indeg[v] === 0) q.push(v); }); }
    keys.forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); });
    fig._next = next; fig._indeg = {}; keys.forEach(function (k) { fig._indeg[k] = 0; }); keys.forEach(function (k) { next[k].forEach(function (v) { fig._indeg[v]++; }); });
    return (fig._flow = order);
  }
  Object.keys(S.lectures || {}).forEach(function (lid) {
    var L = S.lectures[lid], fig = L.visual && L.visual.figure;
    if (!fig || !L.picMcqs || !L.picMcqs.length || !isBoxFig(fig)) return;
    var info = {};
    L.picMcqs.forEach(function (q) { var a = q.answers ? q.answers[0] : q.answer, m = /^The arrow points to: (.*?)\.\s*(.*)$/.exec(q.why || ""); info[q.target] = { name: q.options[a], desc: m ? m[2] : "" }; });
    var order = flowOrder(fig).filter(function (k) { return info[k]; });
    if (order.length < 3) return;
    L.flow = { title: fig.alt || "", steps: order.map(function (k) { return { k: k, name: info[k].name, desc: info[k].desc }; }) };
    /* plain text questions: the step's description is given, the student names the step.
       Stems never name another step, so moving between questions gives nothing away. */
    var topic = (fig.alt || L.title).replace(/,?\s*step by step\.?$/i, "").replace(/\.$/, ""), names = order.map(function (k) { return info[k].name; });
    order.forEach(function (u) {
      var d = info[u].desc; if (!d || d.length < 25) return;
      var nm = info[u].name, lowd = d.toLowerCase();
      if (nm.toLowerCase().split(/[^a-z0-9]+/).some(function (w) { return w.length > 3 && lowd.indexOf(w.slice(0, 5)) > -1; })) return;
      var rnd = seeded(lid + "|" + u), pool = names.filter(function (n) { return n !== nm; });
      for (var k = pool.length - 1; k > 0; k--) { var j = Math.floor(rnd() * (k + 1)), t = pool[k]; pool[k] = pool[j]; pool[j] = t; }
      var opts = pool.slice(0, 3).concat([nm]);
      for (k = opts.length - 1; k > 0; k--) { j = Math.floor(rnd() * (k + 1)); t = opts[k]; opts[k] = opts[j]; opts[j] = t; }
      if (opts.length < 3) return;
      /* each of these has a hand-written, specific stem in js/data/stepq.js ("" = dropped); the old generic stem is only a fallback */
      var sk = lid + "|" + u, own = S.stepQ && S.stepQ[sk];
      if (own === "") return;
      var mq = { q: own || (topic + ": which step is this? \u201c" + d.replace(/\.$/, "") + ".\u201d"), options: opts, answer: opts.indexOf(nm), why: own ? "\u201c" + d.replace(/\.$/, "") + ".\u201d This describes " + nm + "." : "This describes " + nm + ".", _sk: sk };
      /* every option explained: a wrong option is another part of the same diagram, so say what that part is */
      var byName = {}; order.forEach(function (x) { byName[info[x].name] = info[x].desc; });
      mq.notes = opts.map(function (o) { return o === nm ? mq.why : (byName[o] ? o + ": " + byName[o].replace(/\.?$/, ".") : ""); });
      var ssl = S.stepSlides && S.stepSlides[sk];
      if (ssl) mq.slides = ssl.slice(1).map(function (n) { return { src: "files/slides/" + ssl[0] + "/" + (n < 10 ? "0" : "") + n + ".jpg", lec: L.title, n: n }; });
      L.mcqs.push(mq);
    });
  });
  /* Covered-label questions (model A): real labelled atlas plates, labels hidden under tiles, one tile asked. */
  function seeded(str) { var h = 1779033703 ^ str.length; for (var i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return function () { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  function occBase(t) { return t.replace(/\s*\([^)]*\)\s*$/, "").replace(/,.*$/, "").toLowerCase(); }
  Object.keys(S.occl || {}).forEach(function (fk) {
    var f = S.occl[fk], seen = {};
    f.labels.forEach(function (lb, i) {
      var t = lb[4]; if (seen[t]) return; seen[t] = 1;
      var rnd = seeded(fk + "|" + t), pool = f.labels.map(function (x) { return x[4]; }).filter(function (x, j, a) { return a.indexOf(x) === j && occBase(x) !== occBase(t); });
      for (var k = pool.length - 1; k > 0; k--) { var j = Math.floor(rnd() * (k + 1)), tmp = pool[k]; pool[k] = pool[j]; pool[j] = tmp; }
      var opts = pool.slice(0, 3).concat([t]);
      for (k = opts.length - 1; k > 0; k--) { j = Math.floor(rnd() * (k + 1)); tmp = opts[k]; opts[k] = opts[j]; opts[j] = tmp; }
      if (opts.length < 2) return;
      var q = { q: "Which structure is under the yellow tile?", options: opts, answer: opts.indexOf(t), occ: { f: fk, i: i }, why: "The yellow tile hides the printed label: " + t + "." };
      ((f.lecMap && f.lecMap[t]) ? [f.lecMap[t]] : f.lecs).forEach(function (lid) { var L = S.lectures[lid]; if (L && L.mcqs) L.mcqs.push(q); });
    });
  });
};
