"""scene27.html + b27.js uretir. python3 gen27.py (kaynak/ icinde)"""
import json
asr=json.load(open('../bolum27/asr_words.json'))['words']
sen=open('../bolum27/senaryo.txt').read().split()
assert len(sen)==len(asr)==40
W=[[w,round(a['start_ms']/1000,2),round(a['end_ms']/1000,2)] for w,a in zip(sen,asr)]
A,B,CALL=11.57,14.8,18.5
CARD=11.2; END=20.15; DUR=END+1.2
cut=[0,.8,1.9,2.8,3.9,5.4,6.4,7.62,8.7,10.0,CARD,12.9,B,16.4,CALL-.05,END]
fn=['hook27','hand27','spy27','flee27','smile27','bow27','eyes27','chest27','lock27','ask27','think27','reachA27','refuse27','war27','split27','end27']
assert len(cut)==len(fn)
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,1.9,'KILICINI SAKLIYOR!',84,Wh],
 [1.9,5.4,'CASUS YAKALANDI…',100,Y,'ELÇİYİ YOLLAYAN KAÇTI!',3.4,70,R,12],
 [5.4,7.62,'«NEDEN',100,Wh,'KANDIRAYIM?»',6.3,100,Y,10],
 [7.62,10.0,'HEDİYE…',110,Wh,'TUZAK MI?',8.7,110,R,10],
 [10.0,CARD,'HEDİYEYİ',110,Wh,'ALALIM MI?',10.4,110,Y,10],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':CARD,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Alalım','Ama içini bilmiyoruz','Geri çevirelim','Ama savaş çıkar'],'tx':tx,'end':['İÇİNDE','NE VAR?']}
open('b27.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum27/sfx27.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene26.html').read()
s=s.replace('src="b26.js"','src="b27.js"').replace('day:26','day:27')
i=s.index('const FNS={'); s=s[:i]+open('new27.js').read()+s[i:]
names=','.join(fn)+','
s=s.replace('const FNS={','const FNS={'+names,1)
assert 't<8.7||t>10.2' in s
s=s.replace('t<8.7||t>10.2','t<9.9||t>11.2')
assert 'const sk=fn===hook26?' in s
s=s.replace('const sk=fn===hook26?','const sk=fn===hook27?9*(1-.6*seg(T,0,1)):fn===spy27||fn===hand27?7:fn===hook26?',1)
j=s.index('function draw(T)'); s=s[:j]+s[j:].replace('end26','end27')
open('scene27.html','w').write(s)
