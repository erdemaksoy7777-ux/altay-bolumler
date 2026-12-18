"""scene22.html + b22.js uretir. python3 gen22.py (kaynak/ icinde)"""
import json
W=[["Börte,",.1,.7],["kapıya",.8,1.1],["yüzlerce",1.1,1.6],["atlı",1.6,1.8],["dayandı!",1.8,2.4],
["Konuk",2.7,3.0],["ettiğimiz",3.0,3.4],["yabancı,",3.4,4.0],["bir",4.1,4.2],["boy",4.2,4.5],["beyiymiş.",4.5,5.1],
["Tuğrul'u",5.5,5.8],["yaralı",5.8,6.1],["getirmiş!",6.1,6.7],
["Peşindeki",7.2,7.7],["yüz",7.7,7.9],["çadır,",7.9,8.4],["yurt",8.7,9.0],["istiyor.",9.0,9.5],
["Peki",10.0,10.4],["göçebe",10.5,10.8],["boyu",10.8,11.1],["yurda",11.1,11.4],["alalım",11.4,11.7],["mı?",11.7,11.95],
["A",12.4,12.6],["şıkkı.",12.6,13.0],["Yurda",13.4,13.7],["alalım,",13.7,14.0],["ama",14.3,14.5],["erzak",14.5,14.8],["azalır.",14.8,15.3],
["B",15.8,15.9],["şıkkı.",15.9,16.4],["Kapıda",16.6,16.9],["tutalım,",16.9,17.3],["ama",17.7,17.9],["düşman",17.9,18.2],["olurlar.",18.2,18.7],
["Cevabını",19.2,19.7],["yorumlara",19.7,20.1],["yaz.",20.1,20.4]]
A,B,CALL=12.4,15.8,19.2
END=20.6; DUR=22.8
cut=[0,1.2,2.4,3.9,5.3,6.9,8.5,9.95,11.45,12.2,14.0,15.7,17.5,CALL,END]
fn=['hook22','horde22','guest21','bey22','tug22','tents22','camp22','ask22','ask22','accept22','short22','gate22','foe22','split22','end9']
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,2.4,'YÜZLERCE ATLI',118,Wh,'KAPIMIZDA!',.9,130,R,10],
 [2.4,5.3,'YABANCI BİR BEY!',112,Y],
 [5.3,6.9,'TUĞRUL YAŞIYOR!',118,Y,'YARALI AMA SAĞ',5.9,84,Wh,10],
 [6.9,8.5,'100 ÇADIR GELDİ',112,Wh],
 [8.5,9.95,'YURT İSTİYORLAR',112,Y],
 [9.95,12.2,'GÖÇEBE BOYU',120,Wh,'YURDA ALALIM MI?',10.5,100,Y,20],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':12.2,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Yurda alalım','Ama erzak azalır','Kapıda tutalım','Ama düşman olurlar'],'tx':tx,'end':['BEYİN','AMACI NE?']}
open('b22.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum22/sfx22.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene21.html').read()
s=s.replace('src="b21.js"','src="b22.js"').replace('day:21','day:22')
i=s.index('const FNS={'); s=s[:i]+open('new22.js').read()+s[i:]
names='hook22,horde22,bey22,tug22,tents22,camp22,ask22,accept22,short22,gate22,foe22,split22,'
s=s.replace('const FNS={','const FNS={'+names,1)
assert 't<9.65||t>11.15' in s
s=s.replace('t<9.65||t>11.15','t<9.95||t>11.45')
assert 'const sk=fn===ash21?' in s
s=s.replace('const sk=fn===ash21?','const sk=fn===hook22?9*(1-.6*seg(T,0,1)):fn===foe22?6:fn===ash21?',1)
open('scene22.html','w').write(s)
