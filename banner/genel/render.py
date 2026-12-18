import base64,pathlib
from playwright.sync_api import sync_playwright
H=pathlib.Path(__file__).resolve().parent
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('HATA',e))
    pg.goto('file://'+str(H/'genel.html'))
    for k,f in(('youtube','youtube_banner_2560x1440.png'),('facebook','facebook_kapak_1640x624.png'),('profil','profil_1080x1080.png')):
        print(k,pg.evaluate('k=>go(k)',k));d=pg.evaluate("()=>cv.toDataURL('image/png').slice(22)");(H/f).write_bytes(base64.b64decode(d))
