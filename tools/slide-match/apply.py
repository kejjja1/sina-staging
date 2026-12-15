import json,re,glob,sys,collections
props=json.load(open('/tmp/sl/props2.json'))
byl=collections.defaultdict(list)
for p in props: byl[p['lec']].append(p)
applied=0; missing=[]
for f in sorted(glob.glob('js/data/lectures-*.js')):
    s=open(f,encoding='utf-8').read(); out=s; changed=False
    for m in list(re.finditer(r'^SINA\.lectures\["([^"]+)"\] = (\{.*?\n\});\s*$', s, re.S|re.M)):
        lid=m.group(1)
        if lid not in byl: continue
        d=json.loads(m.group(2))
        title=d.get('title','')
        idx={}
        for key in ('mcqs','picMcqs','exam','checks'):
            v=d.get(key)
            if isinstance(v,list):
                for q in v:
                    if isinstance(q,dict) and 'q' in q:
                        idx.setdefault((q['q'],tuple(q.get('options') or [])),[]).append(q)
        hit=0
        for p in byl[lid]:
            k=(p['q'],tuple(p['opts']))
            tg=idx.get(k)
            if not tg: missing.append((lid,p['q'][:60])); continue
            for q in tg:
                if q.get('slides'): continue
                q['slides']=[{"src":"files/slides/%s/%02d.jpg"%(lid,p['n']),"lec":title,"n":p['n']}]
                hit+=1
        if hit:
            new=json.dumps(d,indent=1,ensure_ascii=False)
            out=out.replace(m.group(2),new,1); changed=True; applied+=hit
    if changed: open(f,'w',encoding='utf-8').write(out)
print('slide references added:',applied)
print('questions not found in source:',len(missing))
for x in missing[:8]: print('  ',x)
