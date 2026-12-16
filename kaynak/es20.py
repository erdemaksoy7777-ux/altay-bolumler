"""Bolum 20: parcalari kirp + es ekle. bolum20 klasorunde: python3 ../kaynak/es20.py"""
import numpy as np, json, subprocess
from scipy.io import wavfile
sr=24000
TEMPO={'h1':1.05,'h2':1.12,'s':1.14,'r':1.14,'m':1.14,'n':1.1,'q':1.05,'pA':1.14,'pA_harf':1.08,'pB_harf':1.08,'pB':1.14,'call':1.08}
def rd(k):
    f=k+'_ham.wav'
    if k in TEMPO:
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-af','atempo=%s'%TEMPO[k],'-ar','24000','_t.wav'],check=True); f='_t.wav'
    s,a=wavfile.read(f); a=a.astype(float)
    if a.ndim>1:a=a[:,0]
    idx=np.where(np.abs(a)>600)[0]
    a=a[max(0,idx[0]-int(.03*sr)):idx[-1]+int(.1*sr)]
    n=min(int(.01*sr),len(a)//4); a[:n]*=np.linspace(0,1,n); a[-n:]*=np.linspace(1,0,n); return a
# duraklar noktalamaya gore: virgul/iki nokta ~.35 sn, cumle sonu ~.5 sn (kirpma payi ~.13 dahil)
order=[('h1',.25),('h2',.32),('s',.34),('r',.34),('m',.34),('n',.4),('q',.34),('pA_harf',.18),('pA',.34),('pB_harf',.18),('pB',.36),('call',0)]
out=[];t=0;marks={}
for k,g in order:
    a=rd(k); marks[k]=[round(t,2),round(t+len(a)/sr,2)]
    out.append(a); out.append(np.zeros(int(g*sr))); t+=len(a)/sr+g
y=np.concatenate(out)
wavfile.write('ses_es.wav',sr,y.astype(np.int16)); json.dump(marks,open('parca_zaman.json','w'))
import os; os.remove('_t.wav')
print(round(len(y)/sr,2),marks)
