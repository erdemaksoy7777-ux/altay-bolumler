"""Ara icerik 19.12 sesi: kaynak/ses_efekt23.py sentez fonksiyonlari + klon ses (bolum15/n1_ham.wav). python3 ses.py"""
import pathlib, sys, json
import numpy as np
from scipy.io import wavfile
H=pathlib.Path(__file__).resolve().parent
src=(H/'../../kaynak/ses_efekt23.py').resolve().read_text()
(H/'sfx.json.js').write_text('x='+json.dumps({'dur':12.6,'cut':[0,2.7,6.3,9.6],'tim':{}}))
sys.argv=['x',str(H/'ses_ham.wav'),str(H/'ses_mix.wav'),str(H/'sfx.json.js')]
exec(src[:src.index('# kul ve arayis')])          # fonksiyonlar, pad, ruzgar
add(drum(36,1.2),0,.7); add(stinger(1.2),0,.28)
for at in np.arange(.3,2.4,.45): add(drum(54,.3),at,.14)
add(twang(),2.35,.35); add(arrow(),2.4,.4)
for at in np.arange(2.7,9.5,.6): add(drum(52,.35),at,.22); add(drum(46,.3),at+.3,.12)
for at in (3.0,3.8,4.7): add(clang(.5),at,.14); add(drum(60,.4),at,.4)
add(stinger(1.2),5.3,.22)
add(rush(3.2),6.3,.22)
for f,at in ((523,6.9),(659,7.08),(784,7.5),(1047,7.68)): tt=T(.9); add(np.sin(2*np.pi*f*tt)*np.exp(-tt*4),at,.09)
for k,f in enumerate((294,349,440,349,392,294)): tt=T(1.0); add(tone(f,tt)*np.exp(-tt*4),2.8+k*.6,.07); add(tone(f,tt)*np.exp(-tt*4),6.4+k*.5,.06)
add(drum(34,1.2),9.6,.7); add(stinger(1.6),9.6,.35); add(howl(330,1.8),9.9,.12); add(clang(.5),10.0,.12)
for at in np.arange(10.2,12.0,.42): add(drum(66,.35),at,.22)
for x in C[1:]: add(whoosh(),x-.28,.3)
sr,v=wavfile.read(sys.argv[1]); v=v.astype(float); v=v[:,0] if v.ndim>1 else v
v=np.r_[np.zeros(int(.1*sr)),v]; v=resample_poly(v,SR,sr); v=filt(v,70,'high'); v=np.pad(v,(0,max(0,N-len(v))))[:N]; v*=.9/np.max(np.abs(v))
lvl=np.sqrt(np.maximum(filt(v*v,8,'low'),0)); duck=1-.55*np.clip(lvl/.08,0,1)
out=np.tanh((v+mix*duck*1.1)*1.1); out*=env(N,.005,.5)
wavfile.write(sys.argv[2],SR,(np.clip(out/np.max(np.abs(out))*.9,-1,1)*32000).astype(np.int16))
