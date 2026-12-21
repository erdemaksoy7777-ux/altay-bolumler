"""scene25.html + b25.js uretir. python3 gen25.py (kaynak/ icinde)"""
import json
W=[["Börte,",.1,.7],["atlılar",.8,1.2],["geliyor,",1.2,1.7],["atlar",1.8,2.2],["yetmiyor!",2.2,2.8],
["Herkes",3.1,3.5],["ata",3.5,3.7],["bindi,",3.7,4.2],["bir",4.4,4.7],["tek",4.7,4.9],["Börte",4.9,5.3],["yaya!",5.3,5.7],
["Komşu",6.3,6.6],["bey",6.6,6.8],["güldü:",6.8,7.3],
["Atlarım",7.8,8.3],["hazır,",8.3,8.7],["bedeli",9.0,9.4],["ağır!",9.4,9.8],
["Peki",10.3,10.5],["atları",10.5,10.9],["nereden",10.9,11.3],["bulalım?",11.3,11.7],
["A",12.1,12.3],["şıkkı.",12.3,12.7],["Komşudan",13.1,13.6],["alalım,",13.6,14.0],["ama",14.3,14.5],["altın",14.5,14.8],["biter.",14.8,15.2],
["B",15.7,15.9],["şıkkı.",15.9,16.3],["Kendimiz",16.6,17.1],["yetiştirelim,",17.1,17.7],["ama",18.0,18.2],["yıllar",18.2,18.6],["sürer.",18.6,19.0],
["Cevabını",19.5,20.0],["yorumlara",20.0,20.4],["yaz.",20.4,20.7]]
A,B,CALL=12.09,15.65,19.46
CARD=11.78; END=21.1; DUR=23.1
cut=[0,.9,1.85,3.1,4.3,6.2,7.75,9.0,10.25,CARD,13.5,B,17.6,CALL-.05,END]
fn=['hook25','ridge25','empty25','oba25','yaya25','bey25','rowh25','kese25','ask25','buyA25','gold25','breed25','grow25','split25','end25']
assert len(cut)==len(fn)
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,3.1,'ATLILAR GELİYOR!',100,Wh],
 [3.1,6.2,'HERKES ATLI…',100,Y,'BÖRTE YAYA!',4.3,100,R,12],
 [6.2,7.75,'KOMŞU BEY GÜLDÜ!',92,Wh],
 [7.75,10.25,'ATLARIM HAZIR…',100,Wh,'BEDELİ AĞIR!',9.0,100,R,12],
 [10.25,CARD,'ATLARI NEREDEN',96,Wh,'BULALIM?',10.8,120,Y,10],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':CARD,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Komşudan alalım','Ama altın biter','Kendimiz yetiştirelim','Ama yıllar sürer'],'tx':tx,'end':['KOMŞU','NE İSTİYOR?']}
open('b25.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
import os; os.makedirs('../bolum25',exist_ok=True)
open('../bolum25/sfx25.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene24.html').read()
s=s.replace('src="b24.js"','src="b25.js"').replace('day:24','day:25')
i=s.index('const FNS={'); s=s[:i]+open('new25.js').read()+s[i:]
names=','.join(fn)+','
s=s.replace('const FNS={','const FNS={'+names,1)
assert 't<9.06||t>10.55' in s
s=s.replace('t<9.06||t>10.55','t<10.25||t>11.75')
assert 'const sk=fn===hook24?' in s
s=s.replace('const sk=fn===hook24?','const sk=fn===hook25?9*(1-.6*seg(T,0,1)):fn===oba25||fn===ridge25?7:fn===hook24?',1)
j=s.index('function draw(T)'); s=s[:j]+s[j:].replace('end24','end25')
open('scene25.html','w').write(s)
