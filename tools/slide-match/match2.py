import json, sqlite3, re, math, collections
from match import toks, stem, norm, load

def score_lecture2(L, qs, w_opts=0.5, w_phrase=0.25):
    N=len(L) or 1
    df=collections.Counter()
    for n,(ts,_) in L.items():
        for w in ts: df[w]+=1
    idf={w: math.log(1+N/(1+c)) for w,c in df.items()}
    raw={n:' '.join(l[0] for l in lines).lower() for n,(ts,lines) in L.items()}
    out=[]
    for q in qs:
        opts=q['opts'] or []
        ans=' '.join(q.get('anstext') or [])
        at=norm(toks(ans))
        query=collections.Counter()
        for w in norm(toks(q['q'])): query[w]=max(query[w],1.0)
        for w in at: query[w]=max(query[w],1.6)
        for w in norm(toks(q.get('why',''))): query[w]=max(query[w],0.8)
        for o in opts:
            for w in norm(toks(o)): query[w]=max(query[w],w_opts)
        tot=sum(v*idf.get(w,math.log(1+N)) for w,v in query.items()) or 1.0
        # phrases: 3+ consecutive content words from stem or answer
        src=toks(q['q'])+toks(ans)
        ph=[' '.join(src[i:i+3]) for i in range(max(0,len(src)-2))]
        ranked=[]
        for n,(ts,lines) in L.items():
            s=sum(v*idf.get(w,0.0) for w,v in query.items() if w in ts)/tot
            if ph:
                hit=sum(1 for p in ph if p in raw[n])
                if hit: s+=w_phrase*min(1.0,hit/2.0)
            ahit=len(at & ts)/len(at) if at else 0.0
            ranked.append((s,ahit,n))
        ranked.sort(reverse=True)
        out.append((q,ranked))
    return out
