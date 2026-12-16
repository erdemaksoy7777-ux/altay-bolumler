import sys, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, resample_poly
NEW=lambda t:t
import json
CFG=json.loads(open(sys.argv[3]).read().split('=',1)[1])
SR=48000; DUR=CFG['dur']; N=int(SR*DUR); rs=np.random.default_rng(7)
def T(d): return np.arange(int(SR*d))/SR
def filt(x,f,kind): return sosfilt(butter(2,f,kind,fs=SR,output='sos'),x)
def env(n,a,r):
    e=np.ones(n); na=max(1,int(a*SR)); nr=max(1,int(r*SR))
    e[:na]*=np.linspace(0,1,na)[:n]; e[-nr:]*=np.linspace(1,0,nr)[-n:]; return e
mix=np.zeros(N); 
def add(x,at,g=1.0):
    i=int(NEW(at)*SR); j=min(N,i+len(x))
    if j>i: mix[i:j]+=g*x[:j-i]
def tone(f,t,h=(1,.5,.25,.12)): return sum(a*np.sin(2*np.pi*f*(k+1)*t) for k,a in enumerate(h))
def drum(f=62,d=.5):
    t=T(d); p=2*np.pi*np.cumsum(f*(1+1.4*np.exp(-t*28)))/SR
    return np.sin(p)*np.exp(-t*8)+filt(rs.standard_normal(len(t)),1200,'low')*np.exp(-t*40)*.4
def whoosh(d=.45):
    n=int(SR*d); x=rs.standard_normal(n); lo=filt(x,[300,1200],'band'); hi=filt(x,[1500,5000],'band'); k=np.linspace(0,1,n)
    return (lo*(1-k)+hi*k)*np.sin(np.pi*k)**2
def howl(f0=420,d=2.0):
    t=T(d); f=np.interp(t,[0,.35,d*.7,d],[f0*.62,f0,f0*.94,f0*.6])*(1+.012*np.sin(2*np.pi*5.5*t))
    p=2*np.pi*np.cumsum(f)/SR
    x=np.sin(p)+.35*np.sin(2*p)+.12*np.sin(3*p)+filt(rs.standard_normal(len(t)),[f0*.8,f0*1.4],'band')*.25
    x*=env(len(t),.3,.7)
    for k,g in ((.13,.35),(.29,.2),(.47,.1)):  # yankı
        n=int(k*SR); x=np.concatenate([x,np.zeros(n)]); x[n:]+=g*x[:-n].copy()
    return x
def neigh(d=1.3):
    t=T(d); f=np.interp(t,[0,.19,.5,d],[700,1500,1100,420])*(1+.09*np.sin(2*np.pi*11*t)*np.minimum(1,t*3))
    p=2*np.pi*np.cumsum(f)/SR
    x=sum(np.sin(k*p)/k for k in range(1,6))+filt(rs.standard_normal(len(t)),[900,3500],'band')*.5
    return filt(x,[400,4000],'band')*env(len(t),.05,.5)*(1+.35*np.sin(2*np.pi*13*t))
def hoof():
    t=T(.09); return filt(rs.standard_normal(len(t)),[500,2200],'band')*np.exp(-t*55)+np.sin(2*np.pi*140*t)*np.exp(-t*45)

def thunder(d=2.2):
    t=T(d); x=filt(rs.standard_normal(len(t)),190,'low')*3*np.exp(-t*1.6)
    x+=filt(rs.standard_normal(len(t)),[900,5000],'band')*np.exp(-t*22)*.8
    return x*env(len(t),.003,.4)
t=T(DUR); C=CFG['cut']; TM=CFG['tim']
def arrow(d=.35):
    n=int(SR*d); k=np.linspace(0,1,n); x=filt(rs.standard_normal(n),[2500,7000],'band')*np.exp(-k*6)
    return x+np.sin(2*np.pi*np.cumsum(np.interp(k,[0,1],[900,300]))/SR)*np.exp(-k*9)*.3
def twang(d=.5):
    tt=T(d); return (np.sin(2*np.pi*110*tt)+.5*np.sin(2*np.pi*220*tt))*np.exp(-tt*9)*(1+.3*np.sin(2*np.pi*7*tt))
def rush(d):
    n=int(SR*d); k=np.linspace(0,1,n); return filt(rs.standard_normal(n),[150,900],'band')*(.5+.5*np.sin(np.pi*k))
def stinger(d=1.6):
    tt=T(d); return sum(np.sin(2*np.pi*f*tt) for f in (55,82.4,110,116.5))*np.exp(-tt*2.2)
pad=sum(tone(f*(1+d),t) for f in (73.42,87.31,110.0) for d in (-.003,.003))
add(filt(pad,650,'low')*env(N,.05,1.2),0,.026)
gust=(.6+.3*np.sin(2*np.pi*.31*t)+.2*np.sin(2*np.pi*.83*t))
add(filt(rs.standard_normal(N),[300,1600],'band')*gust*env(N,.01,1.0),0,.15)
def clang(d=.7):
    tt=T(d); return (np.sin(2*np.pi*1190*tt)+.6*np.sin(2*np.pi*2310*tt)+.3*np.sin(2*np.pi*3470*tt))*np.exp(-tt*9)+filt(rs.standard_normal(len(tt)),[2500,8000],'band')*np.exp(-tt*60)*.8
# baskin: davul, nal, kilic
add(drum(36,1.2),0,.75); add(stinger(1.2),0,.3); add(clang(.6),.05,.12); add(howl(320,1.4),.1,.05)
for at in np.arange(0,C[2],.11): add(hoof(),at,.11)
for at in np.arange(0,C[3],.36): add(drum(66,.35),at,.22)
add(stinger(1.0),C[3],.26); add(drum(38,1.1),C[3],.5); add(clang(.5),C[4],.12); add(thunder(1.2),C[4],.14)
# Borte: dortnala, yay, ok yagmuru
for at in np.arange(C[5],C[6],.1): add(hoof(),at,.13)
add(twang(),C[6]+.2,.3); add(twang(),C[7],.35)
for k in range(10): add(arrow(),C[7]+k*.09,.2)
# ordu
for at in np.arange(C[8],C[10],.38): add(drum(60,.35),at,.24); add(drum(48,.3),at+.13,.15)
add(stinger(1.0),C[9],.24)
add(howl(260,1.8),C[10],.05); add(drum(40,1.0),C[11],.45); add(clang(.5),C[11],.1)
# soru ve secim
add(stinger(),C[12],.32); add(drum(34,1.2),C[12],.5); add(drum(34,1.0),TM['a'],.45); add(clang(.5),TM['a'],.12)
add(rush(1.6),C[14],.12)
add(drum(34,1.1),TM['b'],.65); add(stinger(1.0),TM['b'],.3); add(clang(.5),TM['b'],.12)
for at in np.arange(C[13],C[17],.6): add(drum(52,.3),at,.16); add(drum(46,.3),at+.19,.1)
for at in np.arange(C[17],C[18],.42): add(drum(70,.35),at,.2)
add(stinger(),C[18],.3); add(drum(40,1.0),C[18],.5); add(howl(330,1.6),C[18]+.2,.07)
for x in C[1:]: add(whoosh(),x-.28,.16); add(drum(50,.6),x,.2)
# anlatim: sesle muzigi kisarak birlestir
sr,v=wavfile.read(sys.argv[1]); v=v.astype(float)/32768
v=resample_poly(v,SR,sr); v=filt(v,70,'high'); v=np.pad(v,(0,max(0,N-len(v))))[:N]
v*=0.9/np.max(np.abs(v))
lvl=np.sqrt(np.maximum(filt(v*v,8,'low'),0)); duck=1-0.5*np.clip(lvl/0.08,0,1)
out=v+mix*duck*0.9
out=np.tanh(out*1.15)/np.tanh(1.15); out*=env(N,.005,.6)
wavfile.write(sys.argv[2],SR,(np.clip(out,-1,1)*32000).astype(np.int16))
