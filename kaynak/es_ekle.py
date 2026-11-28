"""Noktalama yerlerine es ekler. python3 es_ekle.py sahne.html ses.wav yeni_ses.wav harita.json
Sahnedeki WORDS (eski zamanlar) okunur; harita [yeni_t, eski_t] noktalarini verir."""
import sys, re, json, numpy as np
from scipy.io import wavfile
html, src, dst, mp = sys.argv[1:]
words = json.loads(re.search(r'const WORDS=(\[.*?\]);\n', open(html).read()).group(1))
# A / B secenek cumleleri WORDS'te yok (kart gosteriliyor)
words += [["A",21.2,21.4],["Yavruyu",21.4,21.8],["kurtaralım.",21.8,22.4],["B:",22.7,22.9],["Kampı",22.9,23.2],["koruyalım.",23.2,23.8],["Yorumlara",24.0,24.5]]
sr, x = wavfile.read(src); x = x.astype(np.float32)
hop = int(sr*.01)
rms = np.array([np.sqrt(np.mean(x[i:i+hop]**2)) for i in range(0, len(x), hop)])
quiet = rms < 0.02*rms.max()
cuts = []
for i in range(len(words)-1):
    w, _, end = words[i]; nxt = words[i+1][1]
    if w[-1] not in ',.:!?': continue
    target = .62 if w[-1] in '.!?' else .42
    lo, hi = max(0, int((end-.12)*100)), min(len(rms)-1, int((nxt+.10)*100))
    k = lo + int(np.argmin(rms[lo:hi+1]))
    a = k
    while a > 0 and quiet[a-1]: a -= 1
    b = k
    while b < len(rms)-1 and quiet[b+1]: b += 1
    have = (b-a+1)*.01 if quiet[k] else 0
    add = round(max(0, target-have), 2)
    if add > 0: cuts.append(((k+.5)*.01, add, w))
out, prev, shift, pts = [], 0, 0.0, [[0, 0]]
f = int(sr*.008)
for t, add, w in cuts:
    i = int(t*sr); seg = x[prev:i].copy()
    seg[-f:] *= np.linspace(1, 0, f)
    if prev: seg[:f] *= np.linspace(0, 1, f)
    out += [seg, np.zeros(int(add*sr), np.float32)]
    pts.append([round(t+shift, 3), round(t, 3)]); shift += add; pts.append([round(t+shift, 3), round(t+.001, 3)]); prev = i
tail = x[prev:].copy(); tail[:f] *= np.linspace(0, 1, f); out.append(tail)
pts.append([round(30.0+shift, 3), 30.0])
wavfile.write(dst, sr, np.concatenate(out).astype(np.int16))
json.dump(pts, open(mp, 'w'))
print('es sayisi', len(cuts), 'eklenen sn', round(shift, 2), 'video sn', round(30+shift, 2))
print([(c[2], c[1]) for c in cuts])
