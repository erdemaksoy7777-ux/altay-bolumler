"""b15.js uretir (kaynak klasorunde). python3 gen15.py"""
import json
w=[("Börte",.1,.6),("okunu",.7,1.0),("kardeşine",1.0,1.4),("çevirdi!",1.4,1.9),
 ("Sürümüzü",2.4,2.9),("çalan",2.9,3.2),("oymuş!",3.2,3.7),
 ("Yaşlılar",4.2,4.7),("sordu:",4.7,5.3),("sürü",5.5,5.9),("kime",5.9,6.1),("gidiyordu?",6.1,6.6),
 ("Delikanlı",7.2,7.7),("titredi:",7.7,8.2),("komşu",8.6,8.9),("beye!",8.9,9.3),
 ("Demek",9.8,10.0),("o",10.0,10.1),("dostluk",10.1,10.5),("bir",10.5,10.6),("tuzakmış!",10.6,11.3),
 ("Peki",11.9,12.1),("onu",12.1,12.2),("kim",12.2,12.4),("yargılasın?",12.4,13.0),
 ("A:",13.6,13.9),("Ben",14.1,14.3),("yargılayayım,",14.3,14.9),("avcım",15.3,15.6),("küser.",15.6,16.1),
 ("B:",16.6,17.0),("Meclis",17.3,17.6),("yargılasın,",17.6,18.2),("sözüm",18.7,19.0),("düşer.",19.0,19.4),
 ("Cevabını",19.9,20.4),("yorumlara",20.4,20.8),("yaz.",20.8,21.2)]
W=[list(x) for x in w]
A,B,CALL=13.55,16.57,19.82
END=21.4; DUR=23.7
cut=[0,1.15,2.3,3.2,4.1,5.45,7.12,8.55,9.72,10.7,11.78,13.5,15.2,16.55,18.0,19.82,END]
fn=['aim15','aimclose15','theft14','tremble15','ask15','herd15','tremble15','bey12','trap12','eyes12','face15','judgeA15','leave15','elders15','weak15','split15','end9']
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,2.3,'BÖRTE OKUNU',116,Wh,'KARDEŞİNE ÇEVİRDİ!',0,94,R,10],
 [2.35,4.05,'SÜRÜYÜ',130,Wh,'O ÇALMIŞ!',3.2,130,R],
 [4.1,7.08,'SÜRÜ KİME',120,Wh,'GİDİYORDU?',6.1,120,Y],
 [7.12,9.68,'DELİKANLI:',110,Wh,'"KOMŞU BEYE!"',8.6,110,R],
 [9.72,11.74,'O DOSTLUK',120,Wh,'TUZAKMIŞ!',10.6,130,R],
 [11.78,CALL,'ONU KİM',120,Wh,'YARGILASIN?',12.2,120,Y],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':13.5,'a':A,'b':B,'call':CALL,'sub':21.45,'lab':None},'cut':cut,'fn':fn,
 'opts':['Ben yargılayayım','Ama avcım küser','Meclis yargılasın','Ama sözüm düşer'],'tx':tx,'end':['ONU KİM','YARGILASIN?']}
open('b15.js','w').write('window.B15='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum15/sfx15.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
