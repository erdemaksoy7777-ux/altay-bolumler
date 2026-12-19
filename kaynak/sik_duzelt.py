"""B16/B18/B19 sik okunusu duzeltmesi (19.12): tek basina 'A:'/'B:' yerine temiz 'A sikki.'/'B sikki.' (bolum21 kaydi).
kaynak/ icinde, HER BOLUM ICIN BIR KEZ: python3 sik_duzelt.py 16   -> ses_es.wav, parca_zaman.json, bNN.js, sfxNN.json.js guncellenir.
gen/es betikleri eski zamanlari tasir; yeniden calistirilirsa duzeltme kaybolur."""
import sys,json,numpy as np
from scipy.io import wavfile
n=sys.argv[1]; D=f'../bolum{n}/'; sr=24000
M=json.load(open(D+'parca_zaman.json'))
assert M['pA_harf'][1]-M['pA_harf'][0]<.6, 'zaten duzeltilmis'
_,y=wavfile.read(D+'ses_es.wav'); y=y.astype(float)
def rms(a): a=a[np.abs(a)>600]; return np.sqrt(np.mean(a**2))
ref=rms(y[int(M['pA'][0]*sr):int(M['pB'][1]*sr)])
def lab(k):
    _,a=wavfile.read(f'../bolum21/{k}_harf_ham.wav'); a=a.astype(float); i=np.where(np.abs(a)>600)[0]
    a=a[max(0,i[0]-int(.03*sr)):i[-1]+int(.1*sr)]; m=int(.01*sr); a[:m]*=np.linspace(0,1,m); a[-m:]*=np.linspace(1,0,m)
    a*=ref/rms(a); return a*min(1,30000/np.abs(a).max())
A,B=lab('pA'),lab('pB'); G=.18; s=lambda t:int(round(t*sr))
a0,a1,b0,b1=M['pA_harf'][0],M['pA'][0],M['pB_harf'][0],M['pB'][0]
gap=np.zeros(s(G))
out=np.concatenate([y[:s(a0)],A,gap,y[s(a1):s(b0)],B,gap,y[s(b1):]])
dA=len(A)/sr+G-(a1-a0); dB=len(B)/sr+G-(b1-b0)
def f(t):
    if t is None: return None
    if t<=a0: r=t
    elif t<a1: r=a0+(t-a0)*(a1-a0+dA)/(a1-a0)
    elif t<=b0: r=t+dA
    elif t<b1: r=b0+dA+(t-b0)*(b1-b0+dB)/(b1-b0)
    else: r=t+dA+dB
    return round(r,2)
j=json.loads(open(f'b{n}.js').read().split('=',1)[1].rstrip().rstrip(';'))
W=[]
for w,p,q in j['words']:
    if w in('A:','B:'):
        st=(a0 if w=='A:' else b0+dA); L=len(A if w=='A:' else B)/sr
        W+= [[w[0],round(st+.03,2),round(st+.2,2)],['şıkkı.',round(st+.2,2),round(st+L-.08,2)]]
    else: W.append([w,f(p),f(q)])
assert len(W)==len(j['words'])+2
j['words']=W; j['cut']=[f(c) for c in j['cut']]; j['tim']={k:f(v) for k,v in j['tim'].items()}; j['dur']=round(j['dur']+dA+dB,1)
for r in j['tx']:
    r[0],r[1]=f(r[0]),f(r[1])
    if len(r)>6: r[6]=f(r[6])
N={k:[f(v[0]),f(v[1])] for k,v in M.items()}
N['pA_harf']=[a0,round(a0+len(A)/sr,2)]; N['pB_harf']=[round(b0+dA,2),round(b0+dA+len(B)/sr,2)]
wavfile.write(D+'ses_es.wav',sr,np.clip(out,-32000,32000).astype(np.int16)); json.dump(N,open(D+'parca_zaman.json','w'))
open(f'b{n}.js','w').write('window.B16='+json.dumps(j,ensure_ascii=False)+';')
open(D+f'sfx{n}.json.js','w').write('x='+json.dumps({'dur':j['dur'],'cut':j['cut'],'tim':j['tim']}))
print(n,'dur',j['dur'],'dA',round(dA,2),'dB',round(dB,2),j['tim'],N)
