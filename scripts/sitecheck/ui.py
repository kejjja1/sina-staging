#!/usr/bin/env python3
"""Browser crawl of the Sina site: every route, subject, lecture tab and past paper, plus the main student flows.

Usage (from the repo root, with the site served on http://127.0.0.1:8765/):
  python3 scripts/sitecheck/ui.py --vp desktop            crawl at 1280x900
  python3 scripts/sitecheck/ui.py --vp phone              crawl at 390x844 (touch, mobile)
  python3 scripts/sitecheck/ui.py --summary               merge the results of both and print the table
Options:
  --programs y2-anglo,y1-anglo   which years (default: every year that has subjects)
  --quick                        2 lectures and 3 papers per subject instead of all
  --resume                       keep earlier results and skip finished tasks (after a crash or a stop)
  --only flows,crawl,dark,buttons,fresh   run only these parts
  --date 2026-12-22T10:00:00     the date the browser sees (fixed, so countdowns and Clinidle are stable)
  --base http://127.0.0.1:8765/
Results: scripts/sitecheck/out/ui-<vp>.jsonl (one line per view or flow), screenshots of failures in out/shots/.
"""
import argparse, json, os, re, sys, time, traceback
from pathlib import Path
from collections import defaultdict, OrderedDict

ROOT = Path(__file__).resolve().parents[2]
HERE = ROOT / "scripts" / "sitecheck"
OUT = HERE / "out"
SHOTS = OUT / "shots"
CHECK_JS = (HERE / "checks.js").read_text()

FAKE_DATE = """(() => { const T = new Date('%s').getTime(); const D = Date; const off = T - D.now();
  class FD extends D { constructor(...a){ if(a.length) super(...a); else super(D.now()+off); } static now(){ return D.now()+off; } }
  window.Date = FD; })();"""
SEED = """(() => { try { const L = localStorage, s = (k, v) => { if (L.getItem(k) === null) L.setItem(k, JSON.stringify(v)); };
  s('sina:program', %s); s('sina:welcomed', true); s('sina:yearAsked', '1'); s('sina:tourDone', true); s('sina:theme', %s); } catch (e) {} })();"""
INSTRUMENT = """(() => {
  window.__sc = { opens: 0, prints: 0, shares: 0, clips: 0 };
  window.open = function () { window.__sc.opens++; return null; };
  window.print = function () { window.__sc.prints++; };
  try { Object.defineProperty(navigator, 'share', { value: function () { window.__sc.shares++; return Promise.resolve(); }, configurable: true }); } catch (e) {}
  try { if (navigator.clipboard) navigator.clipboard.writeText = function () { window.__sc.clips++; return Promise.resolve(); }; } catch (e) {}
})();"""
SETTLE_JS = """(maxMs) => new Promise((res) => { let last = performance.now(); const t0 = last;
  const mo = new MutationObserver(() => { last = performance.now(); });
  mo.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
  const tick = () => { const now = performance.now(); if ((now - last > 110 && !document.querySelector('#boot:not([hidden])')) || now - t0 > maxMs) { mo.disconnect(); res(Math.round(now - t0)); } else setTimeout(tick, 30); };
  setTimeout(tick, 50); })"""
NOT_FOUND = ("Page not found", "Not built yet")
GATED = {"labs", "planner", "smart"}           # routes that are off for students: "not found" is expected
SKIP_ROUTES = {"#/smart/enable/sina-smart-beta", "#/smart/disable", "#/tour", "#/labs"}   # change state: visited at the end on purpose
VIEWPORTS = {"desktop": dict(viewport={"width": 1280, "height": 900}),
             "phone": dict(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, device_scale_factor=2)}


def jload(rel):
    return json.loads((ROOT / rel).read_text())


class Data:
    """What the crawl needs to know about the built data."""
    def __init__(self):
        self.M = jload("data/manifest.json")
        self.S = jload(self.M["core"]["f"])
        self.L = {}
        for sid, p in self.M["packs"].items():
            d = jload(p["f"])
            for lid, lec in (d.get("lectures") or {}).items():
                v = lec.get("visual") or {}
                self.L[lid] = dict(subject=lec.get("subject"), title=lec.get("title"), nq=len(lec.get("mcqs") or []),
                                   visual=bool(v), hy=bool(lec.get("highYield")), res=bool(lec.get("resources")),
                                   cards=len(lec.get("cards") or []), deeper=bool(lec.get("deeper")))
        self.subjects = {s["id"]: s for s in self.S.get("subjects", [])}

    def programs(self):
        return [p for p, subs in self.M["programs"].items() if any(self.subjects.get(s, {}).get("groups") for s in subs)]

    def subs(self, prog):
        """open subjects (status "later" subjects are closed on purpose: js/app.js removes their groups)"""
        return [s for s in self.M["programs"].get(prog, []) if self.subjects.get(s, {}).get("groups") and self.subjects[s].get("status") != "later"]

    def closed(self, prog):
        return [s for s in self.M["programs"].get(prog, []) if self.subjects.get(s, {}).get("status") == "later"]

    def lectures(self, sid):
        out = []
        for g in self.subjects[sid].get("groups", []):
            for it in g.get("items", []):
                if it["id"] in self.L:
                    out.append(it["id"])
        return out

    def sections(self, sid):
        lecs = [self.L[x] for x in self.lectures(sid)]
        secs = ["lectures", "questions"]
        if any(l["visual"] for l in lecs): secs.append("visual")
        if any(l["hy"] for l in lecs): secs.append("highyield")
        if any(l["res"] for l in lecs): secs.append("resources")
        if any(p.get("subject") == sid for p in self.S.get("papers", [])): secs.append("papers")
        return secs

    def papers(self, prog):
        subs = set(self.M["programs"].get(prog, []))
        out = []
        for p in self.S.get("papers", []):
            s = p.get("subject")
            if s in subs or (s not in self.subjects and (s.startswith("y1") == prog.startswith("y1"))):
                out.append(p["id"])
        return out

    def static_routes(self):
        """every complete "#/..." literal in the app's scripts"""
        found = set()
        for f in (ROOT / "js").glob("*.js"):
            for m in re.finditer(r"""(["'])(#/[A-Za-z0-9_\-/]*)\1""", f.read_text(errors="ignore")):
                r = m.group(2)
                if r.endswith("/") and r != "#/": continue
                found.add(r)
        return sorted(found)


class Run:
    def __init__(self, args, data):
        self.a, self.d = args, data
        self.vp = args.vp
        self.phone = self.vp == "phone"
        self.base = args.base.rstrip("/") + "/"
        OUT.mkdir(parents=True, exist_ok=True); SHOTS.mkdir(parents=True, exist_ok=True)
        self.res_path = OUT / ("ui-%s.jsonl" % self.vp)
        self.state_path = OUT / ("state-%s.json" % self.vp)
        self.done = set()
        self.shot_groups = set()
        if args.resume and self.state_path.exists():
            self.done = set(json.loads(self.state_path.read_text()).get("done", []))
            if self.res_path.exists():
                for line in self.res_path.read_text().splitlines():
                    try:
                        r = json.loads(line)
                        for i in r.get("issues", []):
                            if i.get("shot"): self.shot_groups.add(self.gkey(i))
                    except Exception: pass
        else:
            for p in (self.res_path, self.state_path): p.exists() and p.unlink()
            for f in SHOTS.glob(self.vp + "-*.png"): f.unlink()
        self.cur = None          # issues of the task running now
        self.dialog_mode = "accept"
        self.dialogs = 0
        self.tested_global = set()
        self.seen_links = set()
        self.closed_links = set()   # links on pages of subjects closed until after the exams
        self.static_nf = set()      # routes from the scripts that show "not found" for this year
        self.visited = set()
        self.t0 = time.time()
        self.nviews = 0

    # ---------- bookkeeping ----------
    def gkey(self, i):
        return "%s|%s|%s" % (i["c"], i.get("sel", ""), (i.get("msg", "")[:60] if not i.get("sel") else ""))

    def save_state(self):
        self.state_path.write_text(json.dumps({"done": sorted(self.done)}))

    def record(self, key, kind, prog, route, issues, extra=None):
        rec = {"key": key, "kind": kind, "vp": self.vp, "prog": prog, "route": route, "issues": issues, "t": round(time.time() - self.t0, 1)}
        if extra: rec.update(extra)
        with self.res_path.open("a") as f:
            f.write(json.dumps(rec, ensure_ascii=False) + "\n")
        self.done.add(key); self.save_state()

    def issue(self, c, lvl, msg, sel="", text=""):
        self.cur.append({"c": c, "lvl": lvl, "sel": sel, "text": text, "msg": msg})

    # ---------- browser ----------
    def new_context(self, browser, prog, theme="light", seed=True):
        ctx = browser.new_context(service_workers="block", reduced_motion="reduce", accept_downloads=True, **VIEWPORTS[self.vp])
        ctx.add_init_script(FAKE_DATE % self.a.date)
        if seed: ctx.add_init_script(SEED % (json.dumps(prog), json.dumps(theme)))
        ctx.add_init_script(INSTRUMENT)
        ctx.route(re.compile(r"^(?!https?://(127\.0\.0\.1|localhost)[:/]).*"), lambda r: r.abort())
        pg = ctx.new_page()
        pg.set_default_timeout(15000)
        pg.on("pageerror", lambda e: self.cur is not None and self.issue("page-error", "hard", str(e)[:300]))
        def con(m):
            if m.type != "error" or self.cur is None: return
            url = (m.location or {}).get("url", "")
            txt = m.text
            if re.search(r"net::ERR_FAILED|ERR_BLOCKED|Failed to load resource", txt) and url and not re.match(r"https?://(127\.0\.0\.1|localhost)", url): return
            if "Failed to load resource" in txt and "404" not in txt and "500" not in txt: return
            self.issue("console-error", "hard", (txt + (" @ " + url if url else ""))[:300])
        pg.on("console", con)
        def resp(r):
            if self.cur is None: return
            if r.status >= 400 and re.match(r"https?://(127\.0\.0\.1|localhost)", r.url):
                self.issue("request-failed", "hard", "%d %s" % (r.status, r.url.split("/", 3)[-1][:200]))
        pg.on("response", resp)
        def rfail(rq):
            if self.cur is None: return
            f = rq.failure or ""
            if re.match(r"https?://(127\.0\.0\.1|localhost)", rq.url) and "ERR_ABORTED" not in f:
                self.issue("request-failed", "hard", "%s %s" % (f, rq.url.split("/", 3)[-1][:200]))
        pg.on("requestfailed", rfail)
        def dlg(dl):
            self.dialogs += 1
            try:
                if dl.type == "beforeunload" or self.dialog_mode == "accept": dl.accept()
                else: dl.dismiss()
            except Exception: pass
        pg.on("dialog", dlg)
        ctx.on("page", lambda p2: (setattr(self, "dialogs", self.dialogs + 1), p2.close()))
        pg.on("download", lambda dl: setattr(self, "dialogs", self.dialogs + 1))
        return ctx, pg

    def boot(self, pg, route="#/"):
        pg.goto(self.base + route, wait_until="load")
        self.wait_app(pg)

    def wait_app(self, pg):
        pg.wait_for_function("() => window.SINA && SINA.manifest && document.querySelector('#app') && document.querySelector('#app').children.length > 0", timeout=30000)
        try: pg.evaluate("() => (window.SINA && SINA.whenYear) ? SINA.whenYear() : null")
        except Exception: pass
        self.settle(pg)

    def settle(self, pg, ms=2500):
        try: return pg.evaluate(SETTLE_JS, ms)
        except Exception:
            try: pg.wait_for_load_state("load"); self.wait_app(pg)
            except Exception: pass

    def nav(self, pg, route):
        try:
            pg.evaluate("r => { if (location.hash === r) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = r; }", route)
        except Exception:
            pass
        self.settle(pg)
        try:
            if pg.evaluate("() => !!(window.SINA && SINA.manifest)") is False: self.wait_app(pg)
        except Exception:
            pg.wait_for_load_state("load"); self.wait_app(pg)

    def js(self, pg, code, arg=None):
        return pg.evaluate(code, arg) if arg is not None else pg.evaluate(code)

    def shoot(self, pg, issues, tag):
        """screenshot each failure group once per viewport, with the element outlined"""
        for i in issues:
            if i["lvl"] != "hard": continue
            g = self.gkey(i)
            if g in self.shot_groups: continue
            self.shot_groups.add(g)
            name = "%s-%03d-%s.png" % (self.vp, len(self.shot_groups), re.sub(r"[^a-z0-9]+", "-", (i["c"] + "-" + tag).lower())[:70])
            try:
                if i.get("mk"):
                    pg.evaluate("""mk => { const e = document.querySelector('[data-sc="' + mk + '"]'); if (!e) return;
                        e.scrollIntoView({ block: 'center', inline: 'nearest' }); e.style.outline = '3px solid red'; e.style.outlineOffset = '1px'; }""", i["mk"])
                pg.screenshot(path=str(SHOTS / name))
                if i.get("mk"):
                    pg.evaluate("mk => { const e = document.querySelector('[data-sc=\"' + mk + '\"]'); if (e) { e.style.outline = ''; e.style.outlineOffset = ''; } }", i["mk"])
                i["shot"] = "out/shots/" + name
            except Exception:
                pass

    # ---------- one view ----------
    def check_view(self, pg, prog, route, kind="view", key=None, expect_ok=True, contrast=False, label=None):
        key = key or "%s:%s:%s" % (kind, prog, route)
        if key in self.done: return None
        self.cur = []
        t = time.time()
        try:
            self.nav(pg, route)
            r = pg.evaluate(CHECK_JS, {"phone": self.phone, "contrast": contrast})
        except Exception as e:
            self.issue("checker-error", "warn", "%s: %s" % (type(e).__name__, str(e)[:200]))
            r = {"issues": [], "links": [], "h1": "", "textLen": 0}
            try: self.boot(pg, "#/")
            except Exception: pass
        issues = self.cur + r["issues"]
        seg = route.replace("#/", "").split("/")[0]
        if r.get("h1") in NOT_FOUND and kind == "static" and seg not in GATED:
            self.static_nf.add((prog, route))
            issues.append({"c": "route-not-found-unlinked", "lvl": "warn", "sel": "#app h1", "text": r["h1"], "msg": "written in the scripts but shows '%s' for this year (a problem only if a page links to it)" % r["h1"]})
        elif r.get("h1") in NOT_FOUND and kind == "closed-link":
            issues.append({"c": "closed-subject-dead-link", "lvl": "warn", "sel": "#app h1", "text": r["h1"], "msg": "a link on a closed subject's lecture page shows '%s'" % r["h1"]})
        elif r.get("h1") in NOT_FOUND and expect_ok:
            issues.append({"c": "route-not-found", "lvl": "warn" if seg in GATED else "hard", "sel": "#app h1", "text": r["h1"], "msg": "shows '%s'" % r["h1"]})
        elif r.get("textLen", 1) < 15 and expect_ok:
            issues.append({"c": "empty-view", "lvl": "hard", "sel": "#app", "text": "", "msg": "the page has almost no text"})
        for l in r.get("links", []): (self.closed_links if kind == "closed" else self.seen_links).add((prog, l))
        self.visited.add((prog, route.rstrip("/")))
        self.shoot(pg, issues, label or route)
        self.cur = None
        self.nviews += 1
        self.record(key, kind, prog, route, issues, {"ms": int((time.time() - t) * 1000), "h1": r.get("h1", "")})
        if self.nviews % 50 == 0:
            print("  [%s] %d views, %.0fs" % (self.vp, self.nviews, time.time() - self.t0), flush=True)
        return issues

    # ---------- flows ----------
    def flow(self, name, prog, pg, fn):
        key = "flow:%s:%s" % (prog, name)
        if key in self.done: return
        self.cur = []
        t = time.time()
        info = {}
        try:
            info = fn(pg) or {}
        except Exception as e:
            self.issue("flow-error", "hard", "%s: %s" % (type(e).__name__, str(e).splitlines()[0][:240]))
            try: pg.screenshot(path=str(SHOTS / ("%s-flow-%s-%s.png" % (self.vp, prog, re.sub(r"[^a-z0-9]+", "-", name.lower())))))
            except Exception: pass
            try: self.boot(pg, "#/")
            except Exception: pass
        issues = self.cur
        for i in issues:
            if i["lvl"] == "hard" and not i.get("shot"):
                g = self.gkey(i)
                if g not in self.shot_groups:
                    self.shot_groups.add(g)
                    nm = "%s-flow-%s-%s-%d.png" % (self.vp, prog, re.sub(r"[^a-z0-9]+", "-", name.lower())[:40], len(self.shot_groups))
                    try: pg.screenshot(path=str(SHOTS / nm)); i["shot"] = "out/shots/" + nm
                    except Exception: pass
        self.cur = None
        print("  [%s] flow %-28s %s %d issue(s) %.1fs" % (self.vp, name, prog, len(issues), time.time() - t), flush=True)
        self.record(key, "flow", prog, name, issues, {"info": info, "ms": int((time.time() - t) * 1000)})

    def store_count(self, pg, key):
        return pg.evaluate("k => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v && typeof v === 'object' ? Object.keys(v).length : (v ? 1 : 0); } catch (e) { return -1; } }", key)

    def click(self, pg, sel, settle=True):
        ok = pg.evaluate("s => { const e = document.querySelector(s); if (!e) return false; e.click(); return true; }", sel)
        if settle: self.settle(pg, 1500)
        return ok

    STEP_JS = """() => {
      const q = (s) => document.querySelector(s);
      if (q('#again') || q('.exam-result')) return 'end';
      const opts = [...document.querySelectorAll('#app .opt:not(.static)')].filter(o => !o.closest('.follow'));
      const answered = opts.some(o => o.classList.contains('correct') || o.disabled);
      if (opts.length && !answered) {
        opts[0].click();
        const c = q('#chk'); if (c && !c.disabled) c.click();
        return 'answered';
      }
      const nx = q('#qnext') || q('#fwd'); if (nx) { nx.click(); return 'next'; }
      return 'stuck';
    }"""

    def run_quiz(self, pg, max_q, what):
        """answer every question of the quiz on screen, check feedback after each one; returns (answered, end reached)"""
        answered, steps = 0, 0
        while steps < max_q * 3 + 10:
            steps += 1
            s = pg.evaluate(self.STEP_JS)
            self.settle(pg, 1200)
            if s == "end": return answered, True
            if s == "stuck":
                self.issue("quiz-stuck", "hard", "%s: no option, Next or score screen after %d answers" % (what, answered)); return answered, False
            if s == "answered":
                answered += 1
                fb = pg.evaluate("() => { const fb = document.getElementById('fb'); return [!!document.querySelector('#app .opt.correct'), fb ? fb.innerText.trim().length : -1]; }")
                if not fb[0]: self.issue("quiz-no-answer-shown", "hard", "%s q%d: no option marked correct after Check" % (what, answered))
                if fb[1] == 0: self.issue("quiz-no-explanation", "warn", "%s q%d: feedback area is empty" % (what, answered))
        self.issue("quiz-no-end", "hard", "%s: score screen never came after %d answers" % (what, answered))
        return answered, False

    SET_COUNT = """v => { const s = [...document.querySelectorAll('#app select.qt-count')].find(x => !x.classList.contains('qt-which')); if (!s) return false; if (s.value !== v) { s.value = v; s.dispatchEvent(new Event('change', { bubbles: true })); } return true; }"""

    def flow_lecture_quiz(self, prog, sid, lid):
        def fn(pg):
            self.nav(pg, "#/lecture/" + lid)
            self.nav(pg, "#/subject/%s/questions/%s" % (sid, lid))   # a lecture's questions start straight away
            if not pg.evaluate(self.SET_COUNT, "10"): self.issue("quiz-no-count", "warn", "no question count menu above the quiz")
            self.settle(pg)
            before = self.store_count(pg, "sina:asked")
            pos = pg.evaluate("() => (document.querySelector('#qgrid') || {}).textContent || ''")
            m = re.search(r"\d+\s*/\s*(\d+)", pos)
            if not m: self.issue("quiz-not-started", "hard", "no question bar after opening the lecture's questions"); return
            n_expected = int(m.group(1))
            answered, end = self.run_quiz(pg, n_expected + 2, lid)
            after = self.store_count(pg, "sina:asked")
            if end:
                marks = pg.evaluate("() => document.querySelectorAll('.recap-m').length")
                if marks != n_expected: self.issue("quiz-count-mismatch", "hard", "quiz said %d questions, the score screen lists %d" % (n_expected, marks))
                if answered != n_expected: self.issue("quiz-count-mismatch", "hard", "quiz said %d questions, %d were answered before the score screen" % (n_expected, answered))
                self.cur.extend([dict(i, c="end-screen-" + i["c"]) for i in pg.evaluate(CHECK_JS, {"phone": self.phone, "contrast": False})["issues"] if i["lvl"] == "hard"])
                if pg.evaluate("() => !!document.querySelector('#again')"):
                    self.click(pg, "#again")
                    if not pg.evaluate("() => /1\\s*\\/\\s*\\d+/.test((document.querySelector('#qgrid') || {}).textContent || '')"): self.issue("quiz-try-again", "hard", "Try again does not restart the quiz")
            if after - before < max(1, answered // 2): self.issue("progress-not-saved", "hard", "answered %d, sina:asked grew by %d" % (answered, after - before))
            pg.go_back(); self.settle(pg)
            h = pg.evaluate("() => location.hash")
            if h != "#/lecture/" + lid: self.issue("back-navigation", "hard", "Back from the quiz went to %s, expected #/lecture/%s" % (h, lid))
            if pg.evaluate("() => (document.querySelector('#app h1') || {}).textContent || ''") in NOT_FOUND: self.issue("back-navigation", "hard", "Back lands on a not-found page")
            return {"questions": n_expected, "answered": answered, "end": end, "stored": after - before}
        return fn

    def flow_exam(self, prog, sid, lid):
        def fn(pg):
            self.nav(pg, "#/subject/%s/questions" % sid)   # the picker
            pg.evaluate("""l => { document.querySelectorAll('#app .lchk').forEach(b => { const want = b.value === l; if (b.checked !== want) { b.checked = want; b.dispatchEvent(new Event('change', { bubbles: true })); } }); }""", lid)
            self.click(pg, '[data-k="count"] [data-v="10"]', False); self.click(pg, '[data-k="which"] [data-v="all"]', False); self.click(pg, '[data-k="mode"] [data-v="exam"]')
            lab = pg.evaluate("() => (document.querySelector('#qstart') || {}).textContent || ''")
            if not self.click(pg, "#qstart"): self.issue("quiz-no-start", "hard", "no Start button on the picker"); return
            if pg.evaluate("() => !!document.querySelector('#xgo')"): self.click(pg, "#xgo")
            n = pg.evaluate("() => document.querySelectorAll('.xg').length")
            if not n: self.issue("exam-not-started", "hard", "exam grid not shown after '%s'" % lab); return
            m = re.search(r"(\d+) question", lab)
            if m and int(m.group(1)) != n: self.issue("exam-count-mismatch", "hard", "Start said '%s', the exam has %d questions" % (lab, n))
            for k in range(n + 2):
                if pg.evaluate("() => !!document.querySelector('.exam-result')"): break
                pg.evaluate("() => { if (!document.querySelector('#app .opt.picked')) { const o = document.querySelector('#app .opt'); if (o) o.click(); } }")
                self.settle(pg, 800)
                self.click(pg, "#xn")
            if not pg.evaluate("() => !!document.querySelector('.exam-result')"): self.issue("exam-no-result", "hard", "no result after submitting %d questions" % n); return
            self.click(pg, "#xr-all")
            rv = pg.evaluate("() => document.querySelectorAll('#xrev .rev-item').length")
            if rv != n: self.issue("exam-review-count", "hard", "Show all answers lists %d of %d" % (rv, n))
            return {"questions": n}
        return fn

    def flow_casebank(self, prog):
        def fn(pg):
            info = {}
            self.nav(pg, "#/casebank")
            if not pg.evaluate("() => !!document.querySelector('.cb #cb-go')"):
                return {"skipped": "no case bank for this year"}
            seg = lambda k, v: self.click(pg, '[data-k="%s"] [data-v="%s"]' % (k, v))
            # filters and block sizes: the Start label must follow the counts
            pg.evaluate("() => { const b = document.querySelector('.cb-f[data-f=all]'); if (b && b.getAttribute('aria-pressed') !== 'true') b.click(); }"); self.settle(pg)
            for size in ("10", "20", "40"):
                seg("size", size)
                lab = pg.evaluate("() => (document.querySelector('.cb-sum') || {}).textContent + ' | ' + document.querySelector('#cb-go').textContent")
                pressed = pg.evaluate("s => (document.querySelector('[data-k=size] [data-v=\"' + s + '\"]') || {}).getAttribute && document.querySelector('[data-k=size] [data-v=\"' + s + '\"]').getAttribute('aria-pressed')", size)
                if not re.match(r"%s cases?\b" % size, lab): self.issue("casebank-size", "hard", "block size %s: the start bar says '%s'" % (size, lab))
                if pressed != "true": self.issue("casebank-size", "hard", "block size %s is not marked as chosen" % size)
            seg("size", "10")
            for f in ("unseen", "wrong", "marked", "all"):
                pg.evaluate("f => { document.querySelectorAll('.cb-f').forEach(b => { if (b.getAttribute('aria-pressed') === 'true' && b.dataset.f !== f) b.click(); }); }", f); self.settle(pg)
                self.click(pg, '.cb-f[data-f="%s"]' % f)
                pg.evaluate("f => { document.querySelectorAll('.cb-f').forEach(b => { if (b.getAttribute('aria-pressed') === 'true' && b.dataset.f !== f) b.click(); }); }", f); self.settle(pg)
                st = pg.evaluate("f => { const b = document.querySelector('.cb-f[data-f=\"' + f + '\"]'); return [b.getAttribute('aria-pressed'), +(b.querySelector('span') || {}).textContent, (document.querySelector('.cb-sum') || {}).textContent + ' | ' + document.querySelector('#cb-go').textContent, document.querySelector('#cb-go').disabled, [...document.querySelectorAll('.cb-f')].filter(x => x.getAttribute('aria-pressed') === 'true').map(x => x.dataset.f)]; }", f)
                info["filter_" + f] = st[1]
                want = min(10, st[1] or 0)
                m = re.match(r"(\d+) cases?\b", st[2])   # the start bar summary: "20 cases · Tutor · Untimed"
                got = int(m.group(1)) if m else 0
                if st[4] != [f]: self.issue("casebank-filter", "hard", "filter %s: chosen filters are %s" % (f, st[4]))
                elif got != want: self.issue("casebank-filter", "hard", "filter %s shows %s cases, the start bar says '%s'" % (f, st[1], st[2]))
            self.click(pg, '.cb-f[data-f="all"]')
            # every subject alone, then all
            subs = pg.evaluate("() => [...document.querySelectorAll('.cb-sub input')].map(i => [i.value, i.closest('label').querySelector('.cb-sn').textContent])")
            info["subjects"] = len(subs)
            for sid, name in subs + [("*", "All subjects")]:
                for k in range(len(subs) * 2 + 2):   # each tick redraws the page, so one box at a time
                    more = pg.evaluate("""s => { const i = [...document.querySelectorAll('.cb-sub input')].find(i => i.checked !== (s === '*' || i.value === s));
                        if (!i) return false; i.checked = !i.checked; i.dispatchEvent(new Event('change', { bubbles: true })); return true; }""", sid)
                    self.settle(pg, 800)
                    if not more: break
                ch = pg.evaluate("() => [...document.querySelectorAll('.cb-sub input')].filter(i => i.checked).map(i => i.value)")
                if (sid != "*" and ch != [sid]) or (sid == "*" and len(ch) != len(subs)): self.issue("casebank-subject-pick", "hard", "picked %s, checked boxes are %s" % (sid, ch)); continue
                lab = pg.evaluate("() => [document.querySelector('#cb-go').textContent, document.querySelector('#cb-go').disabled]")
                if lab[1]: self.issue("casebank-subject-empty", "hard", "%s alone: Start is disabled ('%s')" % (name, lab[0])); continue
                self.click(pg, "#cb-go")
                meta = pg.evaluate("() => (document.querySelector('.quiz-top .meta') || {}).textContent || ''")
                if (name if sid != "*" else "All subjects") not in meta: self.issue("casebank-subject-block", "hard", "%s alone: block header says '%s'" % (name, meta))
                if not pg.evaluate("() => !!document.querySelector('.case-box')"): self.issue("casebank-no-case", "hard", "%s: block shows no case" % name)
                pg.go_back(); self.settle(pg)
                if not pg.evaluate("() => !!document.querySelector('.cb #cb-go')"): self.issue("casebank-back", "hard", "Back from a block did not return to the case bank (hash %s)" % pg.evaluate("() => location.hash")); self.nav(pg, "#/casebank")
            # a 10-case block in each mode, to the end
            for mode in ("tutor", "exam"):
                for timed in ("untimed", "timed"):
                    self.nav(pg, "#/casebank"); seg("mode", mode); seg("timed", timed); seg("size", "10")
                    pg.evaluate("() => { const b = document.querySelector('.cb-f[data-f=all]'); if (b && b.getAttribute('aria-pressed') !== 'true') b.click(); }"); self.settle(pg)
                    before = self.store_count(pg, "sina:vb")
                    self.click(pg, "#cb-go")
                    what = "case bank %s %s" % (mode, timed)
                    meta = pg.evaluate("() => (document.querySelector('.quiz-top .meta') || {}).textContent || ''")
                    if "10 cases" not in meta or mode not in meta or (timed == "timed") != ("timed" in meta): self.issue("casebank-block-label", "hard", "%s: header says '%s'" % (what, meta))
                    if mode == "tutor":
                        if timed == "timed":
                            c1 = pg.evaluate("() => { const c = document.querySelector('#cb-clock'); return c && !c.hidden ? c.textContent : null; }")
                            pg.wait_for_timeout(1300)
                            c2 = pg.evaluate("() => (document.querySelector('#cb-clock') || {}).textContent")
                            if not c2 or c1 == c2: self.issue("casebank-clock", "hard", "%s: clock not running (%s, %s)" % (what, c1, c2))
                        pg.evaluate("() => { const m = document.querySelector('#qmark'); if (m) m.click(); }"); self.settle(pg)
                        answered, end = self.run_quiz(pg, 10, what)
                        if answered != 10: self.issue("casebank-block-length", "hard", "%s: answered %d cases, expected 10" % (what, answered))
                    else:
                        if timed == "timed":
                            t1 = pg.evaluate("() => (document.querySelector('#xt') || {}).textContent"); pg.wait_for_timeout(1300)
                            t2 = pg.evaluate("() => (document.querySelector('#xt') || {}).textContent")
                            if not t1 or t1 == t2: self.issue("casebank-clock", "hard", "%s: exam clock not running (%s, %s)" % (what, t1, t2))
                            if t1 and not t1.startswith("15:") and not t1.startswith("14:"): self.issue("casebank-clock", "warn", "%s: 10 timed cases start at %s, expected 15:00" % (what, t1))
                        n = pg.evaluate("() => document.querySelectorAll('.xg').length")
                        if n != 10: self.issue("casebank-block-length", "hard", "%s: exam grid has %d cases" % (what, n))
                        for k in range(n + 1):
                            pg.evaluate("() => { const o = document.querySelector('#app .opt'); if (o && !document.querySelector('#app .opt.picked')) o.click(); }"); self.settle(pg, 600)
                            pk = pg.evaluate("() => document.querySelectorAll('#app .opt.picked').length")
                            if pk != 1 and k < n: self.issue("casebank-exam-pick", "hard", "%s case %d: %d options picked after one tap" % (what, k + 1, pk));
                            if not self.click(pg, "#xn"): break
                            if pg.evaluate("() => !!document.querySelector('.exam-result')"): break
                        end = pg.evaluate("() => !!document.querySelector('.exam-result')")
                        if not end: self.issue("casebank-no-result", "hard", "%s: no result screen" % what)
                        else:
                            self.click(pg, "#xr-all")
                            rv = pg.evaluate("() => document.querySelectorAll('#xrev .rev-item').length")
                            if rv != 10: self.issue("casebank-review", "hard", "%s: review lists %d of 10 cases" % (what, rv))
                            src = pg.evaluate("() => document.querySelectorAll('#xrev .case-box').length")
                            if src != rv: self.issue("casebank-review", "warn", "%s: %d of %d reviewed cases show their story" % (what, src, rv))
                    grew = self.store_count(pg, "sina:vb") - before
                    info[what] = grew
                    if grew < 8: self.issue("casebank-not-saved", "hard", "%s: sina:vb grew by %d after 10 cases" % (what, grew))
            # the counts on the case bank page follow what was done
            self.nav(pg, "#/casebank")
            meta = pg.evaluate("() => (document.querySelector('.cb-prog-t') || {}).textContent || ''")
            m = re.search(r"(\d+) of \d+ cases done", meta)
            vb = self.store_count(pg, "sina:vb")
            if not m or int(m.group(1)) != vb: self.issue("casebank-done-count", "hard", "page says '%s', saved results: %d" % (meta.strip(), vb))
            mk = pg.evaluate("() => +(document.querySelector('.cb-f[data-f=marked] span') || {}).textContent")
            if mk < 1: self.issue("casebank-marked", "hard", "a case was marked in a tutor block, the Marked filter shows %s" % mk)
            info["vb"] = vb
            return info
        return fn

    def flow_clinidle(self, prog):
        def fn(pg):
            self.nav(pg, "#/clinidle")
            if pg.evaluate("() => (document.querySelector('#app h1') || {}).textContent") in NOT_FOUND: return {"skipped": "Clinidle is off for this year/date"}
            if not self.click(pg, '[data-a="start"]'):
                return {"note": "no Play button (already played or no case today)"}
            guesses = 0
            for k in range(80):
                st = pg.evaluate("""() => { const q = s => document.querySelector(s);
                  if (q('[data-a="debrief"]')) { q('[data-a="debrief"]').click(); return 'debrief'; }
                  if (q('[data-a="next"]')) { q('[data-a="next"]').click(); return 'next'; }
                  if (q('[data-a="skip"]')) { q('[data-a="skip"]').click(); return 'skip'; }
                  if (q('#wl-g')) return 'guess'; return 'none'; }""")
                self.settle(pg, 1000)
                if st == "debrief": break
                if st == "none": self.issue("clinidle-stuck", "hard", "no answer box, Next or debrief after %d guesses" % guesses); return
                if st == "guess":
                    ok = False
                    for pre in ("a", "an", "ca", "hy", "in", "ch", "pn", "my", "ac", "re", "s", "e", "m", "p", "c", "t"):
                        pg.fill("#wl-g", pre); self.settle(pg, 500)
                        ok = pg.evaluate("() => { const li = document.querySelector('.wl-list li[data-v]:not(.used)'); if (!li) return false; li.click(); return true; }")
                        if ok: break
                    if not ok: self.issue("clinidle-no-suggestions", "hard", "no answer list for any of 16 common first letters"); return
                    self.settle(pg, 400)
                    if not pg.evaluate("() => { const b = document.querySelector('.wl-field button'); if (!b || b.disabled) return false; b.click(); return true; }"):
                        self.issue("clinidle-guess-disabled", "hard", "Guess stays disabled after picking from the list"); return
                    guesses += 1
            if not pg.evaluate("() => !!document.querySelector('.wl-st-h')"): self.issue("clinidle-no-debrief", "hard", "debrief did not open"); return
            saved = pg.evaluate("() => Object.keys(localStorage).filter(k => /wardle|clinidle|wl/i.test(k)).length")
            if not saved: self.issue("clinidle-not-saved", "warn", "no Clinidle key in localStorage after a round")
            pg.evaluate("() => { const b = document.querySelector('[data-a=\"all\"]'); if (b) b.click(); }"); self.settle(pg)
            self.cur.extend([i for i in pg.evaluate(CHECK_JS, {"phone": self.phone, "contrast": False})["issues"] if i["lvl"] == "hard"])
            return {"guesses": guesses}
        return fn

    def flow_search(self, prog):
        def fn(pg):
            info = {}
            for qy in ("heart", "cranial nerve", "asthma", "insulin", "zzqxv"):
                self.nav(pg, "#/")
                if self.phone: self.click(pg, "#search-toggle")
                if not pg.evaluate("() => { const i = document.querySelector('#search-input'); if (!i) return false; const r = i.getBoundingClientRect(); return r.width > 20; }"):
                    self.issue("search-hidden", "hard", "search box not visible (query %s)" % qy); continue
                pg.fill("#search-input", qy); self.settle(pg, 1500)
                res = pg.evaluate("() => { const b = document.querySelector('#search-results'); return b ? [b.hidden, b.querySelectorAll('a[href], button').length, b.innerText.trim().slice(0, 80)] : null; }")
                info[qy] = res and res[1]
                if qy == "zzqxv":
                    if res and not res[0] and res[1] > 0 and "No " not in res[2]: self.issue("search-nonsense-results", "warn", "'%s' gives %d results" % (qy, res[1]))
                    continue
                if not res or res[0] or res[1] == 0: self.issue("search-no-results", "hard", "'%s' gives no results (%s)" % (qy, res)); continue
                href = pg.evaluate("() => { const a = document.querySelector('#search-results a[href^=\"#/\"]'); if (!a) return null; const h = a.getAttribute('href'); a.click(); return h; }")
                self.settle(pg)
                h1 = pg.evaluate("() => (document.querySelector('#app h1') || {}).textContent || ''")
                if href and h1 in NOT_FOUND: self.issue("search-result-dead", "hard", "'%s' first result %s shows %s" % (qy, href, h1))
                if href and pg.evaluate("() => location.hash") != href: self.issue("search-result-nav", "warn", "'%s' first result %s, now at %s" % (qy, href, pg.evaluate("() => location.hash")))
                if pg.evaluate("() => { const b = document.querySelector('#search-results'); return b && !b.hidden; }"): self.issue("search-stays-open", "warn", "results list still open after choosing a result")
            return info
        return fn

    def flow_settings(self, prog):
        def fn(pg):
            self.nav(pg, "#/")
            self.click(pg, "#settings-btn")
            if not pg.evaluate("() => { const m = document.querySelector('#settings-menu'); return m && !m.hidden && m.getBoundingClientRect().height > 20; }"):
                self.issue("settings-menu", "hard", "settings menu did not open")
            for th in ("dark", "light"):
                self.click(pg, '[data-theme-choice="%s"]' % th)
                st = pg.evaluate("() => [document.documentElement.getAttribute('data-theme'), localStorage.getItem('sina:theme')]")
                if st[0] != th or th not in (st[1] or ""): self.issue("theme-choice", "hard", "chose %s, page has %s, saved %s" % (th, st[0], st[1]))
                if th == "dark": self.cur.extend([dict(i, c="settings-" + i["c"]) for i in pg.evaluate(CHECK_JS, {"phone": self.phone, "contrast": False})["issues"] if i["lvl"] == "hard"])
            pg.keyboard.press("Escape"); self.settle(pg)
            if pg.evaluate("() => { const m = document.querySelector('#settings-menu'); return m && !m.hidden; }"): self.issue("settings-menu-escape", "warn", "Escape does not close the settings menu")
            before = pg.evaluate("() => document.documentElement.getAttribute('data-theme')")
            self.click(pg, "#theme-dot")
            after = pg.evaluate("() => document.documentElement.getAttribute('data-theme')")
            if before == after: self.issue("theme-toggle", "hard", "the theme button did not switch (%s)" % before)
            self.click(pg, "#theme-dot")
            if pg.evaluate("() => document.documentElement.getAttribute('data-theme')") != before: self.issue("theme-toggle", "hard", "the theme button does not switch back")
            langs = pg.evaluate("() => [...document.querySelectorAll('#lang-items button, #lang-items [role=menuitemradio]')].map(b => [b.textContent.trim(), b.disabled || b.getAttribute('aria-disabled') === 'true'])")
            return {"languages": langs}
        return fn

    def flow_menu(self, prog):
        def fn(pg):
            self.nav(pg, "#/")
            opener = '#tabbar [data-t="more"]' if self.phone else "#menu-btn"
            if not pg.evaluate("s => { const b = document.querySelector(s); if (!b) return false; const r = b.getBoundingClientRect(); return r.width > 0 && r.height > 0; }", opener):
                opener = "#menu-btn"
            self.click(pg, opener)
            if not pg.evaluate("() => document.querySelector('#drawer').classList.contains('is-open')"): self.issue("menu-open", "hard", "menu did not open from %s" % opener); return
            self.cur.extend([dict(i, c="menu-" + i["c"]) for i in pg.evaluate(CHECK_JS, {"phone": self.phone, "contrast": False})["issues"] if i["lvl"] == "hard" and "drawer" in i.get("sel", "")])
            links = pg.evaluate("() => [...document.querySelectorAll('#drawer a[href]')].map(a => a.getAttribute('href'))")
            for l in links:
                if l.startswith("#/"): self.seen_links.add((prog, l))
            pg.evaluate("() => { const a = [...document.querySelectorAll('#drawer a[href^=\"#/\"]')].find(a => a.getAttribute('href') !== '#/'); if (a) a.click(); }"); self.settle(pg)
            if pg.evaluate("() => document.querySelector('#drawer').classList.contains('is-open')"): self.issue("menu-stays-open", "hard", "menu still open after choosing a page")
            if pg.evaluate("() => document.body.classList.contains('noscroll')"): self.issue("page-locked", "hard", "page cannot scroll after closing the menu (body.noscroll)")
            self.click(pg, opener); pg.keyboard.press("Escape"); self.settle(pg)
            if pg.evaluate("() => document.querySelector('#drawer').classList.contains('is-open')"): self.issue("menu-escape", "warn", "Escape does not close the menu")
            pg.evaluate("() => { if (document.querySelector('#drawer').classList.contains('is-open')) document.querySelector('#backdrop').click(); }"); self.settle(pg)
            return {"menu_links": len(links)}
        return fn

    def flow_backnav(self, prog, sid, lid):
        def fn(pg):
            self.nav(pg, "#/subject/" + sid)
            ok = pg.evaluate("l => { const a = document.querySelector('#app a[href=\"#/lecture/' + l + '\"]'); if (!a) return false; a.click(); return true; }", lid)
            self.settle(pg)
            if not ok: self.issue("subject-lecture-link", "hard", "no link to %s on #/subject/%s" % (lid, sid)); return
            if pg.evaluate("() => location.hash") != "#/lecture/" + lid: self.issue("lecture-link-nav", "hard", "clicking the lecture went to %s" % pg.evaluate("() => location.hash"))
            for tab in ("cards", "deeper", "summary"):
                self.click(pg, '#app .tab[data-tab="%s"]' % tab)
                want = "#/lecture/" + lid + ("" if tab == "summary" else "/" + tab)
                if pg.evaluate("() => location.hash") != want: self.issue("lecture-tab-nav", "hard", "tab %s went to %s" % (tab, pg.evaluate("() => location.hash")))
                if pg.evaluate("t => (document.querySelector('#app .tab[data-tab=\"' + t + '\"]') || {}).getAttribute && document.querySelector('#app .tab[data-tab=\"' + t + '\"]').getAttribute('aria-selected')", tab) != "true": self.issue("lecture-tab-state", "hard", "tab %s is not marked selected" % tab)
            for k in range(4): pg.go_back(); self.settle(pg)
            if pg.evaluate("() => location.hash") != "#/subject/" + sid: self.issue("back-navigation", "hard", "4x Back from the lecture tabs ends at %s, expected #/subject/%s" % (pg.evaluate("() => location.hash"), sid))
            self.nav(pg, "#/lecture/" + lid)
            self.click(pg, "#more-btn")
            if not pg.evaluate("() => { const m = document.querySelector('#more-menu'); return m && !m.hidden; }"): self.issue("lecture-more-menu", "hard", "the lecture's ... menu did not open")
            items = pg.evaluate("() => [...document.querySelectorAll('#more-menu a')].map(a => a.getAttribute('href'))")
            for h in items:
                if h and h.startswith("#/"): self.seen_links.add((prog, h))
            return {"more_items": len(items)}
        return fn

    def flow_welcome(self, browser, prog):
        """a brand-new visitor: welcome screen, year choice, tour, then the empty-state pages"""
        key = "flow:%s:welcome" % prog
        if key in self.done: return
        ctx, pg = self.new_context(browser, prog, seed=False)
        self.cur = []
        info = {}
        try:
            pg.goto(self.base + "#/", wait_until="load")
            pg.wait_for_function("() => window.SINA && SINA.manifest", timeout=30000)
            self.settle(pg)
            if not pg.evaluate("() => { const w = document.getElementById('welcome'); return !!w && !w.hidden; }"): self.issue("welcome-missing", "hard", "no welcome screen for a first visit")
            else:
                pg.wait_for_timeout(1300)
                ok = pg.evaluate("p => { const b = document.querySelector('#welcome [data-year=\"' + p + '\"]') || document.querySelector('#welcome #enter'); if (!b) return false; b.click(); return true; }", prog)
                if not ok: self.issue("welcome-no-year", "hard", "no year button on the welcome screen")
                pg.wait_for_timeout(700); self.settle(pg)
                st = pg.evaluate("() => [!!document.getElementById('welcome'), JSON.parse(localStorage.getItem('sina:program') || 'null'), !!document.querySelector('.tr-root')]")
                info["after_welcome"] = st
                if st[0]: self.issue("welcome-stays", "hard", "welcome screen still there after choosing a year")
                if st[1] != prog: self.issue("welcome-year-not-saved", "hard", "chose %s, saved %s" % (prog, st[1]))
                if st[2]:
                    for k in range(12):
                        nxt = pg.evaluate("""() => { const r = document.querySelector('.tr-root'); if (!r) return 'gone';
                           const bs = [...r.querySelectorAll('button')]; const b = bs.find(x => /next|got it|done|start|finish|close/i.test(x.textContent + ' ' + (x.getAttribute('aria-label') || '')) && !/skip/i.test(x.textContent));
                           if (!b) return 'nobutton'; b.click(); return b.textContent.trim().slice(0, 30); }""")
                        self.settle(pg, 1200)
                        if nxt in ("gone", "nobutton"): break
                    info["tour_end"] = nxt
                    if pg.evaluate("() => !!document.querySelector('.tr-root')"):
                        pg.evaluate("() => { const b = [...document.querySelectorAll('.tr-root button')].find(x => /skip|close|×/i.test(x.textContent + (x.getAttribute('aria-label') || ''))); if (b) b.click(); }"); self.settle(pg)
                    if pg.evaluate("() => !!document.querySelector('.tr-root')"): self.issue("tour-stuck", "hard", "the first-visit tour cannot be finished or closed")
                    if not pg.evaluate("() => localStorage.getItem('sina:tourDone')"): self.issue("tour-not-saved", "warn", "tour finished but sina:tourDone not saved")
                if pg.evaluate("() => document.body.classList.contains('noscroll')") and not pg.evaluate("() => !!document.querySelector('.tr-root, #welcome')"): self.issue("page-locked", "hard", "page left unscrollable after the welcome and tour")
        except Exception as e:
            self.issue("flow-error", "hard", "%s: %s" % (type(e).__name__, str(e).splitlines()[0][:200]))
        issues = self.cur
        if any(i["lvl"] == "hard" for i in issues):
            nm = "%s-flow-%s-welcome.png" % (self.vp, prog)
            try: pg.screenshot(path=str(SHOTS / nm)); issues[0]["shot"] = "out/shots/" + nm
            except Exception: pass
        self.cur = None
        print("  [%s] flow %-28s %s %d issue(s)" % (self.vp, "welcome", prog, len(issues)), flush=True)
        self.record(key, "flow", prog, "welcome", issues, {"info": info})
        # empty-state pages of a brand-new student
        for r in ("#/", "#/progress", "#/mistakes", "#/review", "#/weak", "#/cards", "#/resume", "#/casebank", "#/clinidle", "#/practice", "#/account", "#/ignored", "#/prep"):
            self.check_view(pg, prog, r, kind="fresh")
        ctx.close()

    # ---------- dead buttons ----------
    BTN_LIST = """() => {
      const sel = 'button, [role="button"], [role="tab"], [role="menuitem"], [role="menuitemradio"], [role="checkbox"], [role="switch"], summary, a[href="#"], a:not([href])[tabindex], input[type="checkbox"], input[type="radio"], input[type="button"], input[type="submit"]';
      const cssPath = (el) => { const parts = []; for (let e = el, d = 0; e && e.nodeType === 1 && d < 4 && e !== document.body; e = e.parentElement, d++) { let s = e.tagName.toLowerCase(); if (e.id && !/^(i|q|x)?\\d+$/.test(e.id)) { parts.unshift(s + '#' + e.id); break; } const cls = [...e.classList].filter(c => !/^(on|open|is-|picked|correct|wrong|done|cur|show|active|sel|first)/.test(c)).slice(0, 2); if (cls.length) s += '.' + cls.join('.'); parts.unshift(s); } return parts.join(' > '); };
      const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (!el.checkVisibility || el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) && r.right > 0 && r.left < innerWidth; };
      const seen = {}; const out = [];
      document.querySelectorAll(sel).forEach((el) => { if (!vis(el)) return; if (el.matches('#app .opt')) return;
        const sig = cssPath(el), t = (el.innerText || el.getAttribute('aria-label') || el.value || '').replace(/\\s+/g, ' ').trim().slice(0, 40);
        const k = sig + '|' + t; seen[k] = (seen[k] || 0) + 1; seen[sig] = (seen[sig] || 0) + 1;
        if (seen[sig] > 2) return;
        const current = el.getAttribute('aria-pressed') === 'true' || el.getAttribute('aria-selected') === 'true' || el.hasAttribute('aria-current') || /(^|\\s)(on|active|cur|current|sel|selected)(\\s|$)/.test(el.className);
        out.push({ sig, t, nth: seen[k] - 1, inApp: !!el.closest('#app'), current, disabled: !!(el.disabled || el.getAttribute('aria-disabled') === 'true') }); });
      return out; }"""
    BTN_ARM = """(b) => new Promise((res) => {
      const cssPath = (el) => { const parts = []; for (let e = el, d = 0; e && e.nodeType === 1 && d < 4 && e !== document.body; e = e.parentElement, d++) { let s = e.tagName.toLowerCase(); if (e.id && !/^(i|q|x)?\\d+$/.test(e.id)) { parts.unshift(s + '#' + e.id); break; } const cls = [...e.classList].filter(c => !/^(on|open|is-|picked|correct|wrong|done|cur|show|active|sel|first)/.test(c)).slice(0, 2); if (cls.length) s += '.' + cls.join('.'); parts.unshift(s); } return parts.join(' > '); };
      const sel = 'button, [role="button"], [role="tab"], [role="menuitem"], [role="menuitemradio"], [role="checkbox"], [role="switch"], summary, a[href="#"], a:not([href])[tabindex], input[type="checkbox"], input[type="radio"], input[type="button"], input[type="submit"]';
      const cands = [...document.querySelectorAll(sel)].filter(el => cssPath(el) === b.sig && (el.innerText || el.getAttribute('aria-label') || el.value || '').replace(/\\s+/g, ' ').trim().slice(0, 40) === b.t);
      const el = cands[b.nth]; if (!el) return res({ found: false });
      /* what a student could see: the page's markup (without our own marks) and the state of every form field */
      const snap = () => { const h = document.body.innerHTML.replace(/ data-sc="[^"]*"/g, ''); let x = 0; for (let i = 0; i < h.length; i++) x = (x * 31 + h.charCodeAt(i)) | 0;
        return x + ':' + h.length + ':' + [...document.querySelectorAll('input, select, textarea')].map(f => f.type === 'checkbox' || f.type === 'radio' ? (f.checked ? 1 : 0) : f.value.length).join(''); };
      const s0 = snap();
      const noisy = new Set();
      const mo0 = new MutationObserver((ms) => ms.forEach(m => noisy.add(m.target)));
      mo0.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
      setTimeout(() => {
        mo0.disconnect();
        const s1 = snap(), ambient = s0 !== s1;
        /* only real changes count: an attribute set again to the same value is not a change */
        let n = 0; const mo = new MutationObserver((ms) => ms.forEach(m => {
          if (m.attributeName === 'data-sc' || noisy.has(m.target)) return;
          if (m.type === 'attributes' && m.oldValue === m.target.getAttribute(m.attributeName)) return;
          if (m.type === 'characterData' && m.oldValue === m.target.data) return;
          n++; }));
        mo.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true, attributeOldValue: true, characterDataOldValue: true });
        const before = { h: location.hash, y: scrollY, x: scrollX, a: document.activeElement, t: document.title, ch: el.checked, o: JSON.stringify(window.__sc), open: el.open };
        window.__scB = { mo, before, el, nref: () => n, s1, ambient, snap };
        el.click();
        res({ found: true });
      }, 200);
    })"""
    BTN_READ = """(final) => { const B = window.__scB; if (!B) return null; if (final) B.mo.disconnect(); const b = B.before, el = B.el;
      const dom = B.ambient ? B.nref() > 0 : B.snap() !== B.s1;
      return { dom, hash: location.hash !== b.h, scroll: scrollY !== b.y || scrollX !== b.x, focus: document.activeElement !== b.a, title: document.title !== b.t,
        checked: el.checked !== b.ch, open: el.open !== b.open, inst: JSON.stringify(window.__sc) !== b.o, gone: !el.isConnected,
        disabled: !!(el.disabled || el.getAttribute('aria-disabled') === 'true'), invalid: !!(el.form && !el.form.checkValidity()) }; }"""

    BODY_SIG = """() => [...document.body.children].filter(e => e.id !== 'app' && e.getBoundingClientRect().height > 0 && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none').map(e => e.tagName + '#' + e.id + '.' + e.className).join('|') + '/' + document.body.className"""

    def buttons(self, pg, prog, name, setup):
        key = "buttons:%s:%s" % (prog, name)
        if key in self.done: return
        self.cur = []
        t = time.time()
        self.dialog_mode = "dismiss"
        dead, tested = [], 0
        try:
            setup(pg)
            lst = pg.evaluate(self.BTN_LIST)
            base_body = pg.evaluate(self.BODY_SIG)
            dirty = False
            for b in lst[:80]:
                if not b["inApp"]:
                    g = b["sig"] + "|" + b["t"]
                    if g in self.tested_global: continue
                    self.tested_global.add(g)
                if b["disabled"]: continue
                if dirty:
                    setup(pg); dirty = False
                    if pg.evaluate(self.BODY_SIG) != base_body:   # a dialog or menu left open by the last click: start clean
                        pg.reload(wait_until="load"); self.wait_app(pg); setup(pg)
                d0 = self.dialogs
                n0 = len(self.cur)
                try:
                    armed = pg.evaluate(self.BTN_ARM, b)
                except Exception:
                    dirty = True; continue
                if not armed.get("found"): continue
                tested += 1
                r = None
                for wait, final in ((350, False), (1200, True)):   # slow actions (building a file, a fetch) get a second look
                    pg.wait_for_timeout(wait)
                    try: r = pg.evaluate(self.BTN_READ, final)
                    except Exception:
                        r = {"nav": True}   # the page reloaded: that is a change
                        pg.wait_for_load_state("load"); self.wait_app(pg)
                    if r is None: r = {"nav": True}
                    if any(v for k, v in r.items() if k not in ("disabled", "invalid")) or self.dialogs != d0: break
                for i in self.cur[n0:]:   # errors raised by this click
                    if not i.get("sel"): i["sel"], i["text"], i["msg"] = b["sig"], b["t"], "after clicking it on %s: %s" % (name, i["msg"])
                changed = any(v for k, v in r.items() if k not in ("disabled", "invalid")) or self.dialogs != d0
                if not changed and not r.get("disabled"):
                    if r.get("invalid"): pass   # the browser asks to fill in a required field
                    elif b.get("current"): pass   # the tab or choice already selected
                    elif re.match(r"(?i)(collapse|expand|show|hide|clear|reset|turn all|select all|open all|close all)|(all|weak|not started|midterm)$", b["t"]):   # nothing left to do in this state
                        self.issue("button-noop-in-this-state", "warn", "click changes nothing on %s" % name, sel=b["sig"], text=b["t"])
                    else:
                        dead.append(b)
                        self.issue("dead-button", "hard", "click changes nothing on %s" % name, sel=b["sig"], text=b["t"])
                if changed:
                    pg.keyboard.press("Escape")
                    dirty = True
        except Exception as e:
            self.issue("checker-error", "warn", "buttons %s: %s: %s" % (name, type(e).__name__, str(e).splitlines()[0][:200]))
        self.dialog_mode = "accept"
        issues = self.cur
        self.cur = None
        if dead:
            try:
                setup(pg)
                nm = "%s-dead-%s-%s.png" % (self.vp, prog, re.sub(r"[^a-z0-9]+", "-", name.lower())[:50])
                pg.evaluate("""(bs) => { const cssPath = (el) => { const parts = []; for (let e = el, d = 0; e && e.nodeType === 1 && d < 4 && e !== document.body; e = e.parentElement, d++) { let s = e.tagName.toLowerCase(); if (e.id && !/^(i|q|x)?\\d+$/.test(e.id)) { parts.unshift(s + '#' + e.id); break; } const cls = [...e.classList].filter(c => !/^(on|open|is-|picked|correct|wrong|done|cur|show|active|sel|first)/.test(c)).slice(0, 2); if (cls.length) s += '.' + cls.join('.'); parts.unshift(s); } return parts.join(' > '); };
                    let first = null; document.querySelectorAll('button, [role], summary, a, input').forEach(el => { if (bs.some(b => b.sig === cssPath(el))) { el.style.outline = '3px solid red'; first = first || el; } }); if (first) first.scrollIntoView({ block: 'center' }); }""", dead)
                pg.screenshot(path=str(SHOTS / nm))
                for i in issues:
                    if i["c"] == "dead-button": i["shot"] = "out/shots/" + nm
            except Exception: pass
        print("  [%s] buttons %-30s %s tested %d, dead %d, %.1fs" % (self.vp, name[:30], prog, tested, len(dead), time.time() - t), flush=True)
        self.record(key, "buttons", prog, name, issues, {"tested": tested})

    # ---------- the whole run for one year ----------
    def program(self, browser, prog):
        d, only = self.d, self.a.only
        subs = d.subs(prog)
        lec_of = {s: d.lectures(s) for s in subs}
        sample = {s: (lec_of[s][:1] + lec_of[s][len(lec_of[s]) // 2: len(lec_of[s]) // 2 + 1]) if lec_of[s] else [] for s in subs}
        print("== %s %s: %d subjects, %d lectures" % (self.vp, prog, len(subs), sum(len(v) for v in lec_of.values())), flush=True)
        if "fresh" in only: self.flow_welcome(browser, prog)
        ctx, pg = self.new_context(browser, prog)
        self.cur = []
        self.boot(pg, "#/")
        self.cur = None
        s0 = next((s for s in subs if lec_of[s] and d.L[lec_of[s][0]]["nq"] >= 5), subs[0])
        l0 = lec_of[s0][0]

        if "flows" in only:
            self.flow("menu", prog, pg, self.flow_menu(prog))
            self.flow("settings and theme", prog, pg, self.flow_settings(prog))
            self.flow("search", prog, pg, self.flow_search(prog))
            self.flow("back navigation", prog, pg, self.flow_backnav(prog, s0, l0))
            for s in subs:
                for lid in sample[s]:
                    if d.L[lid]["nq"]: self.flow("quiz " + lid, prog, pg, self.flow_lecture_quiz(prog, s, lid))
                if sample[s] and d.L[sample[s][0]]["nq"] >= 3: self.flow("exam " + sample[s][0], prog, pg, self.flow_exam(prog, s, sample[s][0]))
            self.flow("case bank", prog, pg, self.flow_casebank(prog))
            self.flow("clinidle", prog, pg, self.flow_clinidle(prog))

        if "crawl" in only:
            statics = [r for r in d.static_routes() if r not in SKIP_ROUTES and not r.startswith("#/year")]
            for r in statics: self.check_view(pg, prog, r, kind="static")
            for m in d.S.get("midterms", []):
                if m.get("program") == prog: self.check_view(pg, prog, "#/midterm/" + m["id"])
            for s in subs:
                secs = d.sections(s)
                self.check_view(pg, prog, "#/subject/" + s)
                for sec in secs[1:]: self.check_view(pg, prog, "#/subject/%s/%s" % (s, sec))
                for gi in range(len(d.subjects[s].get("groups", []))): self.check_view(pg, prog, "#/subject/%s/lectures/g%d" % (s, gi))
                for r in ("#/practice/" + s, "#/practice/%s/papers" % s, "#/practice/%s/lectures" % s, "#/papers/" + s, "#/anking/" + s, "#/cards/" + s):
                    self.check_view(pg, prog, r, expect_ok=False)
                lecs = sample[s] if self.a.quick else lec_of[s]
                for lid in lecs:
                    L = d.L[lid]
                    self.check_view(pg, prog, "#/lecture/" + lid)
                    self.check_view(pg, prog, "#/lecture/%s/cards" % lid)
                    self.check_view(pg, prog, "#/lecture/%s/deeper" % lid)
                    self.check_view(pg, prog, "#/subject/%s/questions/%s" % (s, lid))
                    if L["visual"] and "visual" in secs: self.check_view(pg, prog, "#/subject/%s/visual/%s" % (s, lid))
                    if L["hy"]: self.check_view(pg, prog, "#/subject/%s/highyield/%s" % (s, lid))
                    if L["res"]: self.check_view(pg, prog, "#/subject/%s/resources/%s" % (s, lid))
                    if L["cards"]: self.check_view(pg, prog, "#/cards/" + lid, expect_ok=False)
                if lecs: self.check_view(pg, prog, "#/find/q/%s/0" % lecs[0], expect_ok=False)
            for s in d.closed(prog):   # closed until after the exams: the subject page says not found, nothing may break
                self.check_view(pg, prog, "#/subject/" + s, kind="closed", expect_ok=False)
                if d.lectures(s): self.check_view(pg, prog, "#/lecture/" + d.lectures(s)[0], kind="closed", expect_ok=False)
            pp = d.papers(prog)
            if self.a.quick:
                by = defaultdict(list)
                for pid in pp: by[next((p["subject"] for p in d.S["papers"] if p["id"] == pid), "")].append(pid)
                pp = [x for v in by.values() for x in v[:3]]
            for pid in pp: self.check_view(pg, prog, "#/paper/" + pid)
            # links seen on pages that no step above visited
            extra = sorted({l for (p, l) in self.seen_links if p == prog and (p, l.rstrip("/")) not in self.visited and not l.startswith("#/year") and l not in SKIP_ROUTES})
            for l in extra[:400]: self.check_view(pg, prog, l, kind="link")
            for (p_, r_) in sorted(self.static_nf):
                if p_ == prog and (prog, r_) in self.seen_links:
                    self.record("linkednf:%s:%s" % (prog, r_), "link", prog, r_, [{"c": "route-not-found", "lvl": "hard", "sel": "#app h1", "text": "", "msg": "a page links here but it shows 'Page not found'"}])
            # a closed subject's lecture can still be opened from a shared link: its own links should not lead nowhere
            for l in sorted({l for (p, l) in self.closed_links if p == prog and (p, l.rstrip("/")) not in self.visited}):
                iss = self.check_view(pg, prog, l, kind="closed-link", expect_ok=False)

        if "dark" in only:
            pg.evaluate("() => { localStorage.setItem('sina:theme', JSON.stringify('dark')); document.documentElement.setAttribute('data-theme', 'dark'); }")
            darks = ["#/", "#/casebank", "#/clinidle", "#/progress", "#/practice", "#/papers", "#/updates", "#/prep", "#/account", "#/privacy", "#/review", "#/mistakes"]
            for s in subs:
                darks.append("#/subject/" + s)
                if sample[s]:
                    l = sample[s][0]
                    darks += ["#/lecture/" + l, "#/lecture/%s/cards" % l, "#/lecture/%s/deeper" % l, "#/subject/%s/questions/%s" % (s, l)]
                    if d.L[l]["visual"]: darks.append("#/subject/%s/visual/%s" % (s, l))
                    if d.L[l]["hy"]: darks.append("#/subject/%s/highyield/%s" % (s, l))
            pp = d.papers(prog)
            if pp: darks.append("#/paper/" + pp[0])
            for r in darks: self.check_view(pg, prog, r, kind="dark", contrast=True)
            pg.evaluate("() => { localStorage.setItem('sina:theme', JSON.stringify('light')); document.documentElement.setAttribute('data-theme', 'light'); }")
            for r in ["#/", "#/subject/" + s0, "#/lecture/" + l0, "#/subject/%s/questions/%s" % (s0, l0), "#/casebank"]:
                self.check_view(pg, prog, r, kind="contrast-light", contrast=True)

        if "buttons" in only:
            nav = lambda r: (lambda p: self.nav(p, r))
            views = [("home", nav("#/"))]
            bsubs = subs if prog == d.programs()[0] else subs[:2]
            for s in bsubs:
                if not lec_of[s]: continue
                l = lec_of[s][0]
                views += [("subject " + s, nav("#/subject/" + s))]
                for sec in d.sections(s)[1:]: views.append(("subject %s %s" % (s, sec), nav("#/subject/%s/%s" % (s, sec))))
                views += [("lecture " + l, nav("#/lecture/" + l)), ("lecture %s cards" % l, nav("#/lecture/%s/cards" % l)), ("lecture %s deeper" % l, nav("#/lecture/%s/deeper" % l))]
                if d.L[l]["visual"]: views.append(("visual " + l, nav("#/subject/%s/visual/%s" % (s, l))))
                if d.L[l]["nq"]:
                    def quiz_setup(p, s=s, l=l):
                        self.nav(p, "#/subject/%s/questions/%s" % (s, l))
                    def quiz_answered(p, s=s, l=l):
                        quiz_setup(p); p.evaluate(self.STEP_JS); self.settle(p, 1000)
                    views += [("quiz " + l, quiz_setup), ("quiz answered " + l, quiz_answered)]
            pp = d.papers(prog)
            if pp: views.append(("paper " + pp[0], nav("#/paper/" + pp[0])))
            for r in ["#/casebank", "#/clinidle", "#/clinidle/run", "#/clinidle/shift", "#/clinidle/archive", "#/progress", "#/mistakes", "#/review", "#/cards", "#/practice", "#/papers", "#/updates", "#/prep",
                      "#/account", "#/reminders", "#/anking", "#/usmle", "#/apps", "#/install", "#/leaderboard", "#/friends", "#/chat", "#/weak", "#/ignored", "#/resume", "#/privacy", "#/midterm"]:
                views.append((r, nav(r)))
            def cb_block(p, mode):
                self.nav(p, "#/casebank"); self.click(p, '[data-k="mode"] [data-v="%s"]' % mode); self.click(p, '[data-k="size"] [data-v="10"]'); self.click(p, "#cb-go")
            views += [("case bank tutor block", lambda p: cb_block(p, "tutor")), ("case bank exam block", lambda p: cb_block(p, "exam"))]
            for name, setup in views: self.buttons(pg, prog, name, setup)

        if "crawl" in only:
            # state-changing routes last: the Smart MCQ beta on and off, the tour replay
            for r in ("#/smart/enable/sina-smart-beta", "#/smart", "#/smart/practice/" + l0, "#/smart/disable", "#/tour"):
                self.check_view(pg, prog, r, kind="late", expect_ok=r != "#/smart/disable")
            pg.evaluate("() => { const b = [...document.querySelectorAll('.tr-root button')].find(x => /skip|close/i.test(x.textContent + (x.getAttribute('aria-label') || ''))); if (b) b.click(); }")
        ctx.close()


# ---------- summary ----------
def summary(only_vp=None):
    recs = []
    for f in sorted(OUT.glob("ui-*.jsonl")):
        for line in f.read_text().splitlines():
            try: recs.append(json.loads(line))
            except Exception: pass
    if not recs:
        print("no UI results in", OUT); return 2
    groups = OrderedDict()
    views = defaultdict(int)
    tmax = defaultdict(float)
    for r in recs:
        views[(r["vp"], r["kind"])] += 1
        tmax[r["vp"]] = max(tmax[r["vp"]], r.get("t", 0))
        for i in r["issues"]:
            k = (i["lvl"], i["c"], i.get("sel", "") or i.get("msg", "")[:90])
            g = groups.setdefault(k, {"n": 0, "routes": [], "vps": set(), "shot": None, "msg": i.get("msg", ""), "text": i.get("text", "")})
            g["n"] += 1; g["vps"].add(r["vp"])
            rt = "%s %s" % (r["prog"], r["route"])
            if rt not in g["routes"] and len(g["routes"]) < 4: g["routes"].append(rt)
            if i.get("shot") and not g["shot"]: g["shot"] = i["shot"]
    lines = []
    def p(s=""): print(s); lines.append(s)
    p("\nUI CHECK  " + ", ".join("%s %s: %d" % (vp, k, n) for (vp, k), n in sorted(views.items())) + "  |  run time " + ", ".join("%s %.0f s" % (vp, t) for vp, t in tmax.items()))
    order = {"hard": 0, "warn": 1}
    rows = sorted(groups.items(), key=lambda kv: (order.get(kv[0][0], 2), kv[0][1], -kv[1]["n"]))
    nh = sum(1 for k, _ in rows if k[0] == "hard")
    p("%-5s %-26s %5s %-14s %s" % ("level", "check", "times", "viewport", "where / what  ->  example route  [screenshot]"))
    for (lvl, c, where), g in rows:
        if lvl != "hard" and c in ("low-contrast", "tap-target-small", "no-accessible-name", "duplicate-id", "text-truncated"):
            continue
        p("%-5s %-26s %5d %-14s %s" % (lvl, c, g["n"], ",".join(sorted(g["vps"])), (where + (' "' + g["text"][:40] + '"' if g["text"] else "") + ("  :: " + g["msg"][:120] if g["msg"] and g["msg"][:90] != where else ""))[:260]))
        p("%-5s %-26s %5s %-14s   -> %s%s" % ("", "", "", "", " | ".join(g["routes"][:3]), ("  [" + g["shot"] + "]") if g["shot"] else ""))
    # the noisy accessibility and layout warnings: one line per check, with the worst selectors
    for c in ("low-contrast", "tap-target-small", "no-accessible-name", "duplicate-id", "text-truncated"):
        gs = [(k, g) for k, g in rows if k[1] == c and k[0] == "warn"]
        if not gs: continue
        tot = sum(g["n"] for _, g in gs)
        top = sorted(gs, key=lambda kv: -kv[1]["n"])[:6]
        p("%-5s %-26s %5d %-14s %d different elements, most often: %s" % ("warn", c, tot, "", len(gs), "; ".join("%s (%d)%s" % (k[2][:70], g["n"], (" " + g["msg"][:40]) if c in ("tap-target-small", "low-contrast") else "") for k, g in top)))
    nhi = sum(g["n"] for k, g in rows if k[0] == "hard"); nwi = sum(g["n"] for k, g in rows if k[0] != "hard")
    p("\nui: %d hard failure groups (%d occurrences), %d warning groups (%d occurrences). Full results: scripts/sitecheck/out/ui-*.jsonl, report: out/ui-report.txt" % (nh, nhi, len(rows) - nh, nwi))
    (OUT / "ui-report.txt").write_text("\n".join(lines) + "\n\nAll groups, full:\n" + "\n".join(
        "%s\t%s\t%d\t%s\t%s\t%s\t%s" % (k[0], k[1], g["n"], k[2], g["msg"][:300], " | ".join(g["routes"]), g["shot"] or "") for k, g in rows) + "\n")
    return 1 if nh else 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--vp", choices=list(VIEWPORTS), default="desktop")
    ap.add_argument("--programs", default="")
    ap.add_argument("--quick", action="store_true")
    ap.add_argument("--resume", action="store_true")
    ap.add_argument("--only", default="fresh,flows,crawl,dark,buttons")
    ap.add_argument("--date", default="2026-12-22T10:00:00")
    ap.add_argument("--base", default="http://127.0.0.1:8765/")
    ap.add_argument("--summary", action="store_true")
    a = ap.parse_args()
    if a.summary: sys.exit(summary())
    a.only = set(a.only.split(","))
    from playwright.sync_api import sync_playwright
    d = Data()
    progs = [p for p in (a.programs.split(",") if a.programs else d.programs()) if p]
    run = Run(a, d)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--disable-background-networking", "--disable-component-update", "--no-first-run", "--disable-sync", "--disable-default-apps", "--disable-extensions"])
        for prog in progs:
            try: run.program(b, prog)
            except Exception as e:
                traceback.print_exc()
                run.cur = None
                run.record("crash:%s:%d" % (prog, int(time.time())), "crash", prog, "", [{"c": "checker-crash", "lvl": "warn", "sel": "", "text": "", "msg": "%s: %s" % (type(e).__name__, str(e)[:200])}])
        b.close()
    print("[%s] done: %d views in %.0f s" % (a.vp, run.nviews, time.time() - run.t0), flush=True)


if __name__ == "__main__":
    main()
