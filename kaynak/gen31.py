"""scene31.html + b31.js uretir. python3 gen31.py (kaynak/ icinde)"""
import json
asr=json.load(open('../bolum31/asr_words.json'))['words']
sen=open('../bolum31/senaryo.txt').read().split()
assert len(sen)==len(asr)==42,(len(sen),len(asr))
W=[[w,round(a['start_ms']/1000,2),round(a['end_ms']/1000,2)] for w,a in zip(sen,asr)]
pz=json.load(open('../bolum31/parca_zaman.json'))
CARD=round(pz['q'][1]+.03,2); A=pz['pA_harf'][0]; B=pz['pB_harf'][0]; CALL=pz['call'][0]; END=round(pz['call'][1]+.12,2); DUR=round(END+1.25,2)
Q0=pz['q'][0]
cut=[0,.8,pz['h2'][0],2.6,pz['r'][0],5.0,pz['t'][0],7.2,pz['s'][0],9.2,Q0,CARD,13.6,B,17.4,round(CALL-.05,2),END]
fn=['hook31','down31','stand31','arrow31','camps31','tugs30','foe31','fires31','look31','sword31','ask31','count31','dust31','army30','half31','split30','end31']
assert len(cut)==len(fn)
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,cut[2],'HABERCİ DÜŞTÜ!',92,Wh,None,0,0,Y],
 [cut[2],cut[4],'SAVAŞ GELİYOR!',100,R,None,0,0,Y],
 [cut[4],cut[6],'KARŞI BOY',120,Wh,'TOPLANIYOR',cut[5],110,Y,10],
 [cut[6],cut[8]-.04,'ATEŞLER TEPEYİ SARDI',80,Wh,'ONLARA GÖRE KÖTÜ BİZİZ',cut[7],62,Y,14],
 [cut[8],Q0,'DÜŞMAN',130,Wh,'GÜÇLÜ!',cut[9],120,R,10],
 [Q0,CARD,'ÖNCE NE',120,Wh,'YAPALIM?',Q0+.35,120,Y,10],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':CARD,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Önce askerimizi sayalım','Ama vakit geçer','Hemen üstlerine gidelim','Ama hazırlıksız gideriz'],'tx':tx,'end':['ONLAR KAÇ','KİŞİ?']}
open('b31.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum31/sfx31.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene30.html').read()
assert 'src="b30.js"' in s and 'day:30' in s
s=s.replace('src="b30.js"','src="b31.js"').replace('day:30','day:31')
i=s.index('const FNS={'); s=s[:i]+open('new31.js').read()+s[i:]
s=s.replace('const FNS={','const FNS={'+','.join(sorted(set(f for f in fn if f.endswith('31'))))+',',1)
assert 't<11.9||t>13.2' in s
s=s.replace('t<11.9||t>13.2','t<%s||t>%s'%(Q0,CARD))
assert 'const sk=fn===hook30?' in s
s=s.replace('const sk=fn===hook30?','const sk=fn===hook31?9*(1-.6*seg(T,0,1)):fn===down31||fn===arrow31?7:fn===hook30?',1)
j=s.index('function draw(T)'); s=s[:j]+s[j:].replace('end30','end31')
open('scene31.html','w').write(s)
print(len(cut),DUR,cut)
