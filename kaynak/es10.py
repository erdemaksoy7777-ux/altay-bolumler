"""Bolum 10: parcalari birlestir + es. bolum10 klasorunde: python3 ../kaynak/es10.py -> ses_es.wav + b10_words.json"""
import numpy as np, json
from scipy.io import wavfile
sr = 24000
rd = lambda f: wavfile.read(f if f.endswith('harf_ham.wav') is False else f)[1].astype(float)
cut = lambda a, s, e: a[int(s*sr):int(e*sr) if e else len(a)]
Z = lambda d: np.zeros(int(d*sr))
P = {k: rd(k + '_ham.wav') for k in ['p1','p2','pB','p3','p4','p5','p6','s1','s2']}; P['pA_harf']=rd('pA_harf.wav'); P['pB_harf']=rd('pB_harf.wav')
parts = [
 ('p1', .05, 2.7, [["Erzağı",.2,.5],["paylaştık,",.5,1.3],["ama",1.4,1.5],["hırsız",1.5,1.8],["yakalandı:",1.8,2.3],["Tuğrul!",2.3,2.65]]), (None, .3),
 ('pA_harf', .04, .5, [["A:", .06, .46]]), (None, .2),
 ('p2', .05, 2.95, [["Affedelim,",.1,.9],["bir",1.0,1.2],["yiğit",1.2,1.4],["kazanırız",1.4,1.9],["ama",1.9,2.1],["halk",2.1,2.4],["söylenir.",2.4,2.9]]), (None, .35),
 ('pB_harf', .04, .52, [["B:", .08, .45]]), (None, .25),
 ('pB', .05, 3.55, [["Cezalandıralım,",.1,1.0],["düzen",1.2,1.5],["kurulur",1.5,2.2],["ama",2.2,2.4],["bir",2.4,2.5],["yiğit",2.5,2.8],["kaybederiz.",2.8,3.5]]), (None, .3),
 ('p3', 0, 3.3, [["A",.1,.3],["mı,",.3,.5],["B",.8,1.0],["mi?",1.0,1.2],["Yorumlara",1.6,2.0],["yaz,",2.0,2.4],["takip",2.6,3.0],["et.",3.0,3.3]]), (None, .4),
 ('s1', .05, 2.25, [["Tuğrul,",.1,.8],["oğlu",.9,1.2],["aç",1.2,1.5],["diye",1.5,1.6],["çalmıştı.",1.6,2.2]]), (None, .35),
 ('s2', .05, 1.35, [["Kararı",.1,.5],["yarın",.5,.8],["vereceğim.",.8,1.3]]), (None, .4),
 ('p4', .05, 2.65, [["O",.1,.3],["akşam",.3,.6],["mavi",.6,.9],["tuğu",.9,1.2],["diktik:",1.2,1.5],["adımız",1.5,1.8],["Mavi",1.8,2.0],["Tuğ",2.0,2.3],["Beyliği!",2.3,2.6]]), (None, .3),
 ('p5', .05, 2.4, [["Ama",.1,.3],["bu",.3,.4],["ad",.4,1.0],["bir",1.1,1.2],["düşmanı",1.2,1.6],["uyandırdı.",1.6,2.3]]), (None, .4),
 ('p6', .05, 2.2, [["Ufukta",.1,.5],["kurt",.5,.8],["başlı",.8,1.1],["bayraklar",1.1,1.7],["belirdi.",1.7,2.1]]),
]
out, words, t = [], [], 0.0
for p in parts:
    if p[0] is None: out.append(Z(p[1])); t += p[1]; continue
    k, s, e, W = p
    seg = cut(P[k], s, e).copy(); n = len(seg)
    fd = min(int(.008*sr), n//4); seg[:fd] *= np.linspace(0,1,fd); seg[-fd:] *= np.linspace(1,0,fd)
    for w, b0, b1 in W: words.append([w, round(t + b0 - s, 2), round(t + b1 - s, 2)])
    out.append(seg); t += n/sr
y = np.concatenate(out)
wavfile.write('ses_es.wav', sr, y.astype(np.int16))
json.dump(words, open('b10_words.json','w'), ensure_ascii=False)
print('sure', round(len(y)/sr,2))
for w in words: print(w)
