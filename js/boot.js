/* Sina boot: loads only the data this visit needs, then the app.
   data/manifest.json lists the packs (one per subject) built by build/build.mjs.
   A 2nd-year student never downloads 1st-year lectures, and an update only re-downloads packs that changed. */
(function () {
  "use strict";
  var S = window.SINA = window.SINA || {};
  S.lectures = S.lectures || {}; S.hl = S.hl || {};
  var APP = ["js/wardle.js?v=af912d8e", "js/stats.js?v=04d58790", "js/smart-beta.js?v=3406df5b", "js/reason.js?v=232fe6cf", "js/tour.js?v=37ca2cd7", "js/community.js?v=e46fbd12", "js/friends.js?v=71ec627d", "js/labs.js?v=acda381f", "js/app.js?v=21c2718a", "js/define.js?v=e8b9cbf4", "js/vendor/gsap.min.js?v=3d1bea37", "js/vendor/lenis.min.js?v=cf441c9c", "js/motion.js?v=b1aa49fd"];
  var box = document.getElementById("boot"), bar = document.getElementById("boot-ecg"), pct = document.getElementById("boot-pct");
  var total = 1, got = 0, shown = false, showT = setTimeout(function () { shown = true; if (box) box.hidden = false; }, 180);

  /* modules that wait for window "load" still start when they are added after it */
  var ael = window.addEventListener;
  window.addEventListener = function (type, fn) {
    if (type === "load" && document.readyState === "complete") { setTimeout(function () { fn.call(window, new Event("load")); }, 0); return; }
    return ael.apply(window, arguments);
  };

  function progress(n) {
    got += n; var p = Math.min(1, got / total);
    if (bar) bar.style.strokeDashoffset = String(1 - p);
    if (pct) pct.textContent = Math.round(p * 100) + "%";
  }
  /* fetch JSON, counting bytes as they arrive so the ECG line shows real progress */
  function getJSON(url, opts) {
    return fetch(url, opts).then(function (r) {
      if (!r.ok) throw new Error(url + " " + r.status);
      if (!r.body || !window.TextDecoder) return r.text().then(function (t) { progress(t.length); return JSON.parse(t); });
      var rd = r.body.getReader(), dec = new TextDecoder(), parts = [];
      return (function pump() {
        return rd.read().then(function (x) {
          if (x.done) { parts.push(dec.decode()); return JSON.parse(parts.join("")); }
          progress(x.value.length); parts.push(dec.decode(x.value, { stream: true })); return pump();
        });
      })();
    });
  }
  function readProgram() { try { var v = localStorage.getItem("sina:program"); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function merge(o) {
    Object.keys(o).forEach(function (k) {
      var v = o[k];
      if (k === "lectures" || k === "hl") { for (var i in v) S[k][i] = v[i]; }
      else if (Array.isArray(S[k]) && Array.isArray(v)) S[k] = S[k].concat(v);
      else if (S[k] && typeof S[k] === "object" && v && typeof v === "object" && !Array.isArray(v)) { for (var j in v) S[k][j] = v[j]; }
      else S[k] = v;
    });
  }
  function runScripts(list) {
    return list.reduce(function (p, src) {
      return p.then(function () {
        return new Promise(function (ok) {
          var s = document.createElement("script"); s.src = src; s.async = false;
          s.onload = ok; s.onerror = function () { console.error("Sina could not load " + src); ok(); };
          document.body.appendChild(s);
        });
      });
    }, Promise.resolve());
  }
  /* which subjects to load: the chosen year, plus the subject of a lecture or subject link from another year */
  function wanted(M) {
    var prog = readProgram(), subs = {}, h = location.hash, m;
    if (!prog || !M.programs[prog]) {
      if ((m = /^#\/year\/([^/]+)/.exec(h)) && M.programs[m[1]]) prog = m[1];
    }
    S.program = prog;
    /* screens that add up a whole year (review, weak spots, progress, search...) need the year before they draw */
    if (heavy(h)) (M.programs[prog] || []).forEach(function (s) { subs[s] = 1; });
    var need = needFor(M, h); if (need) subs[need] = 1;
    extra().forEach(function (s) { subs[s] = 1; });
    if (M.packs.misc) subs.misc = 1;
    S.loadedSubjects = subs;
    return Object.keys(subs).filter(function (s) { return M.packs[s]; });
  }
  /* screens that use every subject of the year */
  var HEAVY = /^#\/(midterm|prep|progress|mistakes|weak|review|find|practice\/?$|practice$|smart|planner|labs|resume|reminders)(\/|$)/;
  function heavy(h) { return HEAVY.test(h) && !/^#\/practice\/[^/]+/.test(h); }
  function yearMissing() {
    var M = S.manifest; if (!M) return [];
    return (M.programs[S.program] || []).filter(function (s) { return M.packs[s] && !S.loadedSubjects[s]; });
  }
  /* the rest of the year, fetched quietly after the first screen is up */
  var yearP = null;
  function loadYear() {
    if (yearP) return yearP;
    var M = S.manifest, miss = yearMissing();
    if (!miss.length) { S.yearReady = true; return (yearP = Promise.resolve()); }
    yearP = Promise.all(miss.map(function (s) { return getJSON(M.packs[s].f).then(function (d) { return [s, d]; }); })).then(function (all) {
      all.forEach(function (x) { S.loadedSubjects[x[0]] = 1; merge(x[1]); });
      S.yearReady = true;
      try { if (window.SinaBeta && SinaBeta.reindex) SinaBeta.reindex(); if (S._reasonReset) S._reasonReset(); } catch (e) {}
      document.dispatchEvent(new CustomEvent("sina:data"));
    });
    return yearP;
  }
  S.whenYear = loadYear;
  /* the subject a link needs: lecture pages, subject pages and practice */
  function needFor(M, h) {
    var m;
    if ((m = /^#\/lecture\/([^/?]+)/.exec(h)) && M.lec[m[1]]) return M.lec[m[1]][0];
    if ((m = /^#\/(?:subject|practice)\/([^/?]+)/.exec(h)) && M.packs[m[1]]) return m[1];
    return null;
  }
  /* subjects from another year opened during this visit (kept for the tab's life) */
  function extra() { try { return JSON.parse(sessionStorage.getItem("sina:extraSubs") || "[]"); } catch (e) { return []; } }
  /* every lecture exists in the index, so titles, links and counts of lectures stay right for subjects not loaded */
  function stubs(M) {
    Object.keys(M.lec).forEach(function (id) {
      if (!S.lectures[id]) S.lectures[id] = { title: M.lec[id][1], subject: M.lec[id][0], mcqs: [], cards: [], summary: [], _stub: true };
    });
  }
  /* opening a lecture or subject that is not loaded: load it by restarting once on the same link.
     Registered before the app, so the app never draws "not found" first. */
  var waiting = false;
  window.addEventListener("hashchange", function (e) {
    if (waiting) { e.stopImmediatePropagation(); return; }
    if (S.manifest && heavy(location.hash) && !S.yearReady) {
      e.stopImmediatePropagation(); waiting = true;
      var t = setTimeout(function () { if (box) { box.hidden = false; box.classList.remove("out"); } }, 150);
      loadYear().then(function () {
        clearTimeout(t); waiting = false; if (box) box.hidden = true;
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      }, function () { clearTimeout(t); waiting = false; if (box) box.hidden = true; });
      return;
    }
    var M = S.manifest, need = M && needFor(M, location.hash);
    if (!need || S.loadedSubjects[need]) return;
    e.stopImmediatePropagation();
    var x = extra(); if (x.indexOf(need) < 0) x.push(need);
    try { sessionStorage.setItem("sina:extraSubs", JSON.stringify(x)); } catch (er) {}
    if (box) { box.hidden = false; box.classList.remove("out"); }
    location.reload();
  });
  function fail(e) {
    clearTimeout(showT);
    if (box) { box.hidden = false; box.innerHTML = '<p class="boot-err">Sina could not load. Check your connection, then <a href="">try again</a>.</p>'; }
    console.error(e);
  }

  getJSON("data/manifest.json", { cache: "no-cache" }).then(function (M) {
    S.manifest = M;
    var subs = wanted(M), files = [M.core].concat(subs.map(function (s) { return M.packs[s]; }));
    total = files.reduce(function (a, f) { return a + f.b; }, 0) || 1; got = 0;
    return Promise.all(files.map(function (f) { return getJSON(f.f); })).then(function (all) {
      all.forEach(merge); stubs(M);
      S.paperQs = S.paperQs || {}; (S.papers || []).forEach(function (p) { if (p._qs) S.paperQs[p.id] = p.questions; });
      /* keep the offline copy tidy: drop packs from older versions */
      if (window.caches) caches.open("sina-data").then(function (c) {
        var keep = {}; files.concat(Object.keys(M.packs).map(function (s) { return M.packs[s]; })).forEach(function (f) { keep[f.f] = 1; });
        c.keys().then(function (ks) { ks.forEach(function (r) { var p = new URL(r.url).pathname.replace(/^.*?\/data\//, "data/"); if (/^data\/(core|p\/)/.test(p) && !keep[p]) c.delete(r); }); });
      }).catch(function () {});
    });
  }).then(function () {
    return runScripts(APP);
  }).then(function () {
    clearTimeout(showT);
    if (box) { if (shown) { box.classList.add("out"); setTimeout(function () { box.hidden = true; }, 350); } else box.hidden = true; }
    S.yearReady = !yearMissing().length;
    /* until the whole year is here, year totals (midterm progress, per-lecture scores) stay hidden instead of showing partial numbers */
    if (!S.yearReady) document.documentElement.classList.add("sina-partial");
    function unhide() { document.documentElement.classList.remove("sina-partial"); }
    /* the year is complete: redraw the home screen (if it is showing and the student is not busy), then show the totals */
    function finishYear() {
      var home = !location.hash.replace(/^#\/?$/, "");
      var busy = document.querySelector(".is-open, .rdlg, #welcome:not([hidden])") || (document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName));
      if (home && busy) { window.addEventListener("hashchange", function () { setTimeout(unhide, 0); }, { once: true }); return; }
      if (home) { var y = window.scrollY; window.dispatchEvent(new HashChangeEvent("hashchange")); window.scrollTo(0, y); }
      unhide();
    }
    var later = window.requestIdleCallback || function (f) { setTimeout(f, 300); };
    later(function () {
      loadYear().then(finishYear).catch(function (e) { console.error(e); });
    });
    /* choosing a year that is not loaded yet: load it by restarting once (catches every way the year gets saved) */
    var set = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      set.apply(this, arguments);
      if (this !== window.localStorage || k !== "sina:program") return;
      var id = null; try { id = JSON.parse(v); } catch (e) {}
      var M = S.manifest;
      if (M && M.programs[id] && id !== S.program) {
        /* a new year: fetch its subjects in the background, then redraw */
        S.program = id; S.yearReady = false; yearP = null;
        document.documentElement.classList.add("sina-partial");
        loadYear().then(finishYear);
      }
    };
  }).catch(fail);
})();
