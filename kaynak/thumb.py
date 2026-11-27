import base64, pathlib
from playwright.sync_api import sync_playwright
HERE=pathlib.Path('.').resolve()
JS="""()=>{
 ctx.clearRect(0,0,W,H);scene3(11.0);
 ctx.fillStyle=lg(0,1100,0,1920,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.85)']]);ctx.fillRect(0,1100,W,820);
 ctx.fillStyle=lg(0,0,0,300,[[0,'rgba(0,0,0,.45)'],[1,'rgba(0,0,0,0)']]);ctx.fillRect(0,0,W,300);
 const t=(s,x,y,fs,col)=>{ctx.font='900 '+fs+'px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=fs*.2;ctx.strokeStyle='#0a0818';ctx.strokeText(s,x,y);ctx.fillStyle=col;ctx.fillText(s,x,y);};
 const base=document.createElement('canvas');base.width=W;base.height=H;base.getContext('2d').drawImage(cv,0,0);
 t('GÜN 1/60',540,1480,190,'#ffd23f');t('HİÇBİR ŞEYİMİZ YOK',540,1650,92,'#ffffff');
 const v=cv.toDataURL('image/png').slice(22);
 // 16:9
 const c2=document.createElement('canvas');c2.width=1280;c2.height=720;const x2=c2.getContext('2d');
 x2.drawImage(base,0,520,1080,608,0,0,1280,720);
 x2.fillStyle='rgba(0,0,0,.35)';x2.fillRect(0,420,1280,300);
 x2.font='900 150px '+FONT;x2.textAlign='center';x2.textBaseline='middle';x2.lineJoin='round';
 const tt=(s,x,y,fs,col)=>{x2.font='900 '+fs+'px '+FONT;x2.lineWidth=fs*.2;x2.strokeStyle='#0a0818';x2.strokeText(s,x,y);x2.fillStyle=col;x2.fillText(s,x,y);};
 tt('GÜN 1/60',640,520,150,'#ffd23f');tt('HİÇBİR ŞEYİMİZ YOK',640,650,76,'#ffffff');
 return [v,c2.toDataURL('image/png').slice(22)];}"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://'+str(HERE/'scene.html'));pg.wait_for_function('window.READY===true')
    v,h=pg.evaluate(JS)
    pathlib.Path('kucuk_resim_dikey.png').write_bytes(base64.b64decode(v))
    pathlib.Path('kucuk_resim_yatay.png').write_bytes(base64.b64decode(h))
    b.close()
