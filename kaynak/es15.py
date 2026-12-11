"""Bolum 15 (v2, secim sonda): parcalari kirp + es ekle. bolum15 klasorunde: python3 ../kaynak/es15.py"""
import numpy as np, json, sys
from scipy.io import wavfile
sr=24000
import subprocess
TEMPO={'n1':1.06,'n2':1.05,'pA':1.1,'pB':1.12}
def rd(f):
    k=f.replace('_ham.wav','')
    if k in TEMPO:
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-af','atempo=%s'%TEMPO[k],'-ar','24000','_t.wav'],check=True); f='_t.wav'
    s,a=wavfile.read(f); a=a.astype(float)
    if a.ndim>1:a=a[:,0]
    if k in IC:
        at,d=IC[k]; i=int(at/TEMPO.get(k,1)*sr)
        if d>0: a=np.concatenate([a[:i],np.zeros(int(d*sr)),a[i:]])
        else: a=np.concatenate([a[:i+int(d*sr/2)],a[i-int(d*sr/2):]])
    idx=np.where(np.abs(a)>600)[0]
    a=a[max(0,idx[0]-int(.03*sr)):idx[-1]+int(.12*sr)] if len(idx) else a
    n=min(int(.01*sr),len(a)//4); a[:n]*=np.linspace(0,1,n); a[-n:]*=np.linspace(1,0,n); return a
Z=lambda d:np.zeros(int(d*sr))
# duraklar noktalamaya gore: virgul/iki nokta ~.35 sn, cumle sonu ~.5 sn
order=[('n1',.35),('n2',.38),('s1',.2),('s2',.38),('d1',.2),('d2',.38),('p5b',.4),('q',.4),('pA_harf',.22),('pA',.38),('pB_harf',.22),('pB',.4),('call',0)]
# parca ici durak ayari (ham dosyadaki saniye, eklenecek sure; eksi = kisalt)
IC={'n1':(.83,-.18),'pB':(1.30,.12)}
out=[];t=0;marks={}
for k,g in order:
    a=rd(k+'_ham.wav'); marks[k]=[round(t,2),round(t+len(a)/sr,2)]
    out.append(a); out.append(Z(g)); t+=len(a)/sr+g
y=np.concatenate(out)
wavfile.write('ses_es.wav',sr,y.astype(np.int16)); json.dump(marks,open('parca_zaman.json','w'))
print(round(len(y)/sr,2),marks)
