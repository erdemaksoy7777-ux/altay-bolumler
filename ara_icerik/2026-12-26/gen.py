"""Ara icerik 26.12 (karakter karti: Altay, GÜN 30 = yari yol). kaynak/scene30.html'den sahne.html uretir. python3 gen.py"""
import pathlib
H=pathlib.Path(__file__).resolve().parent; s=(H/'../../kaynak/scene30.html').resolve().read_text()
s=s.replace('<script src="b30.js"></script>','<script src="veri.js"></script>')
i=s.index('let T13=0;'); s=s[:i]+(H/'yeni.js').read_text()+'\nsetup(window.B16);window.draw=draw;window.cv=cv;window.READY=true;\n</script></body></html>\n'
(H/'sahne.html').write_text(s)
