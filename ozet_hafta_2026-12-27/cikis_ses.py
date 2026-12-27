"""Cikis karti icin 3,2 sn telifsiz sentez muzik (ses_efekt24.py'deki pad/stinger/davul tarifi)."""
import numpy as np
from scipy.io import wavfile
SR=48000; N=int(SR*3.2); t=np.arange(N)/SR
pad=sum(a*np.sin(2*np.pi*f*(1+d)*(k+1)*t) for f in (73.42,110,146.83,220) for d in (-.003,.003) for k,a in enumerate((1,.5,.25)))
x=.05*pad*np.interp(t,[0,.08,2.3,3.15,3.2],[0,1,1,0,0])
x+=.35*sum(np.sin(2*np.pi*f*t) for f in (55,82.4,110,146.8))*np.exp(-t*2.2)*np.minimum(1,t/.005)
def drum(at,g):
    i=int(at*SR); s=t[:N-i]; p=2*np.pi*np.cumsum(62*(1+1.4*np.exp(-s*28)))/SR; x[i:]+=g*np.sin(p)*np.exp(-s*8)
for at,g in ((0,.9),(.6,.5),(1.2,.8),(1.8,.5),(2.0,.5)): drum(at,g)
x*=.30/np.sqrt((x[:SR]**2).mean()); x=np.tanh(x)
wavfile.write(__file__.rsplit('/',1)[0]+'/cikis_ses.wav',SR,(x*28000).astype(np.int16))
