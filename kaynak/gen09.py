"""b09.js uretir. python3 gen09.py <VOTE A|B> ['GEREKCE METNI' veya ''] (kaynak klasorunde)"""
import json, sys
V = sys.argv[1]; GR = sys.argv[2] if len(sys.argv) > 2 else ''
W = json.load(open('../bolum09/b09_words.json'))
t = {w[0] + str(i): w for i, w in enumerate(W)}
def at(word, n=0):
    k = [w for w in W if w[0] == word]; return k[n][1]
A = at('A:'); B = at('B:'); CALL = at('A'); TAKIP = at('takip'); OG = at('O'); BIRI = at('Biri'); AYAK = at('Ayak'); BORTE = at('Börte,'); YANI = at('Yani')
END = round(W[-1][2] + .15, 2); DUR = round(END + 2.1, 2)
cut = [0, 2.3, A - .05, round(at('herkes') - .05, 2), B - .05, round(at('uzun') - .1, 2), CALL - .05, round(at('Yorumlara') - .05, 2), OG - .1, BIRI - .1, BORTE - .1, round(at('bembeyaz') - .1, 2), AYAK - .1, YANI - .1, round(at('aramızdaydı.') - .1, 2), END]
fn = ['hook9', 'ambar9', 'shareA', 'emptyA', 'lockB', 'angryB', 'call9', 'split9', 'door9', 'hand9', 'borte9', 'borte9b', 'tracks9', 'crowd9', 'face9', 'end9']
cut = [round(c, 2) for c in cut]
tx = [[0, A - .05, 'YURT VAR.', 118, '#ffd23f', 'ERZAK YOK!', 1.0, 130, '#ff6a4a', 15]]
s1 = A - .05; s2 = round(s1 + 2.9, 2)
tx.append([s1, s2, "BÖRTE'NİN SIRRI:", 92, '#ffd23f', 'RÜZGÂRA KARŞI YAKLAŞIR', s1 + .25, 70, '#ffffff'])
if GR:
    tx.append([s2, round(s2 + 2.3, 2), GR, 64, '#ffffff', 'DEDİNİZ', s2 + .3, 80, '#ffd23f'])
tx += [[CALL - .05, OG - .1, 'A MI, B Mİ?', 120, '#ffd23f', 'YORUMLARA YAZ', CALL, 92, '#ffffff'],
       [OG - .1, BIRI - .1, 'O GECE…', 104, '#ffffff', 'AMBAR AÇIK!', at('ambarın'), 104, '#ff6a4a'],
       [BIRI - .1, BORTE - .1, 'BİRİ', 110, '#ffffff', 'ERZAĞI ÇALDI!', at('erzağımıza'), 100, '#ff6a4a'],
       [BORTE - .1, AYAK - .1, 'BÖRTE', 110, '#ffd23f', 'BEMBEYAZ!', at('bembeyaz'), 110, '#ffffff'],
       [AYAK - .1, YANI - .1, 'İZLER İÇERİ', 104, '#ffffff', 'GİDİYOR!', at('obanın'), 116, '#ff6a4a'],
       [YANI - .1, END, 'HIRSIZ', 120, '#ffffff', 'ARAMIZDA!', at('aramızdaydı.'), 120, '#ff6a4a']]
d = {'dur': DUR, 'words': W, 'tim': {'card': A - .05, 'a': A - .05, 'b': B - .05, 'call': CALL - .05, 'sub': round(TAKIP - .1, 2), 'lab': [3.0, round(A - .1, 2)]},
     'cut': cut, 'fn': fn, 'opts': ['Erzağı paylaşalım', 'Herkes doyar · ama çabuk biter', 'Erzağı kilitleyelim', 'Uzun yeter · ama halk kızar'],
     'tx': tx, 'end': ['HIRSIZ', 'KİM?']}
open('b09.js', 'w').write('window.B09=' + json.dumps(d, ensure_ascii=False) + ';')
open('sfx09.json.js', 'w').write('x=' + json.dumps({'dur': DUR, 'cut': cut, 'tim': d['tim']}))
print('dur', DUR, 'cut', cut)
