"""scene18.html + b18.js uretir (kaynak klasorunde). python3 gen18.py"""
import json
w=[("Gizli",.1,.4),("mektup!",.4,.9),("Yarın",1.3,1.6),("gece",1.6,1.8),("beni",1.8,2.0),("öldürecekler!",2.0,2.6),
 ("Savaşçılar",3.2,3.7),("ayağa",3.7,3.9),("kalktı,",3.9,4.4),("ama",4.9,5.1),("anneler",5.1,5.4),("bize",5.4,5.6),("küstü.",5.6,6.0),
 ("Börte",6.5,6.8),("bu",6.8,6.85),("mektubu,",6.85,7.3),("küskün",7.7,8.1),("bir",8.1,8.2),("annenin",8.2,8.5),("eşiğinde",8.5,8.9),("buldu.",8.9,9.3),
 ("Bey",9.7,9.9),("benim",9.9,10.1),("mavi",10.1,10.4),("bayrağımı",10.4,10.8),("istiyor,",10.8,11.3),("ve",11.7,11.8),("içeriden",11.8,12.2),("biri",12.2,12.4),("kapıyı",12.4,12.7),("açacak!",12.7,13.1),
 ("Peki",13.7,13.9),("bu",13.9,14.0),("gece",14.0,14.2),("ne",14.2,14.4),("yapalım?",14.4,14.7),
 ("A:",15.2,15.5),("Pusu",15.8,16.0),("kuralım,",16.0,16.4),("ama",16.8,17.0),("obada",17.0,17.2),("kan",17.2,17.5),("dökülür.",17.5,17.9),
 ("B:",18.4,18.8),("Obayı",19.0,19.3),("kaçıralım,",19.3,19.8),("ama",20.4,20.5),("mavi",20.5,20.8),("tuğ",20.8,21.0),("kalır.",21.0,21.4),
 ("Cevabını",21.9,22.3),("yorumlara",22.3,22.7),("yaz.",22.7,23.1)]
W=[list(x) for x in w]
A,B,CALL=15.15,18.35,21.84
END=23.3; DUR=24.8
cut=[0,1.25,2.15,3.1,4.8,6.35,7.6,9.55,10.45,11.6,12.65,13.55,15.1,16.7,18.3,20.35,CALL,END]
fn=['hook18','eyes18','stab18','rise18','sulk18','thresh18','nosign18','bey18','tug18','gate18','who18','ask18','trap18','blood18','flee18','left18','split18','end9']
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,3.1,'GİZLİ MEKTUP',125,R,'YARIN GECE ÖLÜM!',1.3,105,Wh,20],
 [3.1,6.35,'SAVAŞÇILAR KALKTI',90,Wh,'ANNELER KÜSTÜ',4.9,105,R],
 [6.35,9.55,'BÖRTE BULDU',110,Wh,'İMZA YOK',7.6,130,Y,10],
 [9.55,11.6,'BEY İSTİYOR:',105,Wh,'MAVİ TUĞ',10.1,135,Y,10],
 [11.6,13.55,'İÇERİDEN BİRİ',105,Wh,'KAPIYI AÇACAK!',12.2,110,R],
 [13.55,CALL,'BU GECE',130,Wh,'NE YAPALIM?',14.1,115,Y,20],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':15.05,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Pusu kuralım','Ama obada kan dökülür','Obayı kaçıralım','Ama mavi tuğ kalır'],'tx':tx,'end':['MEKTUBU','KİM YAZDI?']}
open('b18.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum18/sfx18.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene17.html').read()
s=s.replace('src="b17.js"','src="b18.js"').replace('day:17','day:18')
new=open('new18.js').read()
i=s.index('const FNS={'); s=s[:i]+new+s[i:]
names='hook18,eyes18,stab18,rise18,sulk18,thresh18,nosign18,bey18,tug18,gate18,who18,ask18,trap18,blood18,flee18,left18,split18,'
s=s.replace('const FNS={','const FNS={'+names)
s=s.replace('strip(T);chip17(T);','strip(T);')
s=s.replace('t<12.1||t>13.85','t<13.55||t>15.0')
s=s.replace('const sk=fn===hook17?','const sk=fn===hook18?12*(1-.6*seg(T,0,1)):fn===hook17?')
open('scene18.html','w').write(s)
