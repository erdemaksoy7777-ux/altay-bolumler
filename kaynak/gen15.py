"""b15.js uretir (kaynak klasorunde). python3 gen15.py"""
import json
w=[("Börte",.1,.8),("okunu",.9,1.2),("kardeşine",1.2,1.6),("çevirdi!",1.6,2.2),
 ("Sürümüzü",2.4,2.8),("çalan",2.8,3.1),("oymuş!",3.1,3.7),
 ("Yaşlılar",3.9,4.4),("sordu:",4.4,4.8),("sürü",4.8,5.0),("kime",5.0,5.3),("gidiyordu?",5.3,5.8),
 ("Delikanlı",6.1,6.6),("titredi:",6.6,7.0),("komşu",7.0,7.4),("beye!",7.4,7.7),
 ("Demek",8.1,8.4),("o",8.4,8.45),("dostluk",8.45,8.8),("bir",8.8,8.9),("tuzakmış!",8.9,9.6),
 ("Peki",10.1,10.3),("onu",10.3,10.5),("kim",10.5,10.7),("yargılasın?",10.7,11.3),
 ("A:",11.55,11.85),("Ben",11.9,12.1),("yargılayayım,",12.1,12.7),("avcım",13.1,13.4),("küser.",13.4,13.9),
 ("B:",14.15,14.6),("Meclis",14.7,15.1),("yargılasın,",15.1,15.7),("sözüm",15.9,16.3),("düşer.",16.3,16.7),
 ("Cevabını",17.1,17.5),("yorumlara",17.5,18.0),("yaz.",18.0,18.4)]
W=[list(x) for x in w]
A,B,CALL=11.53,14.14,16.95
END=18.55; DUR=20.9
cut=[0,1.15,2.3,3.05,3.88,4.9,6.05,7.0,8.0,9.0,10.0,11.5,12.9,14.14,15.5,17.0,END]
fn=['aim15','aimclose15','theft14','tremble15','ask15','herd15','tremble15','bey12','trap12','eyes12','face15','judgeA15','leave15','elders15','weak15','split15','end9']
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,2.3,'BÖRTE OKUNU',116,Wh,'KARDEŞİNE ÇEVİRDİ!',0,94,R,10],
 [2.35,3.85,'SÜRÜYÜ',130,Wh,'O ÇALMIŞ!',3.05,130,R],
 [3.88,6.0,'SÜRÜ KİME',120,Wh,'GİDİYORDU?',4.8,120,Y],
 [6.05,7.98,'DELİKANLI:',110,Wh,'"KOMŞU BEYE!"',7.0,110,R],
 [8.0,9.98,'O DOSTLUK',120,Wh,'TUZAKMIŞ!',8.9,130,R],
 [10.05,CALL,'ONU KİM',120,Wh,'YARGILASIN?',10.5,120,Y],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':11.5,'a':A,'b':B,'call':CALL,'sub':18.6,'lab':None},'cut':cut,'fn':fn,
 'opts':['Ben yargılayayım','Ama avcım küser','Meclis yargılasın','Ama sözüm düşer'],'tx':tx,'end':['ONU KİM','YARGILASIN?']}
open('b15.js','w').write('window.B15='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum15/sfx15.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
