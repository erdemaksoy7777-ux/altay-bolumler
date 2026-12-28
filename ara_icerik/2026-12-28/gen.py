"""Ara icerik 28.12 ("Sen olsan?" ikilem: dusman atesleri, bu gece ne yapardin?). kaynak/scene32.html'den sahne.html uretir. python3 gen.py"""
import pathlib
H=pathlib.Path(__file__).resolve().parent; s=(H/'../../kaynak/scene32.html').resolve().read_text()
assert '<script src="b32.js"></script>' in s
s=s.replace('<script src="b32.js"></script>','<script src="veri.js"></script>')
i=s.index('let T13=0;'); s=s[:i]+(H/'yeni.js').read_text()+'\nsetup(window.B16);window.draw=draw;window.cv=cv;window.READY=true;\n</script></body></html>\n'
(H/'sahne.html').write_text(s)
