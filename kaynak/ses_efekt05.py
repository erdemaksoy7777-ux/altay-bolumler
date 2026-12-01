import sys, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, resample_poly
NEW=lambda t:t
SR=48000; DUR=23.0; N=int(SR*DUR); rs=np.random.default_rng(5)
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

def thunder(d=2.2):
    t=T(d); x=filt(rs.standard_normal(len(t)),180,'low')*3*np.exp(-t*1.6)
    x+=filt(rs.standard_normal(len(t)),[900,5000],'band')*np.exp(-t*22)*.8
    return x*env(len(t),.003,.4)
t=T(DUR)
pad=sum(tone(f*(1+d),t) for f in (65.41,98.0,155.56) for d in (-.003,.003))
add(filt(pad,700,'low')*env(N,.05,1.2),0,.022)
gust=(.65+.25*np.sin(2*np.pi*.31*t)+.15*np.sin(2*np.pi*.83*t))
lvl_w=np.interp(t,[0,1.9,2.1,4.4,4.8,13.4,13.7,19,23],[1,1,.45,.5,1,.85,.4,.7,.7])
add(filt(rs.standard_normal(N),[200,900],'band')*gust*lvl_w*env(N,.01,1.0),0,.16)
add(filt(rs.standard_normal(N),[1500,4000],'band')*gust**3*lvl_w*env(N,.01,1.0),0,.03)
for at,g in ((0,.5),(.75,.32),(1.35,.28),(5.0,.4),(9.4,.22)): add(thunder(),at,g)
add(neigh(),.2,.09)
for at in np.arange(.05,4.4,.42): add(drum(),at,.28)
for at in np.arange(1.9,4.5,.36):
    for o,g in ((0,1),(.09,.7),(.2,.85)): add(hoof(),at+o,.12*g)
add(drum(40,1.4),6.55,.7); add(howl(300,2.0),6.0,.04)
for at in np.arange(7.45,13.4,.62): add(drum(52,.3),at,.24); add(drum(46,.3),at+.18,.15)
add(neigh(1.0),7.9,.07); add(howl(430,1.7),12.4,.05)
for at in np.arange(13.55,19.1,.42): add(drum(70,.35),at,.22)
for at in np.arange(19.25,22.0,.7): add(drum(48,.3),at,.3); add(drum(44,.3),at+.2,.2)
add(drum(40,1.0),22.1,.5)
for x in [1.85,4.55,5.95,7.45,9.2,10.8,12.25,13.5,19.2]: add(whoosh(),x-.28,.16); add(drum(50,.6),x,.2)
# anlatim: sesle muzigi kisarak birlestir
sr,v=wavfile.read(sys.argv[1]); v=v.astype(float)/32768
v=resample_poly(v,SR,sr); v=filt(v,70,'high'); v=np.pad(v,(0,max(0,N-len(v))))[:N]
v*=0.9/np.max(np.abs(v))
lvl=np.sqrt(np.maximum(filt(v*v,8,'low'),0)); duck=1-0.5*np.clip(lvl/0.08,0,1)
out=v+mix*duck*0.9
out=np.tanh(out*1.15)/np.tanh(1.15); out*=env(N,.005,.6)
wavfile.write(sys.argv[2],SR,(np.clip(out,-1,1)*32000).astype(np.int16))
