import base64, pathlib
from playwright.sync_api import sync_playwright
HERE=pathlib.Path(__file__).resolve().parent
JS="""()=>{
 ctx.fillStyle=rg(540,700,50,1300,[[0,'#27367a'],[1,'#03040c']]);ctx.fillRect(0,0,W,H);
 const r=rng(4);for(let i=0;i<120;i++)circ(r()*W,r()*1100,r()*2.5+.6,'#f6f2da');
 wolfFace(540,690,2.15,1,.8);
 ctx.fillStyle=lg(0,980,0,1250,[[0,'rgba(10,16,42,0)'],[1,'#0b1330']]);ctx.fillRect(0,980,W,940);
 ctx.fillStyle=rg(540,1370,0,430,[[0,'rgba(255,215,150,.45)'],[1,'rgba(255,200,120,0)']]);ctx.fillRect(60,930,960,900);
 foal(560,1450,2.2,2,0,1);
 const t=(s,y,fs,col)=>{ctx.font='900 '+fs+'px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=fs*.22;ctx.strokeStyle='#07050f';ctx.strokeText(s,540,y);ctx.fillStyle=col;ctx.fillText(s,540,y);};
 t('GÜN 2/60',230,110,'#ffffff');
 t('DÖNELİM',1620,190,'#ffd23f');t('Mİ?',1800,190,'#ffd23f');
 return cv.toDataURL('image/png').slice(22);}"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://'+str(HERE/'scene02v3.html'));pg.wait_for_function('window.READY===true')
    (HERE.parent/'bolum02/kucuk_resim_dikey.png').write_bytes(base64.b64decode(pg.evaluate(JS)));b.close()
