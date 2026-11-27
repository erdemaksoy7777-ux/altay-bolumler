# Altay projesi – kalıcı notlar (yeni bir oturum bunu okuyarak devam eder)

## Amaç
1206'da yeni bir beylik kurup 60 günde imparatorluğa çıkaran Altay karakteriyle günlük YouTube Shorts + Instagram Reels serisi. Kullanıcı Türkçe konuşur, çıktılar Türkçe. İzleyici A/B oyu yorumla verir, kazanan seçenek ertesi bölümü belirler.

## Hesaplar
- YouTube: i60536479@gmail.com, Windsor hesap id 129064
- Instagram: 0danimptorluk, Windsor hesap id 17841450896670598
- GitHub: erdemaksoy7777-ux/altay-bolumler (public; video barındırma + kaynaklar + DURUM.md)
- Hikâye planı (Claude Docs): https://claude.ai/artifact/CUAMtfT3HAK2kEenfSwcNQ (doc id 5cdf601e-bb90-407a-992c-49fec350fe45)

## Kararlar
- Bölüm 1 (46 sn) yayınlandı (YouTube'a kullanıcı elle, Instagram'a ben; medya id 17998742472100586) ve olduğu gibi kalacak.
- Bölüm 2'den itibaren 30-35 sn, ilk 3 sn'de kriz/seçim, oyun kuralı ~10. sn, A/B sonda.
- Oylama sadece yorumla (YouTube + Instagram). Yerleşik anket kullanılmıyor (Instagram'da sonucu okuyamama riski).
- NÜFUS = YouTube abone + Instagram takipçi, HAZİNE = toplam beğeni (1 beğeni = 1 altın). Başlangıç 0.
- Ses: Speko / Cartesia "Emre" (voice 39f753ef-b0eb-41cd-aa53-2f3c284f948f, sonic-3.5). ElevenLabs ücretli, kullanılmıyor.
- Video üretimi: kaynak/scene.html + render.py (Playwright + ffmpeg), seslendirme sonrası kelime zamanlarıyla eşleme.
- YouTube: Windsor upload_video, özel + publish_at 19:00 (Europe/Istanbul). Telefon doğrulaması sonrası hız sınırı hatası çözülmüş olabilir (yarın test).
- Instagram: Windsor create_video_post, akşam 19:00 görevi yayınlar ve ilk yorumu yazar.
- Videoyu silme eylemi YouTube'da yok; asla silme, kullanıcıya sor.

## Zamanlanmış görevler
- "Altay günlük bölüm hazırlığı" (trig_011jJgsLkJ6uSQaKjCemkM8B): her gün ~09:41, oyları sayar, bölümü üretir, YouTube'a zamanlar.
- "Altay Instagram akşam yayını" (trig_013oPntH4qHL8iQHEtGTnz6K): her gün ~19:00.
- Toplantı hatırlatıcısı: 5 Aralık 2026 10:00 (Türkiye saati). O gün Bölüm 1-7 raporu hazırlanır ve şu karar sorulur: Altay 60 bölümde mi kalsın, sezon mu eklensin, 60 Sol (Mars kolonisi) serisine mi geçilsin.

## Fikir: 60 Sol – Mars'ta ilk koloni
Ayrı YouTube kanalı ve Instagram hesabı önerildi (kullanıcı henüz açmadı). Sayaçlar: oksijen, su, enerji, moral, mürettebat. Altay'ın ilk haftası sonuçlarına bakıp başlanacak.

## Bilinen kısıtlar
- YouTube'da yorum yazma eylemi yok (yalnızca yanıt). Küçük resim API ile ayarlanamaz.
- Bu bölgeden Drive bağlantısı çalışmaz; videolar GitHub raw bağlantısıyla yüklenir.
- Instagram anket sonucunu okuyabildiğimizden emin değiliz.
