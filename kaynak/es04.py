"""Bolum 4 virgul esleri. python3 es04.py ham.wav ses.wav  -> kaydirma fonksiyonunu da basar."""
import sys, numpy as np
from scipy.io import wavfile
sr,x=wavfile.read(sys.argv[1]); h=sr//100
r=np.array([np.sqrt(np.mean(x[i:i+h].astype(float)**2)) for i in range(0,len(x),h)])
# (kelime sonu sn, sonraki kelime basi sn, hedef es sn)
P=[(1.9,2.0,.35),(8.0,8.1,.35),(10.9,11.0,.35),(13.9,14.1,.38),(14.6,14.65,.25)]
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
