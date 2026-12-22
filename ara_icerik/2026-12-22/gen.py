"""Ara icerik 22.12 (gercek tarih bilgisi: 1206 kurultayi). kaynak/scene26.html'den sahne.html uretir. python3 gen.py"""
import pathlib
H=pathlib.Path(__file__).resolve().parent; s=(H/'../../kaynak/scene26.html').resolve().read_text()
s=s.replace('<script src="b26.js"></script>','<script src="veri.js"></script>')
i=s.index('let T13=0;'); s=s[:i]+(H/'yeni.js').read_text()+'\nsetup(window.B16);window.draw=draw;window.cv=cv;window.READY=true;\n</script></body></html>\n'
(H/'sahne.html').write_text(s)
