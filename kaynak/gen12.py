"""b12.js uretir (kaynak klasorunde). python3 gen12.py"""
import json
w=[("Komşunun",.1,.5),("kapısını",.5,.9),("çaldık:",.9,1.2),("ekmek",1.2,1.6),("var,",1.6,2.0),("ama",2.0,2.2),("bedeli",2.2,2.5),("savaş!",2.5,3.1),
 ("A:",3.4,3.8),("Söz",4.1,4.3),("verelim,",4.3,4.8),("karnımız",5.1,5.5),("doyar",5.5,6.0),("ama",6.0,6.2),("kan",6.2,6.5),("dökülür.",6.5,7.0),
 ("B:",7.4,7.7),("Reddedelim,",8.0,8.5),("savaş",8.6,9.0),("olmaz",9.0,9.4),("ama",9.4,9.6),("halk",9.6,9.8),("aç",9.8,10.0),("yatar.",10.0,10.5),
 ("A",10.8,11.0),("mı,",11.0,11.2),("B",11.4,11.7),("mi?",11.7,11.8),("Yorumlara",12.4,12.8),("yaz,",12.8,13.2),("takip",13.3,13.7),("et.",13.7,14.0),
 ("Ve",14.2,14.3),("ateşin",14.3,14.6),("başında",14.6,15.2),("bizim",15.5,15.8),("kayıp",15.8,16.1),("yiğit",16.1,16.3),("oturuyordu:",16.3,16.8),("Tuğrul!",16.8,17.2),
 ("Bizden",17.9,18.2),("gizli",18.2,18.5),("buraya",18.5,18.7),("gelmişti.",18.7,19.3),
 ("Komşunun",20.0,20.3),("beyi",20.3,20.5),("gülümsedi",20.5,21.1),("ve",21.5,21.6),("önüme",21.6,21.9),("bir",21.9,22.1),("mühür",22.1,22.3),("koydu.",22.3,22.7),
 ("Mührün",23.3,23.6),("üstünde",23.6,24.0),("kurt",24.0,24.3),("başı",24.3,24.5),("vardı.",24.5,24.9),
 ("Bu",25.7,25.9),("uzanan",25.9,26.3),("el,",26.3,26.5),("dost",26.8,27.1),("eli",27.1,27.3),("mi,",27.3,27.5),("yoksa",27.8,28.1),("tuzak",28.1,28.4),("mı?",28.4,28.6)]
W=[list(x) for x in w]
json.dump(W,open('../bolum12/b12_words.json','w'),ensure_ascii=False)
A,B,CALL,TAKIP=3.3,7.32,10.75,13.3
END=28.75; DUR=31.45
cut=[0,1.15,2.15,3.28,4.7,6.15,7.32,9.35,10.75,12.35,14.1,15.75,17.82,19.9,21.5,23.28,25.65,27.2,END]
fn=['hook12','bread12','war12','pledge12','feast12','blood12','refuse12','starve12','call9','split12','fire12','tugrul12','secret12','bey12','sealhand12','seal8','trap12','eyes12','end9']
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,3.25,'EKMEK VAR.',120,Wh,'BEDELİ SAVAŞ!',1.0,112,R,15],
 [CALL,14.05,'A MI, B Mİ?',120,Y,'YORUMLARA YAZ',CALL,92,Wh],
 [14.1,17.75,'KAYIP YİĞİT:',100,Wh,'TUĞRUL!',16.7,140,Y],
 [17.82,19.85,'BİZDEN GİZLİ',100,Wh,'GELMİŞ!',18.6,120,R],
 [19.9,23.2,'BEY GÜLÜMSEDİ',92,Wh,'BİR MÜHÜR KOYDU',21.6,80,Y],
 [23.28,25.6,'KURT BAŞLI',110,Wh,'MÜHÜR!',23.9,130,R],
 [25.65,END,'DOST ELİ Mİ?',108,Wh,'TUZAK MI?',27.7,128,R]]
d={'dur':DUR,'words':W,'tim':{'card':3.28,'a':A,'b':B,'call':CALL,'sub':13.2,'lab':None},'cut':cut,'fn':fn,
 'opts':['Söz verelim','Karnımız doyar · ama kan dökülür','Reddedelim','Savaş olmaz · ama halk aç yatar'],'tx':tx,'end':['DOST MU,','TUZAK?']}
open('b12.js','w').write('window.B12='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum12/sfx12.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
