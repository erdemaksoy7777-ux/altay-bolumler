"""B19 goruntusunun ilk 11,2 sn'si, ekran yazilari ozette soylenen cumleye uydurularak yeniden cizilir.
(Orijinalde 'PUSU ISE YARADI' ve 'MEKTUBU YAZAN' yazilari ozete alinmayan cumlelere ait.) python3 ozet_hafta_2026-12-20/b19_yazi.py"""
import base64, pathlib, subprocess
from playwright.sync_api import sync_playwright
OUT=pathlib.Path(__file__).resolve().parent
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://'+str(OUT.parent/'kaynak/scene19.html')+'?pop=39&gold=232&v=A');pg.wait_for_function('window.READY===true')
    pg.evaluate("""()=>{const t=window.B16.tx;t[0][1]=2.85;t[1][0]=2.85;
      const i=t.findIndex(x=>x[2]==='MEKTUBU YAZAN:');t[i]=[7.0,9.0,'KIŞ KAPIDA!',125,'#ffffff'];}""")
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p',str(OUT/'b19_yazi.mp4')],stdin=subprocess.PIPE)
    for i in range(336): ff.stdin.write(base64.b64decode(pg.evaluate("(t)=>{draw(t);return cv.toDataURL('image/jpeg',0.94).slice(23)}",i/30)))
    ff.stdin.close();ff.wait();b.close()
