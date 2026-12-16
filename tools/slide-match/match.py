import json, sqlite3, re, math, collections, sys

STOP=set("""a an the and or of to in for on with without by from as at is are was were be been being this that these those which who whom whose what when where how why
all any both each few more most other some such no nor not only own same so than too very can will just should now following true false correct incorrect statement statements
about above after again against below between during into through under until up down out off over then once here there because while if else does do did done has have had
patient patients case cases example examples slide slides lecture lectures question questions answer answers option options main mainly mostly usually often may might must
one two three four five first second third next last also its it his her their they them you your we our us i""".split())

def toks(t):
    t=re.sub(r'<[^>]+>',' ',str(t or '')).lower()
    return [w for w in re.findall(r'[a-zà-ÿ][a-zà-ÿ0-9\-]{2,}', t) if w not in STOP]

def stem(w):
    for suf in ('ational','ization','isation','ities','ement','ness','ing','ion','ies','ial','ous','ive','al','es','ic','s'):
        if len(w)>len(suf)+3 and w.endswith(suf): return w[:-len(suf)]
    return w

def norm(ws): return set(stem(w) for w in ws)

def load():
    con=sqlite3.connect('/tmp/sl/slidetext.sqlite')
    sl=collections.defaultdict(dict)   # lecture -> slide n -> (text tokens, lines)
    for src,text,lines in con.execute('select src,text,lines from slide'):
        p=src.split('/'); lid=p[2]; nm=p[3].split('.')[0]
        if not nm.isdigit(): continue
        sl[lid][int(nm)]=(norm(toks(text)), json.loads(lines))
    return sl

def score_lecture(L, qs):
    """L: {n: (tokset, lines)}; returns per-question ranked slides"""
    N=len(L) or 1
    df=collections.Counter()
    for n,(ts,_) in L.items():
        for w in ts: df[w]+=1
    idf={w: math.log(1+N/(1+c)) for w,c in df.items()}
    out=[]
    for q in qs:
        ans = q['opts'][q['ans']] if isinstance(q.get('ans'),int) and q['opts'] and q['ans']<len(q['opts']) else ''
        qt  = norm(toks(q['q']))
        at  = norm(toks(ans))
        wt  = norm(toks(q.get('why','')))
        query = collections.Counter()
        for w in qt: query[w]=max(query[w],1.0)
        for w in at: query[w]=max(query[w],1.6)   # the answer matters most
        for w in wt: query[w]=max(query[w],0.8)
        tot=sum(v*idf.get(w,math.log(1+N)) for w,v in query.items()) or 1.0
        ranked=[]
        for n,(ts,lines) in L.items():
            s=sum(v*idf.get(w,0.0) for w,v in query.items() if w in ts)
            ahit=len(at & ts)/len(at) if at else 0.0
            ranked.append((s/tot, ahit, n))
        ranked.sort(reverse=True)
        out.append((q,ranked))
    return out
