"""scene32.html + b32.js uretir. python3 gen32.py (kaynak/ icinde). Not: cut[] parca_zaman.json'dan."""
import json,re
asr=json.load(open('../bolum32/asr_words.json'))['words']
sen=open('../bolum32/senaryo.txt').read().split()
assert len(sen)==len(asr),(len(sen),len(asr))
W=[[w,round(a['start_ms']/1000,2),round(a['end_ms']/1000,2)] for w,a in zip(sen,asr)]
pz=json.load(open('../bolum32/parca_zaman.json'))
CARD=round(pz['q'][1]+.03,2); A=pz['pA_harf'][0]; B=pz['pB_harf'][0]; CALL=pz['call'][0]; END=round(pz['call'][1]+.12,2); DUR=round(END+1.25,2)
Q0=pz['q'][0]
cut=[0,.7,pz['h2'][0],2.6,pz['r'][0],round(pz['r'][0]+1.3,2),pz['t'][0],round(pz['t'][0]+1.05,2),pz['s'][0],round(pz['s'][0]+.95,2),Q0,CARD,round((CARD+B)/2,2),B,round((B+CALL)/2,2),round(CALL-.05,2),END]
fn=['hook32','tally32','ans32','count32','fires31','scout32','broke32','bow32','spin32','leave32','ask31','send32','thin32','camps31','fog32','split30','end32']
assert len(cut)==len(fn)
Wh,Y,R='#ffffff','#ffd23f','#ff6a4a'
tx=[[0,cut[2],'TAHMİN ET:',100,Wh,'KAÇ ATLI?',.25,120,Y,10],
 [cut[2],cut[4],'CEVAP:',110,Wh,'ÇOK AZ!',cut[2]+.3,140,R,10],
 [cut[4],cut[6],'DÜŞMAN',120,Wh,'1 GÜN YAKIN',cut[5],100,R,10],
 [cut[6],cut[8]-.04,'OKLARIN YARISI',84,Wh,'KIRIK!',cut[7],130,R,10],
 [cut[8],Q0,'BİRİ DAHA',120,Wh,'GİTTİ',cut[9],140,R,10],
 [Q0,CARD,'ŞİMDİ NE',120,Wh,'YAPALIM?',Q0+.35,120,Y,10],
 [CALL,END,'CEVABINI',120,Wh,'YORUMLARA YAZ',CALL,96,Y]]
d={'dur':DUR,'words':W,'tim':{'card':CARD,'a':A,'b':B,'call':CALL,'sub':END+.1,'lab':None},'cut':cut,'fn':fn,
 'opts':['Öncü atlı gönderelim','Ama ordu eksilir','Burada bekleyelim','Ama düşmanı göremeyiz'],'tx':tx,'end':['ÖNCÜLER','NEREDE?']}
open('b32.js','w').write('window.B16='+json.dumps(d,ensure_ascii=False)+';')
open('../bolum32/sfx32.json.js','w').write('x='+json.dumps({'dur':DUR,'cut':cut,'tim':d['tim']}))
s=open('scene31.html').read()
assert 'src="b31.js"' in s and 'day:31' in s
s=s.replace('src="b31.js"','src="b32.js"').replace('day:31','day:32')
i=s.index('const FNS={'); s=s[:i]+open('new32.js').read()+s[i:]
s=s.replace('const FNS={','const FNS={'+','.join(sorted(set(f for f in fn if f.endswith('32'))))+',',1)
assert 't<10.36||t>11.63' in s
s=s.replace('t<10.36||t>11.63','t<%s||t>%s'%(Q0,CARD))
assert 'const sk=fn===hook31?' in s
s=s.replace('const sk=fn===hook31?','const sk=fn===hook32?9*(1-.6*seg(T,0,1)):fn===tally32||fn===scout32?7:fn===hook31?',1)
j=s.index('function draw(T)'); s=s[:j]+s[j:].replace('end31','end32')
open('scene32.html','w').write(s)
print(len(cut),DUR,cut)
