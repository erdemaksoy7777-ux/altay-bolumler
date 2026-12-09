"""b13.js uretir (kaynak klasorunde). python3 gen13.py"""
import json
w=[("Savaş",.1,.4),("sözü",.4,.6),("verdik,",.6,1.0),("ama",1.4,1.6),("kılıç",1.6,1.9),("yapacak",1.9,2.2),("demircimiz",2.2,2.7),("yok!",2.7,3.0),
 ("A:",3.2,3.6),("Altınla",3.7,4.2),("tutalım,",4.2,4.6),("hızlı",5.0,5.3),("olur",5.3,5.6),("ama",5.7,5.9),("kasa",5.9,6.2),("boşalır.",6.2,6.7),
 ("B:",7.1,7.6),("Demirciyi",7.8,8.3),("ikna",8.3,8.6),("edelim,",8.6,9.0),("ucuza",9.4,9.7),("gelir",9.7,10.1),("ama",10.1,10.3),("geç",10.3,10.5),("kalırız.",10.5,11.0),
 ("A",11.4,11.5),("mı,",11.5,11.7),("B",11.9,12.1),("mi?",12.1,12.3),("Yorumlara",12.8,13.3),("yaz,",13.3,13.6),("takip",13.7,14.1),("et.",14.1,14.3),
 ("Kervanla",14.6,15.0),("bir",15.0,15.2),("demirci",15.2,15.7),("geldi,",15.7,16.1),("kılıçları",16.8,17.3),("kor",17.3,17.5),("gibi",17.5,17.7),("parlıyordu.",17.7,18.4),
 ("Bu",19.0,19.2),("adam",19.2,19.4),("bize",19.4,19.6),("ordu",19.6,19.9),("kurduracaktı!",19.9,20.7),
 ("Komşu",21.0,21.4),("beyin",21.4,21.6),("mührünü",21.6,21.9),("gösterdim,",21.9,22.6),("ama",23.1,23.3),("demircinin",23.3,23.9),("yüzü",23.9,24.1),("bembeyaz",24.1,24.6),("oldu.",24.6,24.9),
 ("Demirci",25.6,25.9),("bir",25.9,26.1),("sır",26.1,26.3),("saklıyordu!",26.3,26.9)]
W=[list(x) for x in w]
json.dump(W,open('../bolum13/b13_words.json','w'),ensure_ascii=False)
A,B,CALL=3.22,7.07,11.35
END=27.3; DUR=30.3
cut=[0,1.4,3.2,4.7,6.15,7.07,9.4,11.35,12.8,14.55,16.8,18.95,21.0,23.1,24.6,26.2,END]
fn=['hook13','war13','goldA13','pouch13','vault13','persuade13','late13','call9','split13','caravan13','forge13','army13','sealhand12','pale13','hide13','eyes13','end9']
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,3.15,'SÖZ VERDİK.',120,Wh,'KILIÇ YOK!',1.0,120,R,15],
 [CALL,14.4,'A MI, B Mİ?',120,Y,'YORUMLARA YAZ',CALL,92,Wh],
 [14.55,16.75,'KERVANLA',100,Wh,'DEMİRCİ GELDİ!',15.6,100,Y],
 [16.8,18.9,'KILIÇLAR',100,Wh,'KOR GİBİ PARLIYOR!',17.3,84,R],
 [18.95,20.95,'BU ADAM',110,Wh,'ORDU KURDURACAK!',19.5,92,Y],
 [21.0,23.05,'KURT BAŞLI MÜHÜR',84,Wh,"BEYİN'İN!",21.6,130,Y],
 [23.1,24.55,'DEMİRCİNİN YÜZÜ',92,Wh,'BEMBEYAZ!',23.9,130,R],
 [24.6,END,'DEMİRCİ',110,Wh,'SIR SAKLIYOR!',26.2,110,R]]
d={'dur':DUR,'words':W,'tim':{'card':3.2,'a':A,'b':B,'call':CALL,'sub':12.7,'lab':None},'cut':cut,'fn':fn,
 'opts':['Altınla tutalım','Hızlı olur · ama kasa boşalır','Demirciyi ikna edelim','Ucuza gelir · ama geç kalırız'],'tx':tx,'end':['DEMİRCİ','NE SAKLIYOR?']}
open('b13.js','w').write('window.B13='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum13/sfx13.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
