"""b14.js uretir (kaynak klasorunde). python3 gen14.py"""
import json
w=[("Demirci",.1,.4),("ikna",.4,.7),("oldu,",.7,1.0),("ama",1.2,1.4),("sürümüz",1.4,1.8),("çalındı!",1.8,2.3),
 ("A:",2.5,2.9),("Kovalayalım,",2.9,3.5),("pusu",3.6,3.8),("var.",3.8,4.1),
 ("B:",4.3,4.7),("Bekleyelim,",4.8,5.4),("sürü",5.6,5.9),("gider.",5.9,6.2),
 ("A",6.5,6.6),("mı,",6.6,6.9),("B",7.1,7.3),("mi?",7.3,7.5),("Yorumlara",8.1,8.5),("yaz,",8.5,8.9),("takip",9.1,9.5),("et.",9.5,9.7),
 ("Demirci",10.1,10.5),("sırrını",10.5,10.9),("açtı:",10.9,11.2),("kurt",11.2,11.5),("başlı",11.5,11.8),("mührü",11.8,12.1),("kendisi",12.1,12.5),("dökmüş.",12.5,13.0),
 ("Karda",13.5,13.8),("tanıdık",13.8,14.1),("bir",14.1,14.3),("çizme",14.3,14.6),("izi",14.6,14.8),("var.",14.8,15.1),
 ("Börte",15.6,15.9),("ize",15.9,16.1),("baktı",16.1,16.6),("ve",16.7,16.8),("sustu.",16.8,17.3),
 ("Hırsız",18.1,18.4),("bizden",18.4,18.7),("biri,",18.7,19.0),("cezasını",19.2,19.8),("ben",19.8,20.0),("vereceğim!",20.0,20.4),
 ("Peki",20.8,21.0),("bu",21.0,21.1),("çizme",21.1,21.4),("kimin?",21.4,21.7)]
W=[list(x) for x in w]
json.dump(W,open('../bolum14/b14_words.json','w'),ensure_ascii=False)
A,B,CALL=2.45,4.27,6.44
END=20.75; DUR=24.2
cut=[0,1.2,2.45,3.4,4.27,5.4,6.44,8.2,10.05,11.2,12.2,13.44,14.4,15.54,16.6,17.73,19.2,END]
fn=['hook14','theft14','chase14','ambush14','wait14','gone14','call9','split14','pale13','cast14','sealhand12','boot14','tracks9','borte9','borte9b','crowd9','face9','end9']
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,2.4,'SÜRÜMÜZ',150,Wh,'ÇALINDI!',0,160,R,20],
 [CALL,10.0,'A MI, B Mİ?',120,Y,'YORUMLARA YAZ',CALL,92,Wh],
 [10.05,11.2,'DEMİRCİNİN',104,Wh,'SIRRI:',10.5,120,Y],
 [11.2,13.4,'KURT MÜHRÜNÜ',92,Wh,'O DÖKMÜŞ!',12.1,120,Y],
 [13.44,15.5,'KARDA',110,Wh,'TANIDIK İZ!',13.9,120,R],
 [15.54,17.7,'BÖRTE',120,Wh,'SUSTU...',16.7,120,Y],
 [17.73,END,'HIRSIZ',130,Wh,'BİZDEN BİRİ!',18.4,110,R]]
d={'dur':DUR,'words':W,'tim':{'card':2.45,'a':A,'b':B,'call':CALL,'sub':8.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Gece kovalayalım','Ama pusu olabilir','Sabahı bekleyelim','Ama sürü gider'],'tx':tx,'end':['KİMİN','ÇİZMESİ?']}
open('b14.js','w').write('window.B14='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum14/sfx14.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
