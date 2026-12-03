import base64, pathlib
from playwright.sync_api import sync_playwright
HERE=pathlib.Path(__file__).resolve().parent
JS="""()=>{
 ctx.clearRect(0,0,W,H);steppe(2,1050,true);herd(2,0,1090,5,0,1.3,1);
 borte(600,1330,1.5,2,true,0);bowShot(290,1240,1.25,2,1,0);
 ctx.fillStyle=lg(0,1450,0,1920,[[0,'rgba(10,8,30,0)'],[1,'rgba(10,8,30,.9)']]);ctx.fillRect(0,1450,W,470);
 const t=(s,y,fs,col)=>{ctx.font='900 '+fs+'px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=fs*.22;ctx.strokeStyle='#07050f';ctx.strokeText(s,540,y);ctx.fillStyle=col;ctx.fillText(s,540,y);};
 t('GÜN 7/60',230,110,'#ffffff');
 t('BÖRTE',1610,200,'#ffd23f');t('ATACAK MI?',1800,150,'#ffffff');
 return cv.toDataURL('image/png').slice(22);}"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://'+str(HERE/'scene07.html'));pg.wait_for_function('window.READY===true')
    out=HERE.parent/'bolum07'; out.mkdir(exist_ok=True)
    (out/'kucuk_resim_dikey.png').write_bytes(base64.b64decode(pg.evaluate(JS)));b.close()
