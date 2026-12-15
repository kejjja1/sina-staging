"""Builds build/audit.sqlite from the rows the build collected. Not published.
Example checks:
  sqlite3 build/audit.sqlite "select l.subject, count(*) from questions q join lectures l using(lecture) where q.has_notes=0 group by 1 order by 2 desc"
  sqlite3 build/audit.sqlite "select subject, count(*) from lectures where n_high_yield=0 group by 1 order by 2 desc"
"""
import json
import os
import sqlite3
import sys

src, out = sys.argv[1], sys.argv[2]
rows = json.load(open(src, encoding="utf8"))
if os.path.exists(out):
    os.remove(out)
db = sqlite3.connect(out)
db.executescript("""
create table lectures(lecture text primary key, subject text, title text, n_mcq int, n_cards int, n_high_yield int);
create table questions(lecture text, i int, stem text, answer text, why_len int, has_notes int, n_slides int, sources text, primary key(lecture, i));
create table options(lecture text, i int, j int, text text, note text);
create table cards(lecture text, i int, front text, back text, type text);
""")
db.executemany("insert into lectures values (?,?,?,?,?,?)", rows["lec"])
db.executemany("insert into questions values (?,?,?,?,?,?,?,?)", rows["q"])
db.executemany("insert into options values (?,?,?,?,?)", rows["opt"])
db.executemany("insert into cards values (?,?,?,?,?)", rows["card"])
db.commit()
print("audit db:", {k: len(v) for k, v in rows.items()})
