"""Bolum 8: parcalari birlestir + noktalama esleri. python3 es08.py (bolum08 klasorunde)"""
import numpy as np, json
from scipy.io import wavfile
sr,p1=wavfile.read('p1_ham.wav');_,p2=wavfile.read('p2_ham.wav');_,p3=wavfile.read('p3_ham.wav')
f=lambda a:a.astype(float)
Z=lambda d:np.zeros(int(d*sr))
# p3 icinde bosluk ortalari (ham sn) ve eklenecek es
ES=[(1.1,.2),(3.3,.1),(4.45,.25),(6.3,.1),(7.0,.2),(8.55,.25),(9.3,.4),(11.2,.4),(13.35,.3),(14.15,.4),(15.3,.2),(16.6,.4)]
seg=[];prev=0;fd=int(sr*.006)
for t,a in ES:
    c=int(t*sr);s=f(p3[prev:c]);seg+=[s,Z(a)];prev=c
seg.append(f(p3[prev:]))
P3=np.concatenate(seg)
P1=f(p1[:int(3.5*sr)]);P2=f(p2[int(.05*sr):int(2.88*sr)])
# p2 konusma basi 3.91 sn'de: p1 sonu 3.5 -> 0.37 sessizlik (p2 kirpilmis 0.04 sonra basliyor)
y=np.concatenate([P1,Z(.37),P2,Z(.39),P3,Z(.2)])
wavfile.write('ses_es.wav',sr,y.astype(np.int16))
off3=3.5+.37+2.83+.39
print('p3 offset',round(off3,2),'sure',round(len(y)/sr,2))
def m3(t):return off3+t+sum(a for p,a in ES if p<t)
json.dump({'off3':off3,'es':ES},open('/tmp/claude-0/es08.json','w'))
W1=[["Kış",0.1,0.3],["geliyor,",0.3,0.9],["yurt",1.1,1.3],["kuracak",1.3,1.7],["yer",1.7,1.9],["bulamazsak",1.9,2.6],["halkım",2.6,3.0],["donacak.",3.0,3.5]]
W3=[["A:",100,100],["Nehir",100,400],["kıyısı.",400,1000],["Su",1200,1400],["bol,",1400,1800],["ama",1900,2100],["sel",2100,2400],["ve",2400,2500],["düşman",2500,2900],["yolu.",2900,3100],["B:",3500,3700],["Dağ",3700,3900],["eteği.",3900,4400],["Korunaklı,",4500,5300],["ama",5400,5600],["su",5600,5800],["uzak.",5800,6200],["A",6400,6600],["mı,",6600,6900],["B",7100,7300],["mi?",7300,7600],["Yorumlara",7700,8200],["yaz,",8200,8500],["takip",8600,9000],["et.",9000,9200],["O",9400,9500],["gece",9500,9700],["Börte",9700,10100],["nefes",10100,10400],["nefese",10400,10700],["döndü.",10700,11100],["İki",11300,11500],["vadide",11500,11900],["de",11900,12000],["yabancı",12000,12400],["at",12400,12600],["izleri",12600,12800],["vardı,",12800,13300],["bizden",13400,13700],["çok.",13700,14100],["Ve",14200,14400],["izlerin",14400,14700],["ucunda,",14700,15200],["kurt",15400,15700],["başlı",15700,16000],["bir",16000,16100],["mühür.",16100,16500],["Biri",16700,16900],["bizi",16900,17100],["bu",17100,17200],["vadilere",17200,17700],["bilerek",17700,18000],["çekmişti.",18000,18600]]
W2=["A","şıkkı","seçildi:","Börte","tek","gitti","ve","avla","döndü."]
out=[[w,a,b] for w,a,b in W1]
print(json.dumps(out,ensure_ascii=False))
print(json.dumps([[w,round(m3(a/1000),2),round(m3(b/1000-.001)+.001,2)] for w,a,b in W3],ensure_ascii=False))
