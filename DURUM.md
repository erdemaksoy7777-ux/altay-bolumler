# Altay – proje durumu (her gün güncellenir)

- Son hazırlanan bölüm: 2 (28.11.2026; 19:00 yayını için). Bölüm 1: Instagram medya id 17998742472100586, YouTube video id 8PVLImXc_W0 (kullanıcı elle yükledi)
- Bölüm 1 oyu: A = kafile yürüsün, B = yavruyu bekleyelim. Sonuç: A 0 - B 0 (yalnızca kanal sahibinin soru yorumları vardı, sayılmadı) → kural gereği A
- BEKLEYEN OYLAMA (Bölüm 2): A = atlılarla geri dönüp yavruyu kurtaralım, B = kampı koruyalım
- Sayaçlar (28.11 sabah): NÜFUS 0 (YT 0 + IG 0), HAZİNE 1 (IG 1 beğeni; YouTube beğeni verisi Windsor'da henüz boş döndü, 0 sayıldı)
- Hikâye durumu: kafile yürüdü; yavru at geride kaldı, peşinde kurt sürüsü; anası kampta; karanlıkta bilinmeyen bir atlı (kırmızı gözlü siluet) izliyor
- Bölüm 3 notu (plan: Geçit): önce Bölüm 2 oyunu işle; plan kancası "Erzağımız üç güne yetiyor, geçit ise yedi gün.", bitiş "Geçidin ortasında biri bizi bekliyordu." 
- Durum tablosu: NÜFUS = YouTube abone + Instagram takipçi; HAZİNE = toplam beğeni (1 beğeni = 1 altın); Halk güveni, Erzak, Asker, İtibar, Hain şüphesi başlangıç 50/50/0/0/0 gibi hikâyeye göre tutulur
- Kanallar: YouTube (Windsor hesap 129064), Instagram 0danimptorluk (Windsor hesap 17841450896670598)

## Öğrenilen dersler
- Bölüm 1 (46 sn) YouTube analizi: izleyicilerin %83'ü ilk 3 sn'de kaydı, ortalama izlenme 12-13 sn (%27), 173 Shorts görüntülemesi, etkileşim 0. Oyun kuralı 15. sn'de, A/B çağrısı 31. sn'den sonra geldiği için çoğu izleyici çağrıyı duymadı.
- Bölüm 2'den itibaren: 30-35 sn, 75-90 kelime, ilk 3 sn'de kriz/seçim sorusu, oyun kuralı ~10. sn, A/B oylaması sonda. Bölüm 1 olduğu gibi kalır.
- YouTube'da yorum yazma eylemi yok (yalnızca yanıt). Instagram'da ilk yorum otomatik yazılır.
- Yayınlanacak videonun küçük resmi API ile değiştirilemez.
- Kanal sahibinin kendi yorumları oy sayılmaz.
- Bölüm 2: 31 sn, ses 27,9 sn (speed 0.95, ~70 kelime). Sahne dosyası kaynak/scene02.html; render: SCENE=scene02.html DURV=31.0 python3 render.py video çıktı.mp4
- Transkript için uzun imzalı bağlantıyı elle kopyalama; ses.wav'ı depoya push edip raw bağlantısını kullan.
- Ses seviyesi: tek geçiş loudnorm -17 LUFS veriyor; sıkıştırma + iki geçiş loudnorm + hafif kazanç/limiter ile -14'e yaklaş.
- Windsor deneme planı yalnızca son 30 günün verisini okur; daha eski tarih aralığı isteme.
