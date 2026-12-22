"""scene26.html + b26.js uretir. python3 gen26.py (kaynak/ icinde)"""
import json
W=[["Aramızda",.1,.6],["casus",.6,.9],["var,",.9,1.1],["Börte!",1.1,1.6],
["Komşu",1.8,2.1],["atları",2.1,2.4],["sattı,",2.4,3.0],["ama",3.3,3.5],["altınımızı",3.5,4.0],["önceden",4.0,4.4],["biliyordu!",4.4,4.8],
["Gece",5.4,5.6],["izini",5.6,6.0],["sürdüm:",6.0,6.5],["Casusun",7.0,7.4],["kim",7.4,7.5],["olduğunu",7.5,7.9],["öğrendim!",7.9,8.5],
["Peki",8.9,9.2],["casusa",9.2,9.6],["ne",9.6,9.8],["yapalım?",9.8,10.1],
["A",10.5,10.6],["şıkkı.",10.6,11.2],["Hemen",11.4,11.7],["yakalayalım,",11.7,12.3],["ama",12.8,13.0],["arkasındaki",13.0,13.6],["kaçar.",13.6,14.1],
["B",14.5,14.6],["şıkkı.",14.6,15.1],["Sahte",15.4,15.8],["haber",15.8,16.0],["taşıtalım,",16.0,16.6],["ama",17.0,17.2],["oyun",17.2,17.5],["tehlikeli.",17.5,18.1],
["Cevabını",18.5,19.0],["yorumlara",19.0,19.4],["yaz.",19.4,19.8]]
A,B,CALL=10.53,14.51,18.51
CARD=10.2; END=20.1; DUR=22.1
cut=[0,.8,1.8,2.8,3.7,5.2,6.2,7.2,8.7,CARD,12.7,B,16.9,CALL-.05,END]
fn=['hook26','shadow26','horses26','count26','grin26','track26','sil_s26','eyes26','ask26','catch26','flee26','letter26','risk26','split26','end26']
assert len(cut)==len(fn)
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,1.8,'ARAMIZDA CASUS VAR!',84,Wh],
 [1.8,5.2,'ATLARI SATTI…',100,Y,'ALTINIMIZI BİLİYORDU!',3.2,76,R,12],
 [5.2,8.7,'İZİNİ SÜRDÜM…',100,Wh,'KİM OLDUĞUNU ÖĞRENDİM!',6.95,70,R,12],
 [8.7,CARD,'CASUSA NE',110,Wh,'YAPALIM?',9.6,120,Y,10],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':CARD,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Hemen yakalayalım','Ama arkasındaki kaçar','Sahte haber taşıtalım','Ama oyun tehlikeli'],'tx':tx,'end':['ONU','TANIDIN MI?']}
open('b26.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
import os; os.makedirs('../bolum26',exist_ok=True)
open('../bolum26/sfx26.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene25.html').read()
s=s.replace('src="b25.js"','src="b26.js"').replace('day:25','day:26')
i=s.index('const FNS={'); s=s[:i]+open('new26.js').read()+s[i:]
names=','.join(fn)+','
s=s.replace('const FNS={','const FNS={'+names,1)
assert 't<10.25||t>11.75' in s
s=s.replace('t<10.25||t>11.75','t<8.7||t>10.2')
assert 'const sk=fn===hook25?' in s
s=s.replace('const sk=fn===hook25?','const sk=fn===hook26?9*(1-.6*seg(T,0,1)):fn===shadow26||fn===catch26?7:fn===hook25?',1)
j=s.index('function draw(T)'); s=s[:j]+s[j:].replace('end25','end26')
open('scene26.html','w').write(s)
