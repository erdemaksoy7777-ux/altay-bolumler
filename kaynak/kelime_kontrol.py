"""Seslendirmede atlanan kelime kontrolü (K2).
Kullanım: python3 kaynak/kelime_kontrol.py "<senaryo metni>" "<Speko döküm metni>"
Senaryodaki her kelime dökümde SIRAYLA bulunmalı. Eksik kelime varsa listeler ve çıkış kodu 1 döner."""
import sys, re, unicodedata
SAY={'bir':'1','iki':'2','üç':'3','dört':'4','beş':'5','altı':'6','yedi':'7','sekiz':'8','dokuz':'9','on':'10','yüz':'100','bin':'1000'}
def norm(t):
    t=t.replace('İ','i').replace('I','ı').lower()
    t=re.sub(r"<[^>]+>"," ",t)                 # duygu etiketleri
    t=re.sub(r"[^\wçğıöşüâîû' ]"," ",t)
    return [w.strip("'") for w in t.split() if w.strip("'")]
def eq(a,b):
    if a==b: return True
    if SAY.get(a)==b or SAY.get(b)==a: return True
    # küçük yazım farkı (Börte/Börtte gibi): 1 harf ekleme/silme
    if abs(len(a)-len(b))<=1 and len(a)>3:
        i=0
        while i<min(len(a),len(b)) and a[i]==b[i]: i+=1
        return a[i+1:]==b[i:] or a[i:]==b[i+1:] or a[i+1:]==b[i+1:]
    return False
s,d=norm(sys.argv[1]),norm(sys.argv[2])
j=0;eksik=[]
for w in s:
    k=j
    while k<len(d) and not eq(w,d[k]): k+=1
    if k<len(d): j=k+1
    else: eksik.append(w)
print('senaryo kelime:',len(s),'döküm kelime:',len(d),'eksik:',eksik if eksik else 'YOK')
sys.exit(1 if eksik else 0)
