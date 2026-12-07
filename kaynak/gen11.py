"""b11.js uretir (kaynak klasorunde). python3 gen11.py ['GEREKCE']"""
import json, sys
GR = sys.argv[1] if len(sys.argv) > 1 else ''
w = [("Tuğrul'u",.1,.45),("affettik,",.45,1.0),("ama",1.5,1.7),("halkı",1.7,2.0),("sayınca",2.0,2.4),("erzak",2.4,2.8),("yetmiyor!",2.8,3.3),
 ("Atlılar",3.5,4.0),("çekildi,",4.0,4.4),("ama",5.0,5.2),("açlık",5.2,5.4),("çekilmedi.",5.4,6.0),
 ("A:",6.19,6.7),("Avlanalım,",6.9,7.6),("av",7.6,7.8),("bulunur",7.8,8.3),("ama",8.3,8.4),("tipi",8.4,8.7),("öldürür.",8.7,9.2),
 ("B:",9.54,10.1),("Komşudan",10.3,10.7),("isteyelim,",10.7,11.2),("yardım",11.5,11.9),("gelir",11.9,12.2),("ama",12.3,12.5),("borçlanırız.",12.5,13.1),
 ("A",13.4,13.6),("mı,",13.6,13.8),("B",14.0,14.2),("mi?",14.2,14.4),("Yorumlara",14.9,15.3),("yaz,",15.3,15.7),("takip",15.8,16.2),("et.",16.2,16.4),
 ("O",16.8,16.9),("gece",16.9,17.1),("çadırları",17.1,17.6),("saydım,",17.6,18.0),("sonra",18.2,18.5),("insanları.",18.5,19.1),("Rakamlar",19.8,20.3),("tutmadı.",20.3,20.7),
 ("Kamptaki",21.1,21.5),("yaşlı",21.5,21.9),("gözlerimi",21.9,22.4),("kaçırdı.",22.4,22.9),("Sayıda",23.3,23.6),("eksik",23.6,23.9),("vardı,",23.9,24.3),("ama",24.7,24.8),("kimse",24.8,25.2),("kayıp",25.2,25.4),("demedi.",25.4,25.8)]
W = [list(x) for x in w]
json.dump(W, open('../bolum11/b11_words.json', 'w'), ensure_ascii=False)
def at(word, n=0): return [x for x in W if x[0] == word][n][1]
A = at('A:'); B = at('B:'); CALL = at('A', 0); TAKIP = at('takip')
END = round(W[-1][2] + .15, 2); DUR = round(END + 2.9, 2)
cut = [0, 1.6, 3.4, 5.0, A - .05, 7.7, B - .05, 11.3, CALL - .05, TAKIP - .05, 16.75, 18.3, 19.7, 21.05, 23.25, 24.7, END]
fn = ['hook11', 'sacks11', 'atlilar11', 'hungry11', 'hunt11', 'hunt11b', 'envoy11', 'neighbor11', 'call9', 'split11', 'count11', 'count11b', 'sacks11', 'elder11', 'missing11', 'face9', 'end9']
cut = [round(c, 2) for c in cut]
tx = [[0, 3.4, 'TUĞRUL AFFEDİLDİ', 84, '#ffffff', 'ERZAK YETMİYOR!', 1.4, 110, '#ff6a4a', 15]]
s1 = 3.4
tx += [[3.4, 5.0, 'ATLILAR: KURT BOYU', 76, '#ffd23f', 'ÖNCÜLERİ ÇEKİLDİ', 3.9, 84, '#ffffff'],
       [5.0, A - .05, 'AÇLIK', 110, '#ff6a4a', 'ÇEKİLMEDİ!', 5.4, 110, '#ffffff'],
       [CALL - .05, 16.65, 'A MI, B Mİ?', 120, '#ffd23f', 'YORUMLARA YAZ', CALL, 92, '#ffffff'],
       [16.65, 19.6, 'ÇADIRLAR SAYILDI', 88, '#ffffff', 'İNSANLAR SAYILDI', 18.2, 88, '#ffd23f'],
       [19.7, 21.0, 'RAKAMLAR', 110, '#ffffff', 'TUTMADI!', 20.3, 120, '#ff6a4a'],
       [21.05, 23.2, 'YAŞLI', 110, '#ffffff', 'GÖZ KAÇIRDI', 21.9, 100, '#ffd23f'],
       [23.25, END, 'SAYIDA', 110, '#ffffff', 'EKSİK VAR!', 23.9, 120, '#ff6a4a']]
d = {'dur': DUR, 'words': W, 'tim': {'card': round(A - .05, 2), 'a': round(A - .05, 2), 'b': round(B - .05, 2), 'call': round(CALL - .05, 2), 'sub': round(TAKIP - .1, 2), 'lab': [0, 0]},
     'cut': cut, 'fn': fn, 'opts': ['Avlanalım', 'Av bulunur · ama tipi öldürür', 'Komşudan isteyelim', 'Yardım gelir · ama borçlanırız'],
     'tx': tx, 'end': ['KİM', 'EKSİK?']}
open('b11.js', 'w').write('window.B11=' + json.dumps(d, ensure_ascii=False) + ';')
open('../bolum11/sfx11.json.js', 'w').write('x=' + json.dumps({'dur': DUR, 'cut': cut, 'tim': d['tim']}))
print('dur', DUR, 'cut', cut)
