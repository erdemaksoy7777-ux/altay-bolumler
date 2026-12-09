import json,subprocess,pathlib,base64
from playwright.sync_api import sync_playwright
H=pathlib.Path(__file__).resolve().parent; R=H.parent; Wk=H/'work'
T={1:'Hiçbir Şeyimiz Yok',2:'Yavru At Kurtların Ortasında',3:'Kamptan Erzak Çalındı',4:'Gizemli Ulak Yolumuzu Kesti',5:'Fırtına Halkı İkiye Böldü',6:'Kuyu Bizim Değildi',7:'Aç Halk, Tek Ok',8:'Kış Geliyor, Yurt Yok',9:'İlk Yurt, İlk Hırsız',10:'Erzağı Çalan Bizden Biri',11:"Tuğrul'u Affettik, Erzak Yetmiyor",12:'Ekmek Var Ama Bedeli Savaş',13:'Savaş Sözü Verdik, Kılıç Yok'}
# (secim, alt satir)
V={1:('A','Oy gelmedi · kural gereği A'),2:('A','A 2 – B 1'),3:('A','A 1 – B 0'),4:('A','A 1 – B 0'),5:('A','Oy gelmedi · kural gereği A'),6:('B','A 2 – B 2 berabere · kural gereği B'),7:('A','Oy gelmedi · kural gereği A'),8:('A','Oy gelmedi · kural gereği A'),9:('A','A 3 – B 2'),10:('A','A 1 – B 0'),11:('B','B 2 – A 0'),12:('A','A 2 – B 1')}
CSS="""html,body{margin:0}body{width:1920px;height:1080px;background:#0b1226;position:relative;overflow:hidden;font-family:'Fira Sans';color:#f3ead0;text-align:center}
.bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 30%,#2a2f66 0,#141a3f 45%,#070b1c 100%)}
.c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.big{font-family:Anton;font-size:300px;line-height:1;background:linear-gradient(#fff3bf,#ffd23f 55%,#f08a24);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 10px 20px rgba(0,0,0,.6))}
.k{font-weight:800;font-size:64px;letter-spacing:4px;color:#ffd23f}.s{font-weight:700;font-size:56px;margin-top:18px}.t{font-weight:600;font-size:46px;margin-top:26px;color:#cfd6ee}"""
def page(body,bg):return f"<meta charset=utf-8><style>{CSS.replace('BG',bg)}</style><div class=bg></div><div class=c>{body}</div>"
BG='file://'+str(R/'banner'/'altay_banner_2560x1440.png')
cards={'intro':page("<div class=big>ALTAY</div><div class=s>İlk 13 Gün · Tüm Hikâye</div><div class=t>1206 kışı · bir göçebe boyun hikâyesi · her kararı sen verdin</div>",BG),
 'outro':page("<div class=k>GÜN 14'ÜN KARARI SENDE</div><div class=big>A mı, B mi?</div><div class=s>Yorumlara yaz · yarınki bölümü oylar belirler</div><div class=t>Abone ol: yurda bir can katıl · Her gün 18:00</div>",BG)}
for n,(s,a) in V.items():
    cards[f'k{n:02d}']=page(f"<div class=k>GÜN {n} · HALKIN KARARI</div><div class=big>{s}</div><div class=s>{a}</div><div class=t>{T[n]}</div>",BG)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1920,'height':1080})
    for k,h in cards.items():
        (Wk/f'{k}.html').write_text(h,encoding='utf-8');pg.goto('file://'+str(Wk/f'{k}.html'));pg.wait_for_timeout(500)
        pg.evaluate("document.fonts.ready");pg.screenshot(path=str(Wk/f'{k}.png'))
def run(c):subprocess.run(c,check=True)
def card(k,d):
    run(['ffmpeg','-y','-loglevel','error','-loop','1','-framerate','30','-t',str(d),'-i',str(Wk/f'{k}.png'),'-f','lavfi','-t',str(d),'-i','anullsrc=r=48000:cl=stereo',
         '-vf',f'fade=t=in:st=0:d=0.4,fade=t=out:st={d-0.4}:d=0.4,format=yuv420p','-af',f'afade=t=out:st={d-0.3}:d=0.3','-c:v','libx264','-preset','veryfast','-crf','21','-r','30','-c:a','aac','-ar','48000','-ac','2','-shortest',str(Wk/f'{k}.mp4')])
def ep(n):
    if (Wk/f'e{n:02d}.mp4').exists():return
    f=R/f'bolum{n:02d}'/f'bolum{n:02d}.mp4'
    fc="[0:v]split[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=40:5,eq=brightness=-0.25[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,format=yuv420p[v]"
    run(['ffmpeg','-y','-loglevel','error','-i',str(f),'-filter_complex',fc,'-map','[v]','-map','0:a','-c:v','libx264','-preset','veryfast','-crf','21','-r','30','-c:a','aac','-ar','48000','-ac','2',str(Wk/f'e{n:02d}.mp4')])
seq=[('intro',5)];card('intro',5)
for n in range(1,14):
    ep(n);seq.append((f'e{n:02d}',None))
    if n<13:card(f'k{n:02d}',3);seq.append((f'k{n:02d}',3))
card('outro',7);seq.append(('outro',7))
(Wk/'list.txt').write_text(''.join(f"file '{k}.mp4'\n" for k,_ in seq))
run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',str(Wk/'list.txt'),'-c','copy','-movflags','+faststart',str(H/'altay_ilk13gun_ozet.mp4')])
# bolum zamanlari
t=0;ch=[]
def dur(k):return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(Wk/f'{k}.mp4')]))
for k,_ in seq:
    if k=='intro':ch.append((0,'Giriş: Altay kimdir?'))
    elif k.startswith('e'):ch.append((t,f"Gün {int(k[1:])} – {T[int(k[1:])]}"))
    elif k=='outro':ch.append((t,'Gün 14: Sıra sende, A mı B mi?'))
    t+=dur(k)
def f(s):s=int(s);return f"{s//60:02d}:{s%60:02d}"
(H/'bolumler.txt').write_text('\n'.join(f"{f(a)} {b}" for a,b in ch));print(f(t));print((H/'bolumler.txt').read_text())
