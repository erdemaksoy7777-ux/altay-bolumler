"""Ara icerik 29.12 (gercek tarih bilgisi: Cengiz Han'in muhafiz birligi 150 kisiden 10 bine; Gizli Tarih §191, §224-226). kaynak/scene33.html'den sahne.html uretir. python3 gen.py"""
import pathlib
H=pathlib.Path(__file__).resolve().parent; s=(H/'../../kaynak/scene33.html').resolve().read_text()
assert '<script src="b33.js"></script>' in s
s=s.replace('<script src="b33.js"></script>','<script src="veri.js"></script>')
i=s.index('let T13=0;'); s=s[:i]+(H/'yeni.js').read_text()+'\nsetup(window.B16);window.draw=draw;window.cv=cv;window.READY=true;\n</script></body></html>\n'
(H/'sahne.html').write_text(s)
