import collections, math
from match import toks, norm

def highlight_lines(q, lines, idf, minw=0.9):
    """pick the OCR lines on a slide that carry the question's answer/stem terms"""
    qt=norm(toks(q['q'])); at=norm(toks(' '.join(q.get('anstext') or []))); wt=norm(toks(q.get('why','')))
    w=collections.Counter()
    for t in qt: w[t]=max(w[t],1.0)
    for t in at: w[t]=max(w[t],1.8)
    for t in wt: w[t]=max(w[t],0.8)
    out=[]
    for ln in lines:
        lt=norm(toks(ln[0]))
        if not lt: continue
        s=sum(v*idf.get(t,0.5) for t,v in w.items() if t in lt)
        if s>=minw: out.append((s,ln))
    out.sort(key=lambda x:-x[0])
    keep=[ln for s,ln in out[:6]]
    # keep slide order
    keep.sort(key=lambda l:(l[2],l[1]))
    return [[l[1],l[2],l[3],l[4]] for l in keep], (out[0][0] if out else 0.0)
