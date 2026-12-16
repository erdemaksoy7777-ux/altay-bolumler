"""scene20.html + b20.js uretir. python3 gen20.py"""
import json
W=[["Baskın!",.1,.68],["Avcılar",1.0,1.3],["dağda,",1.3,1.7],["oba",2.0,2.2],["savunmasız!",2.2,2.9],
["Meğer",3.4,3.6],["casus",3.6,4.0],["demirciymiş,",4.0,4.6],["kapıyı",4.8,5.1],["o",5.1,5.2],["açtı!",5.2,5.6],
["Börte",5.9,6.4],["avdan",6.6,6.9],["döndü,",6.9,7.2],["okları",7.7,7.95],["gökten",7.95,8.35],["yağdı!",8.35,8.75],
["Ama",9.1,9.3],["komşu",9.3,9.6],["beyin",9.6,9.9],["ordusu,",9.9,10.4],["hâlâ",10.5,10.9],["geliyor!",10.9,11.45],
["Bu",11.9,12.0],["geceyi",12.0,12.25],["atlatırsak,",12.25,13.0],["beylik",13.2,13.5],["doğacak.",13.5,14.05],
["Peki",14.5,14.7],["neyi",14.7,14.9],["koruyalım?",14.9,15.35],["A",15.72,15.85],["şıkkı.",15.85,16.3],
["Ambarı",16.55,16.9],["tutalım,",16.9,17.35],["ama",17.65,17.85],["çadırlar",17.85,18.25],["yanar.",18.25,18.7],
["B",19.1,19.3],["şıkkı.",19.3,19.7],["Aileleri",19.95,20.35],["kaçıralım,",20.35,20.95],["ama",21.15,21.35],["erzak",21.35,21.65],["gider.",21.65,22.05],
["Cevabını",22.55,22.95],["yorumlara",22.95,23.35],["yaz.",23.35,23.75]]
A,B,CALL=15.72,19.06,22.47
END=23.9; DUR=25.6
cut=[0,.8,1.75,3.2,4.7,5.85,7.0,7.75,9.05,10.3,11.8,13.2,14.45,15.65,17.45,19.05,20.9,CALL,END]
fn=['raid20','charge20','alone20','smith20','open20','ride20','bow20','rain20','army20','bey12','dawn20','vow20','ask20','keep20','tents20','flee20','left20','split20','end9']
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,3.2,'BASKIN!',175,R,'OBA SAVUNMASIZ!',1.0,100,Wh,20],
 [3.2,5.85,'CASUS:',120,Wh,'DEMİRCİ!',3.9,150,Y,20],
 [5.85,9.05,'BÖRTE DÖNDÜ',115,Wh,'OK YAĞMURU!',7.75,110,Y,10],
 [9.05,11.8,'BEYİN ORDUSU',108,Wh,'HÂLÂ GELİYOR',10.4,100,R,10],
 [11.8,14.45,'BU GECE',125,Wh,'YA BEYLİK YA SON',12.9,90,Y,10],
 [14.45,15.65,'NEYİ',130,Wh,'KORUYALIM?',14.9,120,Y,20],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':15.62,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Ambarı tutalım','Ama çadırlar yanar','Aileleri kaçıralım','Ama erzak gider'],'tx':tx,'end':['BEYLİK','DOĞACAK MI?']}
open('b20.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum20/sfx20.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene19.html').read()
s=s.replace('src="b19.js"','src="b20.js"').replace('day:19','day:20')
new=open('new20.js').read()
i=s.index('const FNS={'); s=s[:i]+new+s[i:]
names='raid20,charge20,alone20,smith20,open20,ride20,bow20,rain20,army20,dawn20,vow20,ask20,keep20,tents20,flee20,left20,split20,'
s=s.replace('const FNS={','const FNS={'+names,1)
s=s.replace('t<11.2||t>12.6','t<14.45||t>15.6')
s=s.replace('const sk=fn===face19?','const sk=fn===raid20?14*(1-.5*seg(T,0,1)):fn===charge20?11:fn===rain20?7:fn===face19?',1)
open('scene20.html','w').write(s)
