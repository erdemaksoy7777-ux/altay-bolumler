"""scene28.html + b28.js uretir. python3 gen28.py (kaynak/ icinde)"""
import json
asr=json.load(open('../bolum28/asr_words.json'))['words']
sen=open('../bolum28/senaryo.txt').read().split()
assert len(sen)==len(asr)==43,(len(sen),len(asr))
W=[[w,round(a['start_ms']/1000,2),round(a['end_ms']/1000,2)] for w,a in zip(sen,asr)]
A,B,CALL=11.75,15.07,18.84
CARD=11.45; END=20.5; DUR=END+1.2
cut=[0,.8,2.15,3.2,4.7,5.9,7.5,8.95,9.9,CARD,13.0,B,16.7,CALL-.05,END]
fn=['hook28','hand28','chest28','lift28','envoy28','flags28','altay28','flat28','ask28','think28','reachA28','refuse28','war28','split28','end28']
assert len(cut)==len(fn)
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,2.15,"BÖRTE'Yİ İSTİYOR!",96,Wh],
 [2.15,4.7,'SANDIĞI ALDIK…',100,Y,'İÇİNDEN BAŞLIK ÇIKTI!',3.2,70,R,12],
 [4.7,5.9,'«BEĞENDİN',110,Wh,'Mİ?»',5.0,110,Y,10],
 [5.9,7.5,'İTTİFAK!',130,Y],
 [7.5,8.95,'CEVAP VERMEDEN…',90,Wh],
 [8.95,9.9,'«PEK DEĞİL.»',120,R],
 [9.9,CARD,'KABUL',110,Wh,'EDELİM Mİ?',10.3,110,Y,10],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':CARD,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Kabul edelim','Ama avcımız küser','Reddedelim','Ama ittifak biter'],'tx':tx,'end':['NEDEN','PEK DEĞİL?']}
open('b28.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum28/sfx28.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene27.html').read()
assert 'src="b27.js"' in s and 'day:27' in s
s=s.replace('src="b27.js"','src="b28.js"').replace('day:27','day:28')
i=s.index('const FNS={'); s=s[:i]+open('new28.js').read()+s[i:]
names=','.join(fn)+','
s=s.replace('const FNS={','const FNS={'+names,1)
assert 't<9.9||t>11.2' in s
s=s.replace('t<9.9||t>11.2','t<9.95||t>11.45')
assert 'const sk=fn===hook27?' in s
s=s.replace('const sk=fn===hook27?','const sk=fn===hook28?9*(1-.6*seg(T,0,1)):fn===chest28||fn===flat28?7:fn===hook27?',1)
j=s.index('function draw(T)'); s=s[:j]+s[j:].replace('end27','end28')
open('scene28.html','w').write(s)
print(len(cut),DUR)
