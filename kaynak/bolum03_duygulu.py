"""Bölüm 3 duygulu ses: es ekler, sahne ve müzik zamanlarını yeni sese uyarlar."""
import re, json, numpy as np
from scipy.io import wavfile
W=[(.1,.4),(.4,.8),(1.2,1.4),(1.4,1.8),(1.8,2.2),(2.2,2.6),(2.6,3.4),(3.6,3.8),(3.8,4.0),(4.0,4.3),(4.3,4.7),(5.0,5.5),(5.5,5.8),(5.8,6.3),
 (6.8,7.2),(7.2,7.4),(7.4,7.7),(7.7,8.0),(8.0,8.4),(9.0,9.6),(10.0,10.3),(10.3,10.6),(10.6,11.1),(11.4,11.5),(11.5,11.9),(11.9,12.6),(13.0,13.2),(13.2,13.4),(13.4,13.9)]
OPT=[14.3,17.9,21.8,22.9]  # A, B, "A veya", son
sr,x=wavfile.read('bolum03/ses_a_ham.wav'); x=x.astype(np.float32)
hop=sr//100; rms=np.array([np.sqrt(np.mean(x[i:i+hop]**2)) for i in range(0,len(x),hop)]); q=rms<.02*rms.max()
# (kelime sonu, sonraki baslangic, hedef es)
B=[(.8,1.2,.35),(2.2,2.2,.4),(3.4,3.6,.45),(4.7,5.0,.35),(6.3,6.8,.5),(8.4,9.0,.5),(9.6,10.0,.3),(11.1,11.4,.45),(12.6,13.0,.3),(13.9,14.3,.4),(17.6,17.9,.4),(21.5,21.8,.4)]
cuts=[]
for end,nxt,tg in B:
    lo,hi=int((end-.12)*100),min(len(rms)-1,int((nxt+.1)*100)); k=lo+int(np.argmin(rms[lo:hi+1]))
    if not q[k]: continue
    a=b=k
    while a>0 and q[a-1]: a-=1
    while b<len(q)-1 and q[b+1]: b+=1
    add=tg-(b-a+1)*.01
    if add>.02: cuts.append(((k+.5)*.01,add))
out=[];prev=0
for t,add in cuts:
    i=int(t*sr); out+=[x[prev:i],np.zeros(int(add*sr),np.float32)]; prev=i
out.append(x[prev:]); y=np.concatenate(out); wavfile.write('bolum03/ses_a.wav',sr,y.astype(np.int16))
m=lambda t: round(t+sum(a for c,a in cuts if c<t-.001),2)
ms=lambda t: round(t+sum(a for c,a in cuts if c<t+.12),2)  # kelime basi
NW=[(ms(s),max(m(e),ms(s)+.1)) for s,e in W]
A,Bb,V=ms(OPT[0]),ms(OPT[1]),ms(OPT[2]); DUR=round(len(y)/sr+.7,1)
s2b,s1,s5,s6=NW[7][0]-.1,NW[14][0]-.15,NW[23][0]-.1,A-.1
card=min(7.5,s1+.2)
print('DUR',DUR,'A',A,'B',Bb,'son',V,'kart',card,'sahne',s2b,s1,s5,s6)
s=open('kaynak/scene03.html').read()
old=json.loads(re.search(r'const WORDS=(\[.*?\]);\n',s).group(1)); assert len(old)==len(NW)
s=re.sub(r'const WORDS=\[.*?\];\n','const WORDS='+json.dumps([[o[0],round(a,2),round(b,2)] for o,(a,b) in zip(old,NW)],ensure_ascii=False)+';\n',s)
f=lambda v: '%.2f'%v
def rep(a,b):
    global s; assert a in s,a; s=s.replace(a,b)
rep('const SC=[[0, 3.95, "s2a"], [3.95, 7.25, "s2b"], [7.25, 12.6, "s1"], [12.6, 15.75, "s5"], [15.75, 28.5, "s6"]];',
    f'const SC=[[0, {f(s2b)}, "s2a"], [{f(s2b)}, {f(s1)}, "s2b"], [{f(s1)}, {f(s5)}, "s1"], [{f(s5)}, {f(s6)}, "s5"], [{f(s6)}, {DUR}, "s6"]];')
rep('15.85',f(A)); rep('19.95',f(Bb)); rep('24.15',f(V))
rep('if(t<7.5)return;const p=easeBack(seg(t,7.5,7.9));',f'if(t<{f(card)})return;const p=easeBack(seg(t,{f(card)},{f(card+.4)}));')
rep('const DUR_ALL=26.0;',f'const DUR_ALL={DUR};')
rep('T>=sc[0]+2.6',f'T>={f(NW[19][0]+1)}'); rep('if(T>=2.4)',f'if(T>={f(NW[5][0])})')
open('kaynak/scene03.html','w').write(s)
p=open('kaynak/ses_efekt03_taslak.py').read()
old_t=[0,3.95,7.25,12.6,15.85,19.95,24.15,28.5]; new_t=[0,s2b,s1,s5,A,Bb,V,DUR]
p=p.replace('NEW=lambda t:t',f'NEW=lambda t:float(np.interp(t,{old_t},{[round(v,2) for v in new_t]}))')
p=p.replace('DUR=28.5; N=int',f'DUR={DUR}; N=int').replace('DUR-.6','27.9')
open('kaynak/ses_efekt03_duygulu.py','w').write(p)
open('kaynak/_dur','w').write(str(DUR))
