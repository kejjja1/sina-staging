# Matching a question to the slide that explains it

Run from the repo root. Nothing here ships to students; it only writes
`js/data/*` which the normal build then picks up.

1. `python3 -I ocr.py` — reads every slide picture with tesseract and stores the
   text plus the position of each line in `/tmp/sl/slidetext.sqlite`.
   It needs `/tmp/sl/todo.json`: the list of slide pictures to read.
2. `python3 -I gen2.py` — matches every question that has no slide against the
   slides of its own lecture and writes the confident matches, with their green
   highlight rectangles, to `/tmp/sl/props2.json`.
3. `python3 -I apply.py` — writes those matches into `js/data/lectures-*.js`.
   Questions built from a diagram go to `js/data/stepslides.js` instead.
4. `npm run build`.

How a match is accepted: the question's rare words (stem, right answer weighted
highest, explanation), weighted by how rare each word is inside that lecture,
plus a bonus when a three-word phrase appears word for word on the slide. The
best slide must score at least 0.35 of the question's own weight and be at least
1.4 times the runner-up. Anything below that gets no slide.

Measured on the 4,545 questions where a human had already chosen the slide, these
settings pick the same slide 95.0% of the time (96.5% within one slide). Looser
settings were tested and rejected.
