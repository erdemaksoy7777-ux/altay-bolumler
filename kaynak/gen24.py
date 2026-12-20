"""scene24.html + b24.js uretir. python3 gen24.py (kaynak/ icinde)"""
import json
W=[["Börte,",.1,.6],["madeni",.8,1.3],["sardılar!",1.3,1.8],
["Kovduğumuz",2.4,2.9],["gencin",2.9,3.3],["boyu,",3.3,3.6],["altını",3.9,4.3],["istiyor!",4.3,4.8],
["Beyleri",5.3,5.7],["bağırdı:",5.7,6.0],["bu",6.0,6.1],["dağ",6.1,6.3],["bizim!",6.3,6.7],
["Madenciler",7.1,7.7],["kazmayı",7.7,8.1],["bıraktı!",8.1,8.6],
["Peki",9.1,9.3],["madeni",9.3,9.7],["kim",9.7,9.9],["işletsin?",9.9,10.5],
["A",10.9,11.0],["şıkkı.",11.0,11.5],["Biz",11.8,12.0],["işletelim,",12.0,12.6],["ama",13.2,13.3],["o",13.3,13.4],["boy",13.4,13.6],["saldırır.",13.6,14.2],
["B",14.7,14.9],["şıkkı.",14.9,15.3],["Ortak",15.6,16.0],["olalım,",16.0,16.4],["ama",16.9,17.1],["altın",17.1,17.4],["yarıya",17.4,17.7],["iner.",17.7,18.1],
["Cevabını",18.6,19.1],["yorumlara",19.1,19.6],["yaz.",19.6,19.9]]
A,B,CALL=10.92,14.65,18.54
END=20.2; DUR=22.2; CARD=10.6
cut=[0,.8,1.9,3.1,4.7,5.8,7.1,8.2,9.1,9.9,CARD,12.6,B,16.8,CALL-.05,END]
fn=['hook24','mine24','ring24','genc24','bey24','knife24','drop24','silent24','face24','ask23','workA24','raid24','share24','half24','split24','end24']
assert len(cut)==len(fn)
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,2.4,'MADENİ SARDILAR!',100,Wh],
 [2.4,4.7,'KOVDUĞUMUZ BOY!',100,Y],
 [4.7,7.1,'BU DAĞ BİZİM!',112,Wh,'ALTIN BU DAĞDAN!',5.7,88,Y,12],
 [7.1,9.1,'KAZMALAR SUSTU!',100,R],
 [9.1,CARD,'MADENİ KİM',110,Wh,'İŞLETSİN?',9.4,120,Y,10],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':CARD,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Biz işletelim','Ama o boy saldırır','Ortak olalım','Ama altın yarıya iner'],'tx':tx,'end':['MADENCİLER','NE PLANLIYOR?']}
open('b24.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum24/sfx24.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene23.html').read()
s=s.replace('src="b23.js"','src="b24.js"').replace('day:23','day:24')
i=s.index('const FNS={'); s=s[:i]+open('new24.js').read()+s[i:]
names='hook24,mine24,ring24,genc24,bey24,knife24,drop24,silent24,face24,workA24,raid24,share24,half24,split24,end24,'
s=s.replace('const FNS={','const FNS={'+names,1)
assert 't<10.88||t>12.4' in s
s=s.replace('t<10.88||t>12.4','t<9.06||t>10.55')
assert 'const sk=fn===hook23?' in s
s=s.replace('const sk=fn===hook23?','const sk=fn===hook24?9*(1-.6*seg(T,0,1)):fn===raid24||fn===drop24?7:fn===hook23?',1)
j=s.index('function draw(T)'); s=s[:j]+s[j:].replace('end9','end24')
open('scene24.html','w').write(s)
