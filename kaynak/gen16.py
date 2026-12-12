"""b16.js uretir (kaynak klasorunde). python3 gen16.py"""
import json
w=[("Kervan",.1,.4),("geldi!",.4,.8),
 ("Bir",1.1,1.2),("çuval",1.2,1.55),("tahıla",1.6,1.95),("tam",2.3,2.5),("on",2.55,2.75),("at",2.75,2.95),("istiyor!",2.95,3.25),
 ("Meclis",3.75,4.15),("hırsızı",4.35,4.65),("sürdü,",4.65,5.15),
 ("ama",5.4,5.6),("ambarımız",5.6,6.2),("hâlâ",6.2,6.4),("boş.",6.4,6.8),
 ("Kervanbaşı",7.27,7.67),("yüzüme",7.67,7.97),("baktı.",7.97,8.37),
 ("Seni",8.87,9.07),("tanıyorum,",9.07,9.57),("dedi.",9.77,9.97),
 ("Heybesinde",10.47,10.87),("komşu",10.87,11.27),("beyin",11.27,11.57),("mührü",11.57,11.77),("vardı!",11.77,12.17),
 ("Peki",12.67,12.87),("onunla",12.87,13.07),("takas",13.07,13.37),("yapalım",13.37,13.67),("mı?",13.67,13.85),
 ("A:",14.27,14.6),("Atları",14.77,15.07),("verelim,",15.07,15.57),("doyarız",15.57,16.17),("ama",16.27,16.47),("yaya",16.47,16.57),("kalırız.",16.57,17.07),
 ("B:",17.47,17.95),("Kervanı",18.17,18.57),("kovalım",18.57,18.97),("ama",19.17,19.27),("kış",19.27,19.47),("aç",19.47,19.67),("geçer.",19.67,20.07),
 ("Cevabını",20.55,20.9),("yorumlara",20.9,21.3),("yaz.",21.3,21.75)]
W=[list(x) for x in w]
A,B,CALL=14.2,17.42,20.45
END=22.0; DUR=24.3
cut=[0,1.04,2.2,3.65,4.5,5.38,6.25,7.19,8.0,8.79,9.6,10.44,11.3,12.55,13.35,14.15,15.75,17.4,18.9,CALL,END]
fn=['hook16','caravan16','horses16','exile16','borte16','ambar16','hungry11','face16','meet16','eyes16','face16','bag16','sealhand12','meet16','bag16','give16','walkA16','chase16','starve12','split16','end9']
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,3.6,'BİR ÇUVAL =',130,Wh,'ON AT!',0,190,R,30],
 [3.65,7.12,'HIRSIZ GİTTİ',110,Wh,'AMBAR BOŞ!',5.4,130,R],
 [7.19,10.38,'KERVANBAŞI:',110,Wh,'"SENİ TANIYORUM"',8.79,92,Y],
 [10.44,12.5,'HEYBESİNDE',110,Wh,'BEYİN MÜHRÜ!',11.3,120,R],
 [12.55,CALL,'ONUNLA',120,Wh,'TAKAS MI?',13.05,140,Y],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':14.15,'a':A,'b':B,'call':CALL,'sub':22.05,'lab':None},'cut':cut,'fn':fn,
 'opts':['Atları verelim','Doyarız ama yaya','Kervanı kovalım','Ama kış aç geçer'],'tx':tx,'end':['KİM BU','ADAM?']}
open('b16.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum16/sfx16.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
