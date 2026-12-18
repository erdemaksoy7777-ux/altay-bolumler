"""Ozet B16-21 icin giris/cikis kartlari (png). python3 ozet1621_kart.py"""
import base64, pathlib
from playwright.sync_api import sync_playwright
HERE=pathlib.Path(__file__).resolve().parent; OUT=HERE.parent/'ozet_b16_21'
CARDS={'giris':"""()=>{ctx.clearRect(0,0,W,H);ash21(.5,.5);ctx.fillStyle='rgba(8,6,20,.55)';ctx.fillRect(0,0,W,H);
 bigText('KAÇIRDIĞIN',640,130,'#ffffff',1);bigText('6 GÜN',820,210,'#ffd23f',1);bigText('GÜN 16 → 21',1010,96,'#ffffff',1);
 bigText('1 DAKİKADA',1150,84,'#ff6a4a',1);return cv.toDataURL('image/png').slice(22);}""",
'cikis':"""()=>{ctx.clearRect(0,0,W,H);hook22(.6,.6);ctx.fillStyle='rgba(8,6,20,.55)';ctx.fillRect(0,0,W,H);
 bigText('BUGÜN 18:00',600,120,'#ffffff',1);bigText('GÜN 22',780,190,'#ffd23f',1);bigText('YÜZLERCE ATLI KAPIDA!',960,78,'#ffffff',1);
 ctx.font='800 50px '+FONT;ctx.textAlign='center';ctx.fillStyle='#e9dfc6';ctx.fillText('Takip et · Kararları sen ver',540,1110);return cv.toDataURL('image/png').slice(22);}"""}
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://'+str(HERE/'scene22.html')+'?v=A');pg.wait_for_function('window.READY===true')
    for k,js in CARDS.items(): (OUT/(k+'.png')).write_bytes(base64.b64decode(pg.evaluate(js)))
    b.close()
