import json,sys,collections,math
sys.path.insert(0,'/tmp/sl')
from match import load, toks, norm
from match2 import score_lecture2
from hl import highlight_lines
MINS,MAR=0.35,1.4
sl=load(); qs=json.load(open('qs.json'))
byl=collections.defaultdict(list)
for q in qs: byl[q['lec']].append(q)
props=[]
for lid,L in sl.items():
    todo=[q for q in byl.get(lid,[]) if not q['slides'] and not q['occ']]
    if not todo or len(L)<4: continue
    N=len(L); df=collections.Counter()
    for n,(ts,_) in L.items():
        for w in ts: df[w]+=1
    idf={w: math.log(1+N/(1+c)) for w,c in df.items()}
    for q,r in score_lecture2(L,todo):
        s1,_,n1=r[0]; s2=r[1][0] if len(r)>1 else 0
        if not (s1>=MINS and (s2<=0 or s1>=MAR*s2)): continue
        hls,_b = highlight_lines(q,L[n1][1],idf)
        props.append({'lec':lid,'sub':q['sub'],'q':q['q'],'opts':q['opts'],'n':n1,
                      'score':round(s1,3),'hl':hls})
json.dump(props,open('/tmp/sl/props2.json','w'))
print('proposals',len(props),' with highlight lines',sum(1 for p in props if p['hl']))
