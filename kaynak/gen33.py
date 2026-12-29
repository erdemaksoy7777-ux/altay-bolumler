"""scene33.html + b33.js uretir. python3 gen33.py (kaynak/ icinde)."""
import json
asr=json.load(open('../bolum33/asr_words.json'))['words']
sen=open('../bolum33/senaryo.txt').read().split()
assert len(sen)==len(asr),(len(sen),len(asr))
W=[[w,round(a['start_ms']/1000,2),round(a['end_ms']/1000,2)] for w,a in zip(sen,asr)]
pz=json.load(open('../bolum33/parca_zaman.json'))
CARD=round(pz['q'][1]+.03,2); A=pz['pA_harf'][0]; B=pz['pB_harf'][0]; CALL=pz['call'][0]; END=round(pz['call'][1]+.12,2); DUR=round(END+1.25,2)
Q0=pz['q'][0]; H2=pz['h2'][0]; T0=pz['t'][0]; S0=pz['s'][0]
cut=[0,.7,H2,2.7,T0,round(T0+1.0,2),S0,round(S0+1.1,2),Q0,CARD,round((CARD+B)/2,2),B,round((B+CALL)/2,2),round(CALL-.05,2),END]
fn=['hook33','mapstop33','hill33','trail33','rider33','pale33','point33','army33','ask33','sneak33','dusk33','gallop33','dust33','split30','end33']
assert len(cut)==len(fn)
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,H2,'İZ BURADA',110,Wh,'BİTTİ',.9,140,R,10],
 [H2,T0,'İKİ ATLI GİTTİ',92,Wh,'İZ KESİLDİ',cut[3],120,R,10],
 [T0,S0,'BİRİ DÖNDÜ',120,Wh,'YÜZÜ SOLGUN',cut[5],100,R,10],
 [S0,Q0,'TEPENİN ARDINDA',84,Wh,'ORDU!',cut[7],150,R,10],
 [Q0,CARD,'ŞİMDİ NE',120,Wh,'YAPALIM?',Q0+.35,120,Y,10],
 [CALL,END,'A MI, B Mİ?',120,Wh,'TEK HARF YAZ',CALL,100,Y]]
d={'dur':DUR,'words':W,'tim':{'card':CARD,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Gizlice yaklaşalım','Ama yavaş kalırız','Hızla ilerleyelim','Ama tozumuz görünür'],'tx':tx,'end':['PUSU','KİMDE?']}
open('b33.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum33/sfx33.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene32.html').read()
assert 'src="b32.js"' in s and 'day:32' in s
s=s.replace('src="b32.js"','src="b33.js"').replace('day:32','day:33')
i=s.index('const FNS={'); s=s[:i]+open('new33.js').read()+s[i:]
s=s.replace('const FNS={','const FNS={'+','.join(sorted(set(f for f in fn if f.endswith('33'))))+',',1)
assert 't<11.39||t>12.46' in s
s=s.replace('t<11.39||t>12.46','t<%s||t>%s'%(Q0,CARD))
assert 'const sk=fn===hook32?' in s
s=s.replace('const sk=fn===hook32?','const sk=fn===hook33?9*(1-.6*seg(T,0,1)):fn===mapstop33||fn===gallop33?7:fn===hook32?',1)
s=s.replace('Cevabını yorumlara yaz','Tek harf yeter, yorumlara yaz')
j=s.index('function draw(T)'); s=s[:j]+s[j:].replace('end32','end33')
open('scene33.html','w').write(s)
print(len(cut),DUR,cut)
