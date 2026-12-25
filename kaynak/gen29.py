"""scene29.html + b29.js uretir. python3 gen29.py (kaynak/ icinde)"""
import json
asr=json.load(open('../bolum29/asr_words.json'))['words']
sen=open('../bolum29/senaryo.txt').read().split()
# ASR 'hediye ile' -> 'Hediyeyle' birlestir (44 -> 43)
m=[]
i=0
while i<len(asr):
    a=asr[i]
    if a['text'].lower().startswith('hediye') and i+1<len(asr) and asr[i+1]['text'].lower().startswith('ile'):
        m.append({'start_ms':a['start_ms'],'end_ms':asr[i+1]['end_ms']}); i+=2
    else: m.append(a); i+=1
assert len(sen)==len(m)==43,(len(sen),len(m))
W=[[w,round(a['start_ms']/1000,2),round(a['end_ms']/1000,2)] for w,a in zip(sen,m)]
A,B,CALL=12.54,15.96,19.58
CARD=12.2; END=21.15; DUR=END+1.2
cut=[0,.9,2.1,3.0,3.75,5.0,6.85,8.7,10.45,CARD,13.5,B,17.4,CALL-.05,END]
fn=['hook29','push29','hands29','faces29','gift29','cond29','borte29','circle29','ask29','think29','reachA29','refuse29','whisper29','split29','end29']
assert len(cut)==len(fn)
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,2.1,'BOYLAR KAPIMIZDA!',96,Wh,'ALTAY',0,80,Y,5],
 [2.1,3.75,'HEPSİ BİR',110,Wh,'ŞEY İSTİYOR',2.67,110,Y,10],
 [3.75,5.0,'«HEDİYEYLE',100,Y,'GELEN»',4.25,110,Wh,10],
 [5.0,6.85,'«ŞARTLA',120,R,'GELEN»',5.7,120,Wh,10],
 [6.85,8.7,'BÖRTE',130,Wh,'HÂLÂ KÜS',7.2,100,R,10],
 [8.7,10.45,'KURULTAY',120,Y,'YARIN!',9.2,120,Wh,10],
 [10.45,CARD,'İLK SÖZ',110,Wh,'KİMİN?',11.0,120,Y,10],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':CARD,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Hediyeyle gelene','Ama öteki kızar','Şartla gelene','Ama zayıf görünürüz'],'tx':tx,'end':['KİM KARŞI','ÇIKACAK?']}
open('b29.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum29/sfx29.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene28.html').read()
assert 'src="b28.js"' in s and 'day:28' in s
s=s.replace('src="b28.js"','src="b29.js"').replace('day:28','day:29')
i=s.index('const FNS={'); s=s[:i]+open('new29.js').read()+s[i:]
s=s.replace('const FNS={','const FNS={'+','.join(fn)+',',1)
assert 't<9.95||t>11.45' in s
s=s.replace('t<9.95||t>11.45','t<10.65||t>12.15')
assert 'const sk=fn===hook28?' in s
s=s.replace('const sk=fn===hook28?','const sk=fn===hook29?9*(1-.6*seg(T,0,1)):fn===hands29||fn===borte29?7:fn===hook28?',1)
j=s.index('function draw(T)'); s=s[:j]+s[j:].replace('end28','end29')
open('scene29.html','w').write(s)
print(len(cut),DUR)
