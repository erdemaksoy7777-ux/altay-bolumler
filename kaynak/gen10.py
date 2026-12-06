"""b10.js uretir (kaynak klasorunde). python3 gen10.py ['GEREKCE']"""
import json, sys
GR = sys.argv[1] if len(sys.argv) > 1 else ''
W = json.load(open('../bolum10/b10_words.json'))
def at(word, n=0):
    return [w for w in W if w[0] == word][n][1]
A = at('A:'); B = at('B:'); CALL = at('A', 0); TAKIP = at('takip'); S1 = at('Tuğrul,'); S2 = at('Kararı'); P4 = at('O'); P5 = at('Ama'); P6 = at('Ufukta')
END = round(W[-1][2] + .15, 2); DUR = round(END + 2.1, 2)
cut = [0, 1.4, A - .05, round(at('bir', 0) - .1, 2), B - .05, round(at('düzen') - .05, 2), CALL - .05, round(TAKIP - .05, 2), S1 - .1, round(at('çalmıştı.') - .6, 2), S2 - .1, P4 - .05, round(at('adımız') - .05, 2), P5 - .05, P6 - .05, END]
fn = ['hook10', 'thief10b', 'forgive10', 'warrior10', 'punish10', 'lose10', 'call9', 'split10', 'child10', 'hand9', 'face9', 'tug10', 'banner10', 'wolfSky10', 'horizon10', 'end9']
cut = [round(c, 2) for c in cut]
tx = [[0, A - .05, 'HIRSIZ YAKALANDI', 96, '#ffd23f', 'TUĞRUL!', at('Tuğrul!') - .1, 140, '#ff6a4a', 15]]
s1 = A - .05
if GR:
    tx.append([s1 + .3, round(s1 + 2.6, 2), GR, 62, '#ffffff', 'DEDİNİZ', s1 + .6, 80, '#ffd23f'])
tx += [[CALL - .05, S1 - .1, 'A MI, B Mİ?', 120, '#ffd23f', 'YORUMLARA YAZ', CALL, 92, '#ffffff'],
       [S1 - .1, S2 - .1, 'OĞLU AÇ DİYE', 96, '#ffffff', 'ÇALMIŞ!', at('çalmıştı.') - .1, 120, '#ff6a4a'],
       [S2 - .1, P4 - .05, 'KARAR YARIN', 110, '#ffffff', 'SİZİN OYUNUZLA!', at('yarın'), 80, '#ffd23f'],
       [P4 - .05, at('adımız') - .05, 'MAVİ TUĞ', 120, '#8fc2ff', 'DİKİLDİ!', at('tuğu'), 110, '#ffffff'],
       [at('adımız') - .05, P5 - .05, 'MAVİ TUĞ', 124, '#8fc2ff', 'BEYLİĞİ!', at('Tuğ'), 130, '#ffd23f'],
       [P5 - .05, P6 - .05, 'BU AD BİR', 104, '#ffffff', 'DÜŞMANI UYANDIRDI!', at('düşmanı'), 92, '#ff6a4a'],
       [P6 - .05, END, 'UFUKTA', 110, '#ffffff', 'KURT BAŞLI BAYRAKLAR!', at('kurt'), 80, '#ff6a4a']]
d = {'dur': DUR, 'words': W, 'tim': {'card': round(A - .05, 2), 'a': round(A - .05, 2), 'b': round(B - .05, 2), 'call': round(CALL - .05, 2), 'sub': round(TAKIP - .1, 2), 'lab': [0, 0]},
     'cut': cut, 'fn': fn, 'opts': ['Affedelim', 'Bir yiğit kazanırız · ama halk söylenir', 'Cezalandıralım', 'Düzen kurulur · ama bir yiğit gider'],
     'tx': tx, 'end': ['ATLILAR', 'KİM?']}
open('b10.js', 'w').write('window.B10=' + json.dumps(d, ensure_ascii=False) + ';')
open('sfx10.json.js', 'w').write('x=' + json.dumps({'dur': DUR, 'cut': cut, 'tim': d['tim']}))
print('dur', DUR, 'cut', cut)
