"""scene19.html + b19.js uretir. python3 gen19.py"""
import json
M={"h1":[0,1.15],"h2":[1.45,2.55],"s":[2.91,5.46],"r":[5.82,7.56],"m":[7.92,10.83],"q":[11.23,12.44],"pA_harf":[12.8,13.34],"pA":[13.52,15.75],"pB_harf":[16.09,16.65],"pB":[16.83,19.0],"call":[19.36,20.78]}
parts=[("h1","Kar erken başladı!"),("h2","Ambarımız yarı boş!"),("s","Pusuda baskını püskürttük, ama obada kan döküldü."),("r","Börte uyardı: yakacak da yetmez."),
("m","Kış kapıya dayandı, ve ufukta kar fırtınası göründü!"),("q","Peki önce neye yetişelim?"),("pA_harf","A:"),("pA","Ava çıkalım, ama oba korumasız kalır."),
("pB_harf","B:"),("pB","Odun toplayalım, ama ambar boş kalır."),("call","Cevabını yorumlara yaz.")]
W=[]
for k,txt in parts:
    ws=txt.split(); a,b=M[k]; tot=sum(len(x)+1 for x in ws); t=a
    for x in ws:
        d=(b-a)*(len(x)+1)/tot; W.append([x,round(t,2),round(t+d,2)]); t+=d
A,B,CALL=12.72,16.05,19.36
END=20.9; DUR=23.2
cut=[0,1.15,2.3,3.3,4.4,5.8,7.0,8.1,9.0,9.9,10.6,11.2,12.7,14.3,16.0,17.6,CALL,END]
cut=[0,1.15,2.3,3.3,4.4,5.8,7.0,8.1,9.0,10.0,10.6,11.2,12.7,14.3,16.0,17.6,CALL,END]
fn=['face19','storm19','granary19','ambush19','blood19','warn19','letter19','door19','horizon19','wall19','empty19','ask19','hunt19','empty19','wood19','bare19','split19','end9']
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,2.3,'KAR BAŞLADI!',125,R,'AMBAR YARI BOŞ!',1.45,100,Wh,20],
 [2.3,5.8,'PUSU İŞE YARADI',92,Wh,'AMA KAN DÖKÜLDÜ',3.9,105,R],
 [5.8,7.0,'BÖRTE UYARDI',110,Wh,'YAKACAK DA YOK',6.3,100,Y,10],
 [7.0,9.0,'MEKTUBU YAZAN:',100,Wh,'BEYİN CASUSU',7.35,125,Y,10],
 [9.0,11.2,'KAR FIRTINASI',105,Wh,'UFUKTA!',9.4,140,R,10],
 [11.2,CALL,'ÖNCE NEYE',125,Wh,'YETİŞELİM?',11.55,115,Y,20],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':12.62,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Ava çıkalım','Ama oba korumasız kalır','Odun toplayalım','Ama ambar boş kalır'],'tx':tx,'end':['CASUS','KİM?']}
open('b19.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum19/sfx19.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene18.html').read()
s=s.replace('src="b18.js"','src="b19.js"').replace('day:18','day:19')
new=open('new19.js').read()
i=s.index('const FNS={'); s=s[:i]+new+s[i:]
names='storm19,face19,granary19,ambush19,blood19,warn19,letter19,door19,horizon19,wall19,empty19,ask19,hunt19,wood19,bare19,split19,'
s=s.replace('const FNS={','const FNS={'+names,1)
s=s.replace('t<13.55||t>15.0','t<11.2||t>12.6')
s=s.replace('const sk=fn===hook18?','const sk=fn===face19?12*(1-.6*seg(T,0,1)):fn===hook18?',1)
open('scene19.html','w').write(s)
