import json, os
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS=60; LEAD=0.45; TAIL=0.75; INTRO=1.0
sc=json.load(open(root+'/script.json',encoding='utf-8'))
dur=json.load(open(root+'/public/audio/durations.json'))
t=INTRO; out=[]
for s in sc:
    words=json.load(open(f"{root}/public/audio/{s['id']}.json"))
    d=dur[s['id']]; length=LEAD+d+TAIL
    out.append({"id":s['id'],"start":round(t*FPS),"frames":round(length*FPS),"audioStart":round((t+LEAD)*FPS),"audioSec":d,"words":words})
    t+=length
total=round((t+1.0)*FPS)
json.dump({"fps":FPS,"total":total,"scenes":out},open(root+'/src/timeline.json','w'))
print("total frames",total,"=",round(total/FPS,1),"s")
