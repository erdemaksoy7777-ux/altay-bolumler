import base64, pathlib
from playwright.sync_api import sync_playwright
HERE=pathlib.Path('.').resolve()
JS="""()=>{ctx.clearRect(0,0,W,H);scene3(11.0);
 const c=document.createElement('canvas');c.width=800;c.height=800;const x=c.getContext('2d');
 x.drawImage(cv,40,520,740,740,0,0,800,800);
 return c.toDataURL('image/png').slice(22);}"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://'+str(HERE/'scene.html'));pg.wait_for_function('window.READY===true')
    pathlib.Path('profil_foto_altay.png').write_bytes(base64.b64decode(pg.evaluate(JS)));b.close()
