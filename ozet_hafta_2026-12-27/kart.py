"""Haftalik ozet GUN 24-30: giris/cikis kartlari (png), en guncel sahne dosyasi scene31.html ile.
Depo kokunde: python3 ozet_hafta_2026-12-27/kart.py"""
import base64, pathlib
from playwright.sync_api import sync_playwright
OUT=pathlib.Path(__file__).resolve().parent; HERE=OUT.parent/'kaynak'
CARDS={'giris':"""()=>{ctx.clearRect(0,0,W,H);army30(.6,.6);ctx.fillStyle='rgba(8,6,20,.55)';ctx.fillRect(0,0,W,H);
 bigText('7 GÜN',700,260,'#ffd23f',1);bigText('1 DAKİKADA',900,124,'#ff6a4a',1);bigText('GÜN 24 → 30',1060,110,'#ffffff',1);return cv.toDataURL('image/png').slice(22);}""",
'cikis':"""()=>{ctx.clearRect(0,0,W,H);hook31(1,1);ctx.fillStyle='rgba(8,6,20,.45)';ctx.fillRect(0,0,W,H);
 bigText('BUGÜN 18:00',620,124,'#ffffff',1);bigText('GÜN 31',810,210,'#ffd23f',1);bigText('HABERCİ DÜŞTÜ!',990,92,'#ffffff',1);
 ctx.font='800 56px '+FONT;ctx.textAlign='center';ctx.fillStyle='#e9dfc6';ctx.fillText('Takip et · Kararları sen ver',540,1130);return cv.toDataURL('image/png').slice(22);}"""}
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+str(HERE/'scene31.html')+'?v=A');pg.wait_for_function('window.READY===true')
    for k,js in CARDS.items(): (OUT/(k+'.png')).write_bytes(base64.b64decode(pg.evaluate(js)))
    b.close()
print('hatalar:',errs)
