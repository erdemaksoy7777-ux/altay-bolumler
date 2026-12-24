"""Ara icerik 24.12 sesi: kaynak/ses_efekt23.py sentez fonksiyonlari (telifsiz) + klon ses (n_ham.wav, Speko/Cartesia sonic-3.5, speed 0.9). python3 ses.py"""
import pathlib, sys, json
import numpy as np
from scipy.io import wavfile
H=pathlib.Path(__file__).resolve().parent
src=(H/'../../kaynak/ses_efekt23.py').resolve().read_text()
(H/'sfx.json.js').write_text('x='+json.dumps({'dur':12.6,'cut':[0,2.9,5.6,10.6],'tim':{}}))
sys.argv=['x',str(H/'n_ham.wav'),str(H/'ses_mix.wav'),str(H/'sfx.json.js')]
exec(src[:src.index('# kul ve arayis')])          # fonksiyonlar, pad
add(drum(36,1.2),0,.7); add(stinger(1.2),0,.25)
for at in np.arange(.6,2.8,.6): add(drum(50,.35),at,.18)
for at in np.arange(2.9,5.5,.45): add(drum(56,.3),at,.24); add(drum(46,.3),at+.22,.12)
for k,f in enumerate((440,523,587,523,440,392)): tt=T(.8); add(tone(f,tt)*np.exp(-tt*5),2.95+k*.42,.07)
add(stinger(1.4),5.6,.3); add(drum(34,1.2),5.6,.6)
for at in (5.9,6.3,7.6): add(clang(.5),at,.13); add(drum(60,.4),at,.35)
for at in np.arange(5.9,10.5,.6): add(drum(52,.35),at,.2)
for k,f in enumerate((294,349,440,349,392,294,330)): tt=T(1.0); add(tone(f,tt)*np.exp(-tt*4),6.0+k*.65,.06)
add(drum(34,1.2),10.6,.7); add(stinger(1.6),10.6,.35); add(clang(.5),11.0,.12)
for at in np.arange(11.2,12.3,.42): add(drum(66,.35),at,.2)
for x in C[1:]: add(whoosh(),x-.28,.3)
sr,v=wavfile.read(sys.argv[1]); v=v.astype(float); v=v[:,0] if v.ndim>1 else v
v=np.r_[np.zeros(int(.1*sr)),v]; v=resample_poly(v,SR,sr); v=filt(v,70,'high'); v=np.pad(v,(0,max(0,N-len(v))))[:N]; v*=.9/np.max(np.abs(v))
lvl=np.sqrt(np.maximum(filt(v*v,8,'low'),0)); duck=1-.55*np.clip(lvl/.08,0,1)
out=np.tanh((v+mix*duck*1.1)*1.1); out*=env(N,.005,.5)
wavfile.write(sys.argv[2],SR,(np.clip(out/np.max(np.abs(out))*.9,-1,1)*32000).astype(np.int16))
