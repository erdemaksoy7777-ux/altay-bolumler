import base64, pathlib
from playwright.sync_api import sync_playwright
HERE=pathlib.Path(__file__).resolve().parent
JS="""()=>{cv.width=1080;cv.height=1080;
 drawSky([[0,'#2a1f55'],[.45,'#a24a5c'],[.75,'#ee8a4a'],[1,'#ffd27a']],1080);
 sunGlow(540,500,620,1);circ(540,500,350,'rgba(255,214,130,.85)');
 mountains(860,230,'#5b3a55',3,0,'#f3d9c8',1080);mountains(990,170,'#2c1f38',5,200,null,1080);
 altay(540,600,1.55,1,0);
 return cv.toDataURL('image/jpeg',.92).slice(23);}"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://'+str(HERE/'scene03.html'));pg.wait_for_function('window.READY===true')
    (HERE.parent/'marka'/'tiktok_profil.jpg').write_bytes(base64.b64decode(pg.evaluate(JS)));b.close()
