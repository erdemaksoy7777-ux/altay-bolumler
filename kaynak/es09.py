"""Bolum 9: parcalari birlestir + es. python3 es09.py A|B (bolum09 klasorunde). Cikti ses_es.wav + b09_words.json"""
import numpy as np, json, sys
from scipy.io import wavfile
V = sys.argv[1] if len(sys.argv) > 1 else 'A'
rd = lambda f: wavfile.read(f)[1].astype(float)
sr = 24000
P1 = rd('p1%s_ham.wav' % V); P2 = rd('p2_ham.wav'); BH = rd('pB_harf.wav'); PB = rd('pB_ham.wav'); P3 = rd('p3_ham.wav'); P4 = rd('p4_ham.wav'); P6 = rd('p6_ham.wav'); P7 = rd('p7_ham.wav')
cut = lambda a, s, e: a[int(s*sr):int(e*sr) if e else len(a)]
Z = lambda d: np.zeros(int(d*sr))
# (dizi, kaynak baslangic, kaynak bitis, kelimeler [kelime, ham bas, ham son])
W1 = {'A': [["İlk",.1,.4],["yurtları",.4,.8],["nehir",.8,1.1],["kıyısına",1.1,1.4],["diktik,",1.4,2.1],["ama",2.2,2.3],["kış",2.3,2.6],["bastırdı",2.6,3.0],["ve",3.0,3.2],["erzak",3.2,3.6],["tükeniyor.",3.6,4.2]],
      'B': [["İlk",.1,.4],["yurtları",.4,.8],["dağ",.8,1.0],["eteğine",1.0,1.4],["diktik,",1.4,2.0],["ama",2.0,2.3],["kış",2.3,2.5],["bastırdı",2.5,3.1],["ve",3.1,3.2],["erzak",3.2,3.6],["tükeniyor.",3.6,4.1]]}[V]
end1 = 4.22 if V == 'A' else 4.18
parts = [
    (P1, 0, end1, W1), (None, .45),
    (P2, .15, .5, [["A:", .2, .4]]), (None, .3),
    (P2, .9, 3.85, [["Erzağı",1.0,1.3],["paylaşalım,",1.3,1.9],["herkes",2.2,2.6],["doyar",2.6,2.8],["ama",2.8,3.0],["çabuk",3.0,3.4],["biter.",3.4,3.8]]), (None, .35),
    (BH, .04, .52, [["B:", .08, .45]]), (None, .25),
    (PB, .05, None, [["Erzağı",.1,.4],["kilitleyelim,",.4,1.1],["uzun",1.5,1.8],["yeter",1.8,2.1],["ama",2.1,2.2],["halk",2.2,2.5],["kızar.",2.5,3.0]]), (None, .3),
    (P3, 0, 3.5, [["A",.1,.2],["mı,",.2,.5],["B",.7,.8],["mi?",.8,1.1],["Yorumlara",1.7,2.1],["yaz,",2.1,2.5],["takip",2.7,3.0],["et.",3.0,3.3]]), (None, .2),
    (P3, 3.5, 5.4, [["O",3.7,3.8],["gece",3.8,4.1],["ambarın",4.1,4.4],["kapısı",4.4,4.8],["aralıktı.",4.8,5.3]]), (None, .3),
    (P3, 5.4, 7.25, [["Biri",5.6,5.8],["erzağımıza",5.8,6.3],["el",6.3,6.4],["uzatmıştı.",6.4,7.1]]), (None, .45),
    (P6, .05, 3.58, [["Börte,",.1,.7],["karda",1.0,1.2],["izlere",1.2,1.7],["eğildi",1.7,2.2],["ve",2.3,2.4],["yüzü",2.4,2.6],["bembeyaz",2.6,3.1],["oldu.",3.1,3.5]]), (None, .45),
    (P4, .05, None, [["Ayak",.1,.4],["izleri,",.4,.9],["obanın",1.2,1.5],["içine",1.5,1.8],["gidiyordu.",1.8,2.3]]), (None, .4),
    (P7, .05, 2.28, [["Yani",.1,.4],["hırsız,",.4,1.1],["aramızdaydı.",1.4,2.2]]),
]
out, words, t = [], [], 0.0
for p in parts:
    if p[0] is None:
        out.append(Z(p[1])); t += p[1]; continue
    a, s, e, W = p
    seg = cut(a, s, e); n = len(seg)
    fd = min(int(.008*sr), n//4); seg[:fd] *= np.linspace(0, 1, fd); seg[-fd:] *= np.linspace(1, 0, fd)
    for w, b0, b1 in W:
        words.append([w, round(t + b0 - s, 2), round(t + b1 - s, 2)])
    out.append(seg); t += n / sr
y = np.concatenate(out)
wavfile.write('ses_es.wav', sr, y.astype(np.int16))
json.dump(words, open('b09_words.json', 'w'), ensure_ascii=False)
print('sure', round(len(y)/sr, 2))
for w in words: print(w)
