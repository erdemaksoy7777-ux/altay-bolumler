"""scene23.html + b23.js uretir. python3 gen23.py (kaynak/ icinde)"""
import json
W=[["Börte,",.1,.6],["arkanda",.7,1.1],["bıçak",1.1,1.4],["var!",1.4,1.75],
["Tuğrul",2.1,2.4],["konuşamadı,",2.4,3.1],["gözleriyle",3.2,3.8],["uyardı!",3.8,4.3],
["İlk",4.8,5.0],["pazarda",5.0,5.4],["tezgâhlar",5.4,6.0],["devrildi,",6.0,6.65],["kavga",6.8,7.2],["çıktı!",7.2,7.65],
["Yeni",8.0,8.2],["gelen",8.2,8.5],["boy,",8.5,8.9],["erzak",9.2,9.5],["için",9.5,9.7],["bıçak",9.7,10.0],["çekti.",10.0,10.45],
["Peki",10.9,11.1],["bıçak",11.1,11.4],["çekene",11.4,11.8],["ne",11.8,11.95],["yapalım?",11.95,12.3],
["A",12.7,12.9],["şıkkı.",12.9,13.4],["Obadan",13.65,14.1],["kovalım,",14.1,14.55],["ama",14.9,15.1],["boyu",15.1,15.4],["düşman",15.4,15.8],["olur.",15.8,16.2],
["B",16.6,16.8],["şıkkı.",16.8,17.3],["Affedelim,",17.6,18.2],["ama",18.4,18.6],["kimse",18.6,19.0],["pazara",19.0,19.3],["gelmez.",19.3,19.9],
["Cevabını",20.4,20.9],["yorumlara",20.9,21.4],["yaz.",21.4,21.9]]
A,B,CALL=12.7,16.6,20.4
END=22.1; DUR=24.1; CARD=12.45
cut=[0,.8,1.9,3.0,4.4,5.5,6.5,7.7,8.9,10.5,11.5,CARD,14.8,16.5,18.4,CALL-.05,END]
fn=['hook23','knife23','eyes23','grab23','market23','fall23','brawl23','youth23','gold23','kneel23','ask23','accept23','foe22','forgive23','empty23','split22','end9']
assert len(cut)==len(fn)
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,1.9,'ARKANDA BIÇAK!',104,Wh],
 [1.9,3.0,'GÖZLERİ',118,Wh,'NE DİYOR?',2.2,118,Y,10],
 [3.0,4.4,'BÖRTE DÖNDÜ!',112,Y],
 [4.4,5.5,'İLK PAZAR',118,Wh],
 [5.5,6.7,'DEVRİLDİ!',118,Wh],
 [6.7,7.7,'KAVGA ÇIKTI!',112,R],
 [7.7,8.9,'BIÇAKLI GENÇ',112,Wh],
 [8.9,10.5,"BEY'İN AMACI:",100,Wh,'ERZAK!',9.3,130,Y,10],
 [10.5,CARD,'BIÇAK ÇEKENE',104,Wh,'NE YAPALIM?',11.0,104,Y,20],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':CARD,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Obadan kovalım','Ama boyu düşman olur','Affedelim','Ama kimse pazara gelmez'],'tx':tx,'end':['ALTIN','NEREDEN?']}
open('b23.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum23/sfx23.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene22.html').read()
s=s.replace('src="b22.js"','src="b23.js"').replace('day:22','day:23')
i=s.index('const FNS={'); s=s[:i]+open('new23.js').read()+s[i:]
names='ask23,hook23,knife23,eyes23,grab23,market23,fall23,brawl23,youth23,gold23,kneel23,accept23,forgive23,empty23,'
s=s.replace('const FNS={','const FNS={'+names,1)
assert 't<9.95||t>11.45' in s
s=s.replace('t<9.95||t>11.45','t<10.88||t>12.4')
assert 'const sk=fn===hook22?' in s
s=s.replace('const sk=fn===hook22?','const sk=fn===hook23?9*(1-.6*seg(T,0,1)):fn===brawl23||fn===fall23?7:fn===hook22?',1)
open('scene23.html','w').write(s)
