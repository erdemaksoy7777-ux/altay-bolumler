"""scene17.html + b17.js uretir (kaynak klasorunde). python3 gen17.py"""
import json
m=json.load(open('../bolum17/parca_zaman.json'))
w=[("Salgın!",.1,.55),("İlk",1.0,1.2),("düşen",1.2,1.5),("çocuk",1.5,2.1),("benim",2.2,2.4),("çadırımda!",2.4,3.0),
 ("Kervanı",3.5,3.9),("kovduk,",3.9,4.6),("ama",4.7,4.8),("hastalığı",4.8,5.2),("bize",5.2,5.4),("bıraktı.",5.4,5.9),
 ("Otacı",6.2,6.5),("fısıldadı:",6.5,7.2),("ilaç",7.5,8.0),("yalnız",8.1,8.5),("yarımıza",8.5,8.9),("yeter.",8.9,9.3),
 ("Ve",9.7,9.8),("ufukta",9.8,10.2),("beyin",10.7,10.9),("atlıları",10.9,11.3),("göründü!",11.3,11.7),
 ("Peki",12.2,12.5),("ilacı",12.6,12.9),("kime",12.9,13.1),("verelim?",13.1,13.5),
 ("A:",14.0,14.3),("Çocukları",14.5,15.0),("kurtaralım,",15.0,15.5),("ama",15.7,15.9),("savaşçılar",15.9,16.4),("yatar.",16.4,16.8),
 ("B:",17.3,17.7),("Savaşçıları",17.9,18.4),("kurtaralım,",18.4,18.9),("ama",19.4,19.6),("anneler",19.6,19.8),("affetmez.",19.8,20.4),
 ("Cevabını",20.9,21.3),("yorumlara",21.3,21.8),("yaz.",21.8,22.1)]
W=[list(x) for x in w]
A,B,CALL=13.95,17.25,20.86
END=22.3; DUR=24.4
cut=[0,1.0,2.15,3.45,4.6,5.45,6.15,7.3,8.3,9.65,10.75,12.1,13.0,13.9,15.6,17.25,19.0,CALL,END]
fn=['hook17','eyes17','tent17','leave17','sick17','look17','healer17','bottle17','half17','ridge17','bey12','pick17','healer17','kids17','warr17','mother17','split17','pick17','end9']
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,3.45,'SALGIN!',200,R,'İLK HASTA ÇOCUK',1.0,100,Wh,30],
 [3.45,6.15,'KERVAN GİTTİ',110,Wh,'HASTALIK KALDI',4.7,115,R],
 [6.15,9.65,'İLAÇ',140,Wh,'YARIMIZA YETER',7.45,110,Y],
 [9.65,12.1,'UFUKTA',120,Wh,'BEYİN ATLILARI!',10.3,105,R],
 [12.1,CALL,'İLAÇ',130,Wh,'KİME?',12.9,140,Y,25],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':13.9,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Çocukları kurtaralım','Ama savaşçılar yatar','Savaşçıları kurtaralım','Ama anneler affetmez'],'tx':tx,'end':['BEY NE','İSTİYOR?']}
open('b17.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum17/sfx17.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene16.html').read()
s=s.replace('src="b16.js"','src="b17.js"').replace('day:16','day:17')
new=open('new17.js').read()
i=s.index('const FNS={'); s=s[:i]+new+s[i:]
s=s.replace('const FNS={','const FNS={hook17,eyes17,tent17,leave17,sick17,look17,healer17,bottle17,half17,ridge17,pick17,kids17,warr17,mother17,split17,')
s=s.replace('strip(T);chip16(T);','strip(T);chip17(T);')
s=s.replace('t<12.55||t>14.1','t<12.1||t>13.85')
s=s.replace('const sk=fn===hook16?','const sk=fn===hook17?11*(1-.6*seg(T,0,1)):fn===hook16?')
s=s.replace('A mı, B mi? Yorumlara yaz\',0,0','Cevabını yorumlara yaz\',0,0')
open('scene17.html','w').write(s)
