import sys,base64,subprocess,pathlib
from playwright.sync_api import sync_playwright
H=pathlib.Path(__file__).resolve().parent
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':2560,'height':1440});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+str(H/'banner.html'));pg.wait_for_function('window.READY===true')
    d=pg.evaluate("()=>{draw(0.5);return cv.toDataURL('image/png').slice(22)}")
    (H/'altay_banner_2560x1440.png').write_bytes(base64.b64decode(d))
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',str(H/'altay_banner_animasyon.mp4')],stdin=subprocess.PIPE)
    for i in range(240):
        d=pg.evaluate("(t)=>{draw(t);return cv.toDataURL('image/jpeg',0.92).slice(23)}",i/30)
        ff.stdin.write(base64.b64decode(d))
    ff.stdin.close();ff.wait();print('errors',errs[:3])
