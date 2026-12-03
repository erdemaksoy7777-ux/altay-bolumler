"""Bolum 7 esleri. python3 es07.py ham.wav ses.wav"""
import sys, numpy as np
from scipy.io import wavfile
sr,x=wavfile.read(sys.argv[1]); h=sr//100
r=np.array([np.sqrt(np.mean(x[i:i+h].astype(float)**2)) for i in range(0,len(x),h)])
# (kelime sonu sn, sonraki kelime basi sn, hedef es sn)
P=[(4.7,4.7,.3),(8.7,8.8,.35),(12.8,12.9,.35),(13.9,14.2,.5),(18.1,18.4,.5),(19.3,19.5,.35)]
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
W=[["Erzak",0.1,0.5],["bitti,",0.5,0.9],["halkım",1.2,1.5],["aç",1.5,1.8],["ve",1.8,1.9],["tek",1.9,2.1],["umudumuz",2.1,2.6],["genç",2.6,2.8],["bir",2.8,3.0],["avcı.",3.0,3.3],["B",3.8,4.0],["şıkkı",4.0,4.2],["seçildi:",4.2,4.7],["suyun",4.7,5.0],["bedeli",5.0,5.3],["erzağımızdı.",5.3,6.1],["A:",6.6,6.7],["Börte",6.7,7.0],["tek",7.0,7.2],["gitsin.",7.2,7.6],["Sessiz",8.0,8.4],["av,",8.4,8.7],["ama",8.8,8.9],["kaçırırsa",8.9,9.5],["açız.",9.5,9.9],["B:",10.4,10.7],["Tüm",10.8,11.0],["avcılar",11.0,11.4],["gitsin.",11.4,11.8],["Av",12.1,12.3],["kesin,",12.3,12.8],["ama",12.9,13.1],["kamp",13.1,13.3],["korumasız.",13.3,13.9],["A",14.2,14.4],["mı,",14.4,14.6],["B",14.8,15.0],["mi?",15.0,15.2],["Yorumlara",15.5,15.9],["yaz.",15.9,16.2],["Börte",16.6,16.9],["yayını",16.9,17.1],["gerdi",17.1,17.4],["ve",17.4,17.6],["gülümsedi.",17.6,18.1],["Onun",18.4,18.6],["av",18.7,18.9],["sırrı,",18.9,19.3],["hepimizi",19.5,19.8],["şaşırttı.",19.8,20.3]]
shift=lambda t,end=False: t+sum(a for p,a in pts if (p<t-.02 if end else p<=t+.02))
print(json.dumps([[w,round(shift(a),2),round(shift(b,True),2)] for w,a,b in W],ensure_ascii=False))
