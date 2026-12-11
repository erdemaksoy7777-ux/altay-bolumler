"""b15.js uretir (kaynak klasorunde). python3 gen15.py"""
import json
w=[("Pusuda",.1,.3),("tuttuğumuz",.3,.8),("hırsız,",.8,1.3),("avcımın",1.4,1.8),("kardeşi!",1.8,2.4),
 ("A:",2.5,2.8),("Ben",2.9,3.1),("yargılayayım,",3.1,3.6),("avcım",4.0,4.3),("küser.",4.3,4.7),
 ("B:",5.0,5.3),("Meclis",5.5,5.9),("yargılasın,",5.9,6.4),("sözüm",6.7,7.0),("düşer.",7.0,7.4),
 ("A",7.6,7.8),("mı,",7.8,8.0),("B",8.1,8.3),("mi?",8.3,8.6),("Yorumlara",8.8,9.2),("yaz,",9.2,9.6),("takip",9.7,10.1),("et.",10.1,10.4),
 ("Yaşlılar",10.6,11.1),("sordu:",11.1,11.4),("sürü",11.4,11.6),("kime",11.6,11.9),("gidiyordu?",11.9,12.4),
 ("Delikanlı",12.9,13.4),("titredi:",13.4,13.8),("komşu",13.8,14.1),("beye!",14.1,14.4),
 ("Demek",15.0,15.3),("o",15.3,15.4),("dostluk",15.4,15.8),("bir",15.8,15.9),("tuzakmış!",15.9,16.6),
 ("Cevabım",17.2,17.6),("beyliğin",17.6,18.1),("kaderini",18.1,18.5),("belirleyecek,",18.5,19.3),
 ("ama",19.8,20.0),("Börte",20.0,20.4),("yayını",20.4,20.7),("gerdi!",20.7,21.0)]
W=[list(x) for x in w]
A,B,CALL=2.47,4.96,7.58
END=21.7; DUR=24.3
cut=[0,1.3,2.47,3.85,4.96,6.4,7.58,9.0,10.5,11.45,12.85,13.82,14.95,16.1,17.15,18.45,19.75,20.55,END]
fn=['hook15','tremble15','judgeA15','leave15','elders15','weak15','call9','split15','ask15','herd15','tremble15','bey12','trap12','eyes12','face15','crowd9','draw15','bowclose15','end9']
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,2.45,'PUSUDAKİ HIRSIZ:',100,Wh,"BÖRTE'NİN KARDEŞİ!",0,96,R,10],
 [CALL,10.45,'A MI, B Mİ?',120,Y,'YORUMLARA YAZ',CALL,92,Wh],
 [10.5,12.8,'SÜRÜ KİME',120,Wh,'GİDİYORDU?',11.4,120,Y],
 [12.85,14.9,'DELİKANLI:',110,Wh,'"KOMŞU BEYE!"',13.8,110,R],
 [14.95,17.1,'O DOSTLUK',120,Wh,'TUZAKMIŞ!',15.9,130,R],
 [17.15,19.7,'CEVABIM',120,Wh,'KADERİ BELİRLEYECEK',18.1,84,Y],
 [19.75,END,'BÖRTE',130,Wh,'YAYINI GERDİ!',20.4,110,R]]
d={'dur':DUR,'words':W,'tim':{'card':2.47,'a':A,'b':B,'call':CALL,'sub':8.8,'lab':None},'cut':cut,'fn':fn,
 'opts':['Ben yargılayayım','Ama avcım küser','Meclis yargılasın','Ama sözüm düşer'],'tx':tx,'end':['BÖRTE','VURACAK MI?']}
open('b15.js','w').write('window.B15='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum15/sfx15.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
