import os, sys, glob, json, sqlite3, subprocess, csv, io
from multiprocessing import Pool
ROOT='/home/claude/work'
DB='/tmp/sl/slidetext.sqlite'

def lines_for(path):
    """OCR one slide -> (full text, [[text,x%,y%,w%,h%], ...]) one entry per text line."""
    from PIL import Image
    try:
        W,H = Image.open(os.path.join(ROOT,path)).size
    except Exception as e:
        return path, '', []
    r = subprocess.run(['tesseract', os.path.join(ROOT,path), '-', '--psm','6','-l','eng','tsv'],
                       capture_output=True, text=True)
    rows = list(csv.DictReader(io.StringIO(r.stdout), delimiter='\t', quoting=csv.QUOTE_NONE))
    groups = {}
    for w in rows:
        try:
            conf = float(w.get('conf') or -1)
        except ValueError:
            continue
        t = (w.get('text') or '').strip()
        if conf < 40 or not t: continue
        k = (w['block_num'], w['par_num'], w['line_num'])
        g = groups.setdefault(k, {'t':[], 'x1':1e9,'y1':1e9,'x2':-1,'y2':-1})
        g['t'].append(t)
        x,y,ww,hh = int(w['left']),int(w['top']),int(w['width']),int(w['height'])
        g['x1']=min(g['x1'],x); g['y1']=min(g['y1'],y)
        g['x2']=max(g['x2'],x+ww); g['y2']=max(g['y2'],y+hh)
    out=[]
    for k in sorted(groups):
        g=groups[k]; txt=' '.join(g['t'])
        if len(txt)<2: continue
        out.append([txt, round(g['x1']*100.0/W,1), round(g['y1']*100.0/H,1),
                    round((g['x2']-g['x1'])*100.0/W,1), round((g['y2']-g['y1'])*100.0/H,1)])
    return path, '\n'.join(l[0] for l in out), out

if __name__=='__main__':
    todo=json.load(open('/tmp/sl/todo.json'))
    con=sqlite3.connect(DB)
    con.execute('create table if not exists slide(src text primary key, text text, lines text)')
    con.commit()
    have={r[0] for r in con.execute('select src from slide')}
    todo=[p for p in todo if p not in have]
    print('to do:', len(todo), flush=True)
    n=0
    with Pool(3) as pool:
        for src, text, lines in pool.imap_unordered(lines_for, todo, chunksize=8):
            con.execute('insert or replace into slide values(?,?,?)',(src,text,json.dumps(lines)))
            n+=1
            if n%200==0: con.commit(); print(n, flush=True)
    con.commit(); print('done', n, flush=True)
