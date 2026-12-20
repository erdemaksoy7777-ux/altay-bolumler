"""Haftalik ozet GUN 17-23 (20.12.2026). Depo kokunde: python3 ozet_hafta_2026-12-20/ozet.py
Her bolumden kanca + sorudan onceki doruk parcasi. Sahne kesmesi kuyruga denk gelirse son kare dondurulur (yeni sahne yanip sonmez)."""
import json, re, subprocess
O='ozet_hafta_2026-12-20/'; T=.25; P=.05
SEG=[(17,[('h1','h2'),('r','r')]),(18,[('h1','h2'),('m','m')]),(19,[('h1','h2'),('m','m')]),(20,[('h1','h2'),('n','n')]),
     (21,[('h1','h1'),('s','r')]),(22,[('h1','h2'),('r','r')]),(23,[('h1','h2'),('r','r')])]
ins=['-i',O+'giris.png','-ss','20.6','-t','2.2','-i','bolum22/ses_mix.wav']; fl=[]
fl.append("[0:v]scale=1080:1920,zoompan=z='1+0.0015*on':d=66:s=1080x1920:fps=30,setsar=1[v0];[1:a]aresample=48000,afade=t=in:d=0.05,afade=t=out:st=2.0:d=0.2,apad=whole_dur=2.2,atrim=0:2.2[a0]")
idx,n,t0,log=2,1,2.2,[]
for ep,parts in SEG:
    z=json.load(open(f'bolum{ep}/parca_zaman.json'))
    cut=json.loads(re.sub(r'^window\.B16=|;\s*$','',open(f'kaynak/b{ep}.js').read().strip()))['cut']
    ins+=['-i',f'bolum{ep}/bolum{ep}.mp4']; vi=idx
    if ep==19: ins+=['-i',O+'b19_yazi.mp4']; vi=idx+1  # ekran yazisi ozete uyarlanmis goruntu
    k=len(parts); fl.append(f"[{vi}:v]split={k}"+''.join(f'[sv{n+i}]' for i in range(k))+f";[{idx}:a]asplit={k}"+''.join(f'[sa{n+i}]' for i in range(k)))
    for x,y in parts:
        a,b=max(0,z[x][0]-P),z[y][1]+T
        d=round((b-a)*30)/30; b=a+d
        vs=max([a]+[c for c in cut if a<c<a+.3])
        if (ep,x)==(21,'s'): vs=5.34  # onceki cumlenin altyazisi ('oldu.') gorunmesin
        ve=min([b]+[c for c in cut if b-T-.1<c<b])
        fl.append(f"[sv{n}]trim={vs-.005 if vs else 0:.3f}:{ve-.005:.3f},setpts=PTS-STARTPTS,fps=30,tpad=start_mode=clone:start_duration={vs-a:.3f}:stop_mode=clone:stop_duration=1,trim=end_frame={round(d*30)},setpts=PTS-STARTPTS,setsar=1[v{n}];"
                  f"[sa{n}]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.03,afade=t=out:st={d-0.12:.3f}:d=0.12[a{n}]")
        log.append({'gun':ep,'parca':x+'-'+y,'bas':round(t0,3),'son':round(t0+d,3),'kaynak':[round(a,3),round(b,3)],'goruntu':[vs,ve]}); t0+=d; n+=1
    idx=vi+1
ins+=['-i',O+'cikis.png','-ss','20.6','-t','2.2','-i','bolum22/ses_mix.wav']
fl.append(f"[{idx}:v]scale=1080:1920,zoompan=z='1+0.0015*on':d=96:s=1080x1920:fps=30,setsar=1[v{n}];[{idx+1}:a]aresample=48000,atrim=0:2.0,asplit[ca][cb];[ca][cb]acrossfade=d=0.5,afade=t=in:d=0.03,afade=t=out:st=2.5:d=0.7,apad=whole_dur=3.2,atrim=0:3.2[a{n}]")
log.append({'gun':'cikis','bas':round(t0,3),'son':round(t0+3.2,3)}); n+=1
fl.append(''.join(f'[v{i}][a{i}]' for i in range(n))+f'concat=n={n}:v=1:a=1[v][a];[a]loudnorm=I=-14:TP=-1.5:LRA=9[an]')
json.dump(log,open(O+'zaman.json','w'),indent=0)
subprocess.run(['ffmpeg','-y','-loglevel','error',*ins,'-filter_complex',';'.join(fl),'-map','[v]','-map','[an]','-t',f'{t0+3.2:.3f}',
 '-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',O+'ozet_hafta.mp4'],check=True)
print(t0+3.2)
