"""scene30.html + b30.js uretir. python3 gen30.py (kaynak/ icinde)"""
import json
asr=json.load(open('../bolum30/asr_words.json'))['words']
sen=open('../bolum30/senaryo.txt').read().split()
assert len(sen)==len(asr)==45,(len(sen),len(asr))
W=[[w,round(a['start_ms']/1000,2),round(a['end_ms']/1000,2)] for w,a in zip(sen,asr)]
A,B,CALL=13.53,17.22,20.95
CARD=13.2; END=22.65; DUR=END+1.25
cut=[0,.9,1.78,3.0,4.28,5.6,7.22,8.8,10.15,11.9,CARD,14.45,15.7,B,19.2,CALL-.05,END]
fn=['hook30','grip30','gift30','knuckle30','alliance30','tugs30','eyes30','leave30','door30','ask30','think30','ride30','scatter30','close30','army30','split30','end30']
assert len(cut)==len(fn)
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,1.78,'KILICINI KAVRADI!',90,Wh,None,0,0,Y],
 [1.78,4.28,'İLK SÖZ',110,Wh,'HEDİYELİNİN!',2.3,100,Y,10],
 [4.28,7.22,'İTTİFAK',120,Wh,'KURULDU',5.0,120,Y,10],
 [7.22,8.8,'HERKES',130,Y,'SANA BAKIYOR',7.55,100,Wh,10],
 [8.8,11.9,'BİR BOY',120,Wh,'ÇIKIP GİTTİ!',9.6,110,R,10],
 [11.9,CARD,'PEŞİNDEN',110,Wh,'GİDELİM Mİ?',12.3,110,Y,10],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':CARD,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Peşinden gidelim','Ama kurultay dağılır','Bırakalım gitsin','Ama ordu toplanır'],'tx':tx,'end':['KARŞI BOY','NEREDE?']}
open('b30.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum30/sfx30.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene29.html').read()
assert 'src="b29.js"' in s and 'day:29' in s
s=s.replace('src="b29.js"','src="b30.js"').replace('day:29','day:30')
i=s.index('const FNS={'); s=s[:i]+open('new30.js').read()+s[i:]
s=s.replace('const FNS={','const FNS={'+','.join(fn)+',',1)
assert 't<10.65||t>12.15' in s
s=s.replace('t<10.65||t>12.15','t<11.9||t>13.2')
assert 'const sk=fn===hook29?' in s
s=s.replace('const sk=fn===hook29?','const sk=fn===hook30?9*(1-.6*seg(T,0,1)):fn===grip30||fn===knuckle30?7:fn===hook29?',1)
j=s.index('function draw(T)'); s=s[:j]+s[j:].replace('end29','end30')
open('scene30.html','w').write(s)
print(len(cut),DUR)
