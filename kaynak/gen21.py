"""scene21.html + b21.js uretir. python3 gen21.py"""
import json
W=[["Börte,",.1,.7],["küllerde",.8,1.2],["Tuğrul'u",1.2,1.6],["arıyor!",1.6,2.1],
["Ambar",2.34,2.6],["kurtuldu,",2.6,3.4],["ama",3.6,3.8],["çadırlar",3.8,4.2],["kül",4.2,4.4],["oldu.",4.4,4.8],
["Baharla",5.3,5.8],["birlikte",5.8,6.2],["bir",6.2,6.4],["yabancı",6.4,6.8],["geldi.",6.8,7.35],
["Atında",7.8,8.1],["Tuğrul'un",8.1,8.6],["yayı",8.6,8.7],["asılı!",8.7,9.25],
["Peki",9.7,10.0],["yabancıya",10.0,10.4],["ne",10.4,10.5],["yapalım?",10.5,10.95],
["A",11.4,11.5],["şıkkı.",11.5,12.0],["Konuk",12.2,12.5],["edelim,",12.5,12.9],["ama",13.4,13.6],["casus",13.6,14.0],["olabilir.",14.0,14.55],
["B",15.0,15.2],["şıkkı.",15.2,15.65],["Zincire",15.9,16.4],["vuralım,",16.4,16.8],["ama",17.2,17.4],["susabilir.",17.4,18.05],
["Cevabını",18.6,19.0],["yorumlara",19.0,19.5],["yaz.",19.5,19.95]]
A,B,CALL=11.31,14.95,18.5
END=20.2; DUR=22.2
cut=[0,1.1,2.3,3.55,5.15,6.4,7.7,8.7,9.65,11.2,13.35,14.9,16.85,CALL,END]
fn=['ash21','dig21','barn21','ashes21','spring21','rider21','bow21','shock21','ask20','guest21','spy21','chain21','mute21','split21','end9']
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,2.3,'TUĞRUL YOK!',150,Y],
 [2.3,5.15,'AMBAR KURTULDU',100,Wh,'ÇADIRLAR KÜL!',3.6,120,R,10],
 [5.15,7.7,'BAHAR GELDİ',118,Wh,'BEYLİK AYAKTA!',5.8,100,Y,10],
 [7.7,9.65,"TUĞRUL'UN YAYI!",108,Y],
 [9.65,11.2,'YABANCIYA',120,Wh,'NE YAPALIM?',10.1,120,Y,20],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':11.2,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Konuk edelim','Ama casus olabilir','Zincire vuralım','Ama susabilir'],'tx':tx,'end':['TUĞRUL','YAŞIYOR MU?']}
open('b21.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum21/sfx21.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene20.html').read()
s=s.replace('src="b20.js"','src="b21.js"').replace('day:20','day:21')
i=s.index('const FNS={'); s=s[:i]+open('new21.js').read()+s[i:]
names='ash21,dig21,barn21,ashes21,spring21,rider21,bow21,shock21,guest21,spy21,chain21,mute21,split21,'
s=s.replace('const FNS={','const FNS={'+names,1)
assert 't<14.45||t>15.6' in s
s=s.replace('t<14.45||t>15.6','t<9.65||t>11.15')
assert 'const sk=fn===raid20?' in s
s=s.replace('const sk=fn===raid20?','const sk=fn===ash21?9*(1-.6*seg(T,0,1)):fn===rider21?5:fn===raid20?',1)
open('scene21.html','w').write(s)
