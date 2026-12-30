"""scene34.html + b34.js uretir. python3 gen34.py (kaynak/ icinde)."""
import json
asr=json.load(open('../bolum34/asr_words.json'))['words']
sen=open('../bolum34/senaryo.txt').read().split()
assert len(sen)==len(asr),(len(sen),len(asr))
W=[[w,round(a['start_ms']/1000,2),round(a['end_ms']/1000,2)] for w,a in zip(sen,asr)]
pz=json.load(open('../bolum34/parca_zaman.json'))
CARD=round(pz['q'][1]+.03,2); A=pz['pA_harf'][0]; B=pz['pB_harf'][0]; CALL=pz['call'][0]; END=round(pz['call'][1]+.12,2); DUR=round(END+1.25,2)
Q0=pz['q'][0]; H2=pz['h2'][0]; T0=pz['t'][0]
cut=[0,.45,.9,H2,2.9,4.1,T0,6.7,Q0,CARD,round((CARD+B)/2,2),B,round((B+CALL)/2,2),round(CALL-.05,2),END]
fn=['eye34','tip34','riders34','head34','archers34','crawl34','crawl34','hush34','ask34','spread34','moon34','turn34','tired34','split30','end34']
fn[5]='archersB34'
assert len(cut)==len(fn)
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,H2,'PUSU',130,Wh,'KİMDE?',.9,150,R,10],
 [H2,T0,'BİZİM İÇİN!',110,Wh,'OKÇULAR BEKLİYOR',cut[4],84,R,10],
 [T0,Q0,'ÖNCE BİZ',120,Wh,'GÖRDÜK',cut[7],130,Y,10],
 [Q0,CARD,'ŞİMDİ NE',120,Wh,'YAPALIM?',Q0+.35,120,Y,10],
 [CALL,END,'A MI, B Mİ?',120,Wh,'TEK HARF YAZ',CALL,100,Y]]
d={'dur':DUR,'words':W,'tim':{'card':CARD,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Onlara biz pusu kuralım','Ama gece bekleriz','Başka yoldan dolaşalım','Ama yolumuz uzar'],'tx':tx,'end':['PUSUDA','KİM VARDI?']}
open('b34.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum34/sfx34.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene33.html').read()
assert 'src="b33.js"' in s and 'day:33' in s
s=s.replace('src="b33.js"','src="b34.js"').replace('day:33','day:34')
i=s.index('const FNS={'); s=s[:i]+open('new34.js').read()+s[i:]
s=s.replace('const FNS={','const FNS={'+','.join(sorted(set(f for f in fn if f.endswith('34'))|{'bushes34'}-{'bushes34'}))+',',1)
assert 't<10.16||t>11.32' in s
s=s.replace('t<10.16||t>11.32','t<%s||t>%s'%(Q0,CARD))
assert 'const sk=fn===hook33?' in s
s=s.replace('const sk=fn===hook33?','const sk=fn===eye34?9*(1-.6*seg(T,0,.9)):fn===tip34||fn===riders34?7:fn===hook33?',1)
j=s.index('function draw(T)'); s=s[:j]+s[j:].replace('end33','end34')

assert 'if(T>=c)a=Math.max' in s
s=s.replace('if(T>=c)a=Math.max','if(c>=4&&T>=c)a=Math.max')
open('scene34.html','w').write(s)
print(len(cut),DUR,cut)
