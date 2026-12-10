"""Bolum 14: parcalari kirp + es ekle. bolum13 klasorunde: python3 ../kaynak/es12.py -> ses_es.wav (+ parca suresi)"""
import numpy as np, json, sys
from scipy.io import wavfile
sr=24000
import subprocess
TEMPO={'p1':1.07,'pA':1.12,'pB':1.12}
def rd(f):
    k=f.replace('_ham.wav','')
    if k in TEMPO:
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-af','atempo=%s'%TEMPO[k],'-ar','24000','_t.wav'],check=True); f='_t.wav'
    s,a=wavfile.read(f); a=a.astype(float)
    if a.ndim>1:a=a[:,0]
    idx=np.where(np.abs(a)>600)[0]
    a=a[max(0,idx[0]-int(.03*sr)):idx[-1]+int(.12*sr)] if len(idx) else a
    n=min(int(.01*sr),len(a)//4); a[:n]*=np.linspace(0,1,n); a[-n:]*=np.linspace(1,0,n); return a
Z=lambda d:np.zeros(int(d*sr))
order=[('p1',.1),('pA_harf',.07),('pA',.08),('pB_harf',.07),('pB',.1),('p3',.25),('p4',.3),('p5',.25),('p5b',.35),('p6',.35),('p7',0)]
out=[];t=0;marks={}
for k,g in order:
    a=rd(k+'_ham.wav'); marks[k]=[round(t,2),round(t+len(a)/sr,2)]
    out.append(a); out.append(Z(g)); t+=len(a)/sr+g
y=np.concatenate(out)
wavfile.write('ses_es.wav',sr,y.astype(np.int16)); json.dump(marks,open('parca_zaman.json','w'))
print(round(len(y)/sr,2),marks)
