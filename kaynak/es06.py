"""Bolum 6 esleri. python3 es06.py ham.wav ses.wav"""
import sys, numpy as np
from scipy.io import wavfile
sr,x=wavfile.read(sys.argv[1]); h=sr//100
r=np.array([np.sqrt(np.mean(x[i:i+h].astype(float)**2)) for i in range(0,len(x),h)])
# (kelime sonu sn, sonraki kelime basi sn, hedef es sn)
P=[(2.2,2.5,.6),(3.5,3.5,.4),(4.6,4.7,.4),(6.6,7.0,.65),(7.1,7.1,.22),(7.8,7.8,.35),(8.6,9.1,.6),(9.3,9.3,.22),(10.0,10.1,.35),(11.0,11.4,.6),(12.1,12.2,.35),(13.5,13.6,.35),(14.5,14.6,.35),(15.9,16.1,.45)]
import json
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
W=[["Çölde", 0.1, 0.5], ["su", 0.5, 0.6], ["bulduk,", 0.6, 1.0], ["ama", 1.0, 1.2], ["kuyu", 1.2, 1.4], ["bizim", 1.4, 1.7], ["değildi!", 1.7, 2.2], ["A", 2.5, 2.8], ["şıkkı", 2.8, 3.0], ["seçildi:", 3.0, 3.5], ["Kayıpları", 3.5, 4.0], ["bulduk,", 4.0, 4.6], ["ama", 4.7, 4.9], ["kuyunun", 4.9, 5.2], ["sahibi", 5.2, 5.6], ["atının", 5.6, 5.8], ["üstünde", 5.8, 6.1], ["geliyordu.", 6.1, 6.6], ["A:", 7.0, 7.1], ["Suyu", 7.1, 7.5], ["al,", 7.5, 7.8], ["ama", 7.8, 8.0], ["savaş", 8.0, 8.4], ["çıkar.", 8.4, 8.6], ["B:", 9.1, 9.3], ["İzin", 9.3, 9.5], ["iste,", 9.5, 10.0], ["ama", 10.1, 10.3], ["bedel", 10.3, 10.6], ["öderiz.", 10.6, 11.0], ["Yurdumuza,", 11.4, 12.1], ["Instagram'dan", 12.2, 12.8], ["14,", 12.8, 13.5], ["YouTube'tan", 13.6, 14.1], ["2,", 14.1, 14.5], ["TikTok'tan", 14.6, 15.0], ["2", 15.0, 15.2], ["can", 15.2, 15.4], ["katıldı.", 15.4, 15.9], ["A", 16.1, 16.4], ["veya", 16.4, 16.6], ["B", 16.6, 16.8], ["yaz!", 16.8, 17.2]]
shift=lambda t,end=False: t+sum(a for p,a in pts if (p<t-.02 if end else p<=t+.02))
print(json.dumps([[w,round(shift(a),2),round(shift(b,True),2)] for w,a,b in W],ensure_ascii=False))
