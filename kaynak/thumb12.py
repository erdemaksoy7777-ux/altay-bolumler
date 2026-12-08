import base64, pathlib, sys
from playwright.sync_api import sync_playwright
HERE=pathlib.Path(__file__).resolve().parent
V=sys.argv[1] if len(sys.argv)>1 else 'A'
JS="""()=>{
 ctx.clearRect(0,0,W,H);hook12(1.2,.5);
 ctx.fillStyle=lg(0,1400,0,1920,[[0,'rgba(10,8,30,0)'],[1,'rgba(10,8,30,.92)']]);ctx.fillRect(0,1400,W,520);
 const t=(s,y,fs,col)=>{ctx.font='900 '+fs+'px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=fs*.22;ctx.strokeStyle='#07050f';ctx.strokeText(s,540,y);ctx.fillStyle=col;ctx.fillText(s,540,y);};
 t('GÜN 12/60',230,110,'#ffffff');
 t('DOST MU,',1600,200,'#ffffff');t('TUZAK?',1800,220,'#ffd23f');
 return cv.toDataURL('image/png').slice(22);}"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://'+str(HERE/'scene12.html')+'?v='+V);pg.wait_for_function('window.READY===true')
    out=HERE.parent/'bolum12'; out.mkdir(exist_ok=True)
    (out/'kucuk_resim_dikey.png').write_bytes(base64.b64decode(pg.evaluate(JS)));b.close()
