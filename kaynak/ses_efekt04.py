import sys, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, resample_poly
NEW=lambda t:t
SR=48000; DUR=25.2; N=int(SR*DUR); rs=np.random.default_rng(2)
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
    t=T(d); f=np.interp(t,[0,.18,.5,d],[700,1500,1100,420])*(1+.09*np.sin(2*np.pi*11*t)*np.minimum(1,t*3))
    p=2*np.pi*np.cumsum(f)/SR
    x=sum(np.sin(k*p)/k for k in range(1,6))+filt(rs.standard_normal(len(t)),[900,3500],'band')*.5
    return filt(x,[400,4000],'band')*env(len(t),.05,.5)*(1+.35*np.sin(2*np.pi*13*t))
def hoof():
    t=T(.09); return filt(rs.standard_normal(len(t)),[500,2200],'band')*np.exp(-t*55)+np.sin(2*np.pi*140*t)*np.exp(-t*45)

t=T(DUR)
pad=sum(tone(f*(1+d),t) for f in (73.42,110.0,146.83) for d in (-.003,.003))
add(filt(pad,700,'low')*env(N,.05,1.2),0,.022)
w=filt(rs.standard_normal(N),[250,1100],'band')*(.6+.4*np.sin(2*np.pi*.23*t))
add(w*env(N,.2,1.0),0,.06)
add(neigh(),.15,.07)
for at in np.arange(.1,3.3,.42): add(drum(),at,.3)
for at in np.arange(.1,3.3,.36):
    for o,g in ((0,1),(.09,.7),(.2,.85)): add(hoof(),at+o,.14*g)
add(drum(40,1.4),3.35,.75); add(neigh(1.1),3.5,.11); add(howl(390,2.0),3.9,.06)
for at in np.arange(5.45,7.2,.85): add(drum(48,.3),at,.3); add(drum(44,.3),at+.2,.2)
for at in np.arange(7.25,10.1,.55): add(drum(52,.3),at,.22); add(drum(46,.3),at+.18,.14)
add(drum(38,1.4),8.9,.6)
for at in np.arange(10.15,16.7,.8): add(drum(55,.35),at,.26)
add(howl(440,1.6),11.5,.06); add(howl(330,1.6),14.9,.04)
for at in np.arange(16.75,22.2,.42): add(drum(70,.35),at,.24)
for at in np.arange(22.3,24.4,.7): add(drum(48,.3),at,.3); add(drum(44,.3),at+.2,.2)
add(drum(40,1.0),24.4,.5)
for x in [3.35,5.45,7.25,10.15,13.5,16.75,22.3]: add(whoosh(),x-.28,.16); add(drum(50,.6),x,.22)
# anlatim: sesle muzigi kisarak birlestir
sr,v=wavfile.read(sys.argv[1]); v=v.astype(float)/32768
v=resample_poly(v,SR,sr); v=filt(v,70,'high'); v=np.pad(v,(0,max(0,N-len(v))))[:N]
v*=0.9/np.max(np.abs(v))
lvl=np.sqrt(np.maximum(filt(v*v,8,'low'),0)); duck=1-0.5*np.clip(lvl/0.08,0,1)
out=v+mix*duck*0.9
out=np.tanh(out*1.15)/np.tanh(1.15); out*=env(N,.005,.6)
wavfile.write(sys.argv[2],SR,(np.clip(out,-1,1)*32000).astype(np.int16))
