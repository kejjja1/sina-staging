# Site check

Run it before every publish:

```
npm run check:site                 # build, then check everything (about 30 to 40 minutes)
scripts/sitecheck/run.sh --quick   # 2 lectures and 3 papers per subject (a few minutes)
scripts/sitecheck/run.sh --resume  # carry on after a stop, skipping what is already done
scripts/sitecheck/run.sh --no-build --programs y2-anglo --only flows
```

It needs Node, Python 3 with Playwright, and Chrome at `/usr/bin/google-chrome`. It builds the site,
starts `python3 -m http.server 8765` in the repo root if nothing answers on that port, and exits with 1
when anything hard fails. Everything it writes goes to `scripts/sitecheck/out/` (not committed).

## Part 1: data rules (`data.mjs`, about 2 seconds)

Runs on the built data (`data/manifest.json`, the core file and every subject pack), so it sees exactly
what the site loads. Every lecture question, past paper question, case bank case, old case, step question,
atlas tile question and follow-up question is checked.

Hard failures (exit code 1):
- question text empty, fewer than 2 options, an empty or duplicated option
- answer index missing or out of range, duplicated, or `answer` and `answers` disagreeing
- several right answers in the case bank (one tap per case) or in a "single choice" question
- notes list not one entry per option
- a slide, picture, highlight picture or any `files/...` path that does not exist on disk
- flashcard without a front or back, cloze card without a blank
- a lecture with a summary but no `verified` date (its footer would read "last check undefined")
- a lecture listed in a subject menu that is not built (open subjects), a built lecture that no menu lists,
  a lecture listed twice or under the wrong subject
- a highlight that belongs to no question, sits on a slide the question does not cite, or has a bad box
- a `slideErr` file, `slideNotes` lecture, step question lecture, case bank lecture or midterm lecture that does not exist
- an internal `#/` link in the data that does not lead to a known route, lecture, subject or paper

Warnings: questions without per-option notes, a wrong option with an empty note, parentheses in options
(lectures, past papers and atlas labels counted apart), several right answers without `multi`,
every option right, source links that are not https or point at a PDF.

Wording notes: semicolons, em dashes and en dashes in any text a student sees (HTML tags and entities removed first).

Full lists with every id: `out/data-report.txt` and `out/data-report.json`. External links are listed in
`out/external-links.txt` and never fetched.

## Part 2: browser crawl (`ui.py` with `checks.js`)

Desktop (1280x900) and phone (390x844, touch) run side by side, for every year that has subjects. The browser
gets a fixed date, blocks every request that is not the local server (analytics, Google, videos), skips the
welcome screen and tour (except in the first-visit flow, which tests them), and uses reduced motion.

Pages visited: every route written in the app's scripts, every midterm, every subject and each of its sections and
lecture groups, practice and flashcard pages, every lecture with its Summary, Flashcards and Go deeper tabs and its
Questions, Visual, High yield and Resources sections, every past paper, then every internal link found on those pages
that was not visited yet. A selection of pages is checked again in dark mode with a contrast check. Subjects closed
until after the exams are only checked for errors. Smart MCQ beta and the tour replay are visited last.

On each page: page errors, console errors, failed local requests, broken local pictures, the page or an element
sticking out sideways, text cut off by its box, clickable elements on top of each other or covered, wrong text on
screen (undefined, NaN, raw `{{c1::` cloze marks or HTML entities), text with almost no contrast against its
background (under 1.5:1, checked on the dark mode pages), empty pages and "Page not found". Warnings:
buttons and links with no name, tap targets under 32 px on the phone, empty headings, duplicate ids, low contrast,
text shortened with an ellipsis.

Flows: first visit (welcome, year choice, tour, empty pages), menu, settings and theme, search with several queries,
lecture tabs and Back, a 10-question quiz in two lectures per subject (answer, Check, Next, score screen, Try again,
progress saved, Back), an exam in one lecture per subject (submit, review), the case bank (every block size, every
filter, each subject alone and all, tutor and exam, timed and untimed, a 10-case block in each mode to the end, saved
results and counts), and a full Clinidle round to the debrief.

Dead buttons: on the main pages (home, each subject section, a lecture's tabs, a quiz before and after answering,
a paper, the case bank and its blocks, Clinidle, progress, flashcards, settings pages and the rest), every visible
button is clicked by script. If nothing changes (page content, address, scroll, focus, a dialog or a new tab) and
the button is not disabled, it is reported. A button that is already the current choice, or one like "Collapse all"
with nothing left to do, is only a warning. Confirm dialogs are dismissed during this part, so nothing is deleted.

Screenshots are taken only for failures (`out/shots/`), with the element outlined in red.
Results: `out/ui-desktop.jsonl`, `out/ui-phone.jsonl`, the table in `out/ui-report.txt`.

## Reading the result

Each line of the summary is one problem on one element, with how many times it was seen, on which viewport, a few
example routes and a screenshot. Hard lines make the run fail. A false alarm should be fixed in the checker,
not hidden: keep the checks honest.
