import os, sys, base64, subprocess, pathlib
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
FPS, DUR = 30, float(os.environ.get('DURV','46.4'))
mode = sys.argv[1]

def open_page(p):
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1080, 'height': 1920}, device_scale_factor=1)
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.goto('file://' + str(HERE / os.environ.get('SCENE','scene.html')) + os.environ.get('Q',''))
    pg.wait_for_function('window.READY===true')
    return b, pg, errs

with sync_playwright() as p:
    b, pg, errs = open_page(p)
    if mode == 'stills':
        outdir = pathlib.Path(os.environ.get('STILLS', HERE / 'stills')); outdir.mkdir(exist_ok=True)
        for ts in sys.argv[2:]:
            t = float(ts)
            data = pg.evaluate("(t)=>{draw(t);return cv.toDataURL('image/png').slice(22)}", t)
            (outdir / f'f_{t:05.2f}.png').write_bytes(base64.b64decode(data))
        print('errors:', errs[:5])
    elif mode == 'video':
        out = sys.argv[2]
        n = int(FPS * DUR)
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                               '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out],
                              stdin=subprocess.PIPE)
        for i in range(n):
            data = pg.evaluate("(t)=>{draw(t);return cv.toDataURL('image/jpeg',0.94).slice(23)}", i / FPS)
            ff.stdin.write(base64.b64decode(data))
        ff.stdin.close(); ff.wait()
        print('frames', n, 'errors:', errs[:5])
    b.close()
