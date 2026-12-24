import base64, pathlib, sys
from playwright.sync_api import sync_playwright
HERE=pathlib.Path(__file__).resolve().parent
JS="""()=>{
 ctx.clearRect(0,0,W,H);hook28(.3,.5);
 ctx.fillStyle=lg(0,1300,0,1920,[[0,'rgba(10,8,30,0)'],[1,'rgba(10,8,30,.92)']]);ctx.fillRect(0,1300,W,620);
 const t=(s,y,fs,col)=>{ctx.font='900 '+fs+'px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=fs*.23;ctx.strokeStyle='#07050f';ctx.strokeText(s,540,y);ctx.fillStyle=col;ctx.fillText(s,540,y);};
 t('GÜN 28/60',230,110,'#ffffff');
 t('NEDEN',1540,190,'#ffffff');t('PEK DEĞİL?',1770,140,'#ffd23f');
 return cv.toDataURL('image/png').slice(22);}"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://'+str(HERE/'scene28.html')+'?v=A&pop=43&gold=312');pg.wait_for_function('window.READY===true')
    out=HERE.parent/'bolum28'; out.mkdir(exist_ok=True)
    (out/'kucuk_resim_dikey.png').write_bytes(base64.b64decode(pg.evaluate(JS)));b.close()
