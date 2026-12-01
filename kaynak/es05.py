"""Bolum 5 esleri. python3 es05.py ham.wav ses.wav"""
import sys, numpy as np
from scipy.io import wavfile
sr,x=wavfile.read(sys.argv[1]); h=sr//100
r=np.array([np.sqrt(np.mean(x[i:i+h].astype(float)**2)) for i in range(0,len(x),h)])
# (kelime sonu sn, sonraki kelime basi sn, hedef es sn)
P=[(1.5,2.0,.55),(3.0,3.0,.25),(4.0,4.3,.55),(5.3,5.5,.35),(7.3,7.3,.22),(7.8,8.2,.4),(9.5,10.0,.6),(10.2,10.2,.22),(10.5,10.7,.35),(11.8,12.3,.6),(14.6,14.7,.35),(15.7,16.0,.35),(17.4,17.8,.5)]
out=[];prev=0;f=int(sr*.008);pts=[]
for a,b,target in P:
    lo,hi=int((a-.12)*100),int((b+.1)*100); k=lo+int(np.argmin(r[lo:hi+1]))
    q=r<.02*r.max(); i=j=k
    while q[i-1]: i-=1
    while q[j+1]: j+=1
    have=(j-i+1)*.01 if q[k] else 0; add=round(max(0,target-have),2)
    if add<=0: continue
    c=int((k+.5)*h); s=x[prev:c].astype(float); s[-f:]*=np.linspace(1,0,f)
    if prev: s[:f]*=np.linspace(0,1,f)
    out+=[s,np.zeros(int(add*sr))]; prev=c; pts.append((c/sr,add))
t=x[prev:].astype(float); t[:f]*=np.linspace(0,1,f); out.append(t)
y=np.concatenate(out); wavfile.write(sys.argv[2],sr,y.astype(np.int16))
print('esler',[(round(a,2),b) for a,b in pts],'sure',len(y)/sr)
W=[("Fırtına",.1,.6),("halkımı",.6,.8),("ikiye",.8,1.1),("bölüyor!",1.1,1.5),("A",2,2.2),("şıkkı",2.2,2.5),("seçildi:",2.5,3),("davete",3,3.4),("gidiyorduk.",3.4,4),("Ama",4.3,4.5),("gök",4.5,4.8),("karardı",4.8,5.3),("ve",5.5,5.6),("yarımız",5.6,6),("kayboldu.",6,6.5),("A:",7.1,7.3),("Geri",7.3,7.6),("dön,",7.6,7.8),("ama",8.2,8.3),("sen",8.3,8.6),("de",8.6,8.7),("kaybolabilirsin.",8.7,9.5),("B:",10,10.2),("Yürü,",10.2,10.5),("ama",10.7,10.9),("onları",10.9,11.2),("bırakırsın.",11.2,11.8),("Yurdumuza",12.3,12.9),("Instagram",13.2,13.9),("14,",13.9,14.6),("YouTube",14.7,15.3),("2,",15.3,15.7),("TikTok",16,16.5),("2",16.5,16.7),("can",16.7,16.9),("katıldı.",16.9,17.4),("A",17.8,18),("veya",18,18.4),("B",18.4,18.6),("yaz!",18.6,18.9)]
shift=lambda t,end=False: t+sum(a for p,a in pts if (p<t-.02 if end else p<=t+.02))
import json
print(json.dumps([[w,round(shift(a),2),round(shift(b,True),2)] for w,a,b in W],ensure_ascii=False))
