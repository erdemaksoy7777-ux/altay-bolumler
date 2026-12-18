"""B16-21 'kacirdigin 6 gun' ozeti: her bolumun kanca + merak cumleleri. python3 kaynak/ozet1621.py (depo kokunde)"""
import subprocess
T=.25  # ses bitiminden sonra kuyruk
SEG=[(16,[(0,3.31),(10.44,12.23)]),(17,[(0,3.09),(6.18,9.31)]),(18,[(0,2.83),(9.7,13.23)]),
     (19,[(0,2.55),(7.92,10.83)]),(20,[(0,5.58),(9.13,11.53)]),(21,[(0,2.0),(5.19,9.31)])]
ins=[];fl=[];k=0
O='ozet_b16_21/'
ins+=['-i',O+'giris.png']; ins+=['-ss','20.6','-t','2.4','-i','bolum22/ses_mix.wav']
fl.append("[0:v]scale=1080:1920,zoompan=z='1+0.0015*on':d=72:s=1080x1920:fps=30,setsar=1[v0];[1:a]aresample=48000,afade=t=in:d=0.05,afade=t=out:st=2.2:d=0.2[a0]")
idx=2;n=1
for ep,parts in SEG:
    ins+=['-i',f'bolum{ep}/bolum{ep}.mp4']
    for a,b in parts:
        b2=b+T;d=b2-a
        fl.append(f"[{idx}:v]trim={a}:{b2},setpts=PTS-STARTPTS,fps=30,setsar=1[v{n}];[{idx}:a]atrim={a}:{b2},asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.04,afade=t=out:st={d-0.12:.2f}:d=0.12[a{n}]")
        n+=1
    idx+=1
ins+=['-i',O+'cikis.png']; ins+=['-ss','20.6','-t','2.2','-i','bolum22/ses_mix.wav']
fl.append(f"[{idx}:v]scale=1080:1920,zoompan=z='1+0.0015*on':d=96:s=1080x1920:fps=30,setsar=1[v{n}];[{idx+1}:a]aresample=48000,apad=whole_dur=3.2,afade=t=out:st=2.6:d=0.6[a{n}]")
n+=1
fl.append(''.join(f'[v{i}][a{i}]' for i in range(n))+f'concat=n={n}:v=1:a=1[v][a];[a]loudnorm=I=-14:TP=-1.5:LRA=9[an]')
subprocess.run(['ffmpeg','-y','-loglevel','error',*ins,'-filter_complex',';'.join(fl),'-map','[v]','-map','[an]',
 '-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',O+'ozet_b16_21.mp4'],check=True)
