# Türkçe Akademi — Görsel Sistem ve Bilgi Mimarisi v1

**Tarih:** 2026-12-27  
**Durum:** İlk tasarım dilimi uygulandı; ekran sistemi aşamalı geliştiriliyor  
**İlgili ürün planı:** [PROJECT_EXECUTION_PLAN.md](PROJECT_EXECUTION_PLAN.md)
**Pazar/ürün kanıtı:** [MARKET_RESEARCH_AND_PRODUCT_BLUEPRINT.md](MARKET_RESEARCH_AND_PRODUCT_BLUEPRINT.md)

## 1. Mevcut tasarım denetimi

Kod incelemesinde görülen mevcut temel:

- Renkler: lacivert `#10253f`, krem `#f7f3eb`, safran `#e7a928`, kiremit `#c9674b`, zeytin `#718064`, mürdüm `#746178`.
- Yazı karakterleri: başlıklarda Fraunces, gövde metninde DM Sans.
- Ana sayfa sıcak, editoryal ve illüstratif bir görünüm taşıyor.
- Global stil dosyası yaklaşık 116 KB; farklı sayfalara ait kurallar tek dosyada ve çok sayıda yinelenen responsive blokta tutuluyor.
- Ziyaretçi navigasyonunda ürün girişleri artık Kurslar, Üyelik, Topluluk ve Seviye testi olarak sıralandı; Notlar, Müfredat ve Soru-cevap footer’da bulunuyor.
- Üyelik ve topluluk sayfaları yeni tokenlarla oluşturuldu ve kamu rotalarına bağlandı. Satın alma, canlı akış ve kulüp kaydı henüz mevcut değil; ekranlar bunları açıkça önizleme olarak işaretliyor.
- Renk tokenları `client/src/styles/tokens.css` içine alındı. Büyük global stil dosyasında eski kuralların bir kısmı geriye dönük uyumluluk için tutuluyor; bu nedenle renk dönüşümü henüz tamamlanmış sayılmaz.
- Kurs sayfası ve öğrenme alanı birbirinden ayrı ürün gibi görünüyor; ücretsiz deneme → abonelik → kurs/etkinlik ilişkisi ürün ekranlarında kademeli olarak kuruluyor.

Bu denetim görsel kalite puanı değil; kaynak kodu ve bilgi mimarisinden çıkan başlangıç bulgularıdır. Canlı ekranın görsel kontrolü, önizleme kurulunca yapılacaktır.

## 2. Tasarım yönü

Yön: **çağdaş, güvenilir, uluslararası ve sıcak bir dijital akademi**. Mevcut kültürel sıcaklığı korurken kâğıt/rozet/çok renkli süslemeyi azalt; gerçek ders, kurs ve konuşma deneyimini daha görünür kıl.

### Uygulanan ilk palet

| Token | Değer | Kullanım |
|---|---|---|
| `--color-ink` | `#1B2733` | Ana metin |
| `--color-primary` | `#17324D` | Başlıklar, ana marka alanı |
| `--color-action` | `#0B6F6A` | Birincil eylemler ve seçili durum |
| `--color-action-hover` | `#075A56` | Eylem hover/focus |
| `--color-accent` | `#D99A25` | Küçük vurgu, rozet, ikon |
| `--color-canvas` | `#F5F6F3` | Genel sayfa zemini |
| `--color-surface` | `#FFFFFF` | Kart ve içerik yüzeyi |
| `--color-muted` | `#63717C` | İkincil metin |
| `--color-line` | `#DEE4E7` | Kenarlık ve ayırıcı |

Palet bir ilk uygulamadır; kontrast ve gerçek ekran ölçümleri doğrulama sırasında kontrol edilecek. Metin kontrastı ve renk körlüğü erişilebilirliği gerçek ekranlarda kontrol edilecek; gerekli değerler revize edilecek.

### Tipografi ve bileşen yaklaşımı

- Gövde metni okunaklı sans-serif kalacak; mevcut DM Sans önce doğrulanacak.
- Fraunces yalnızca büyük editoryal başlık ve birkaç marka anında kullanılacak; uzun açıklama ve uygulama arayüzünde kullanılmayacak.
- Renk, yazı ölçeği, boşluk, köşe, gölge, durum ve katman tokenları tek yerde tanımlanacak.
- Kartlar, butonlar, etiketler, formlar ve navigasyon tekil varyant sözleşmeleriyle tutarlı hale getirilecek.
- Ders/üyelik ekranı dekoratif illüstrasyondan önce gerçek ürün örneğini ve öğrenme değerini göstermeli.

## 3. Bilgi mimarisi

### Ziyaretçi

- **Kurslar:** öğrenme rotaları ve kurs kataloğu
- **Üyelik:** plan kapsamı, kimlere uygun olduğu, kulüp/topluluk erişimi, koşullar
- **Topluluk:** nasıl çalıştığı, güvenlik/moderasyon ve örnek alanlar
- **Seviye testi:** ücretsiz başlangıç önerisi
- **Birincil CTA:** ücretsiz denemeye başla

Notlar ve SSS footer veya ikincil navigasyonda tutulabilir. Ana navigasyon, marka anlatısından çok ürünün ana kararlarını göstermeli.

### Üye

- **Öğren**
- **Topluluk**
- **Konuşma kulüpleri**
- **Kurslar**
- **İlerlemem**

Üyelik erişimi, kurs satın alımı ve etkinlik katılımı kullanıcıya farklı haklar olarak anlaşılır gösterilmeli.

### Ana sayfa sırası

1. Kısa değer önerisi ve ücretsiz deneme CTA’sı
2. Gerçek ders ekranı/örnek etkinlik
3. Ücretsiz denemede nelerin bulunduğu
4. Üyeliğin sağladığı ek öğrenme ve topluluk değeri
5. Kurs ve konuşma kulübü örnekleri
6. Öğrenme rotası ve beceri yaklaşımı
7. Güven, SSS ve son CTA

Üyelik satın alınabilir olana kadar fiyat ve checkout gösterilmez; kartlarda “hazırlanıyor” veya “pilot” durumu açıkça belirtilir.

## 4. Sayfa kapsamı

### Uygulanan ilk görsel dilim

- Semantik renk tokenları ve focus görünürlüğü
- Ücretsiz deneme → üyelik → tekil kursu ayıran üyelik sayfası
- Topluluk ve konuşma kulübü önizleme sayfası
- Ürün odaklı ziyaretçi navigasyonu ve footer bağlantıları
- Yeni kamu rotalarının uygulama ve E2E route manifestine eklenmesi

### Sonraki dilim

- Ana sayfa ve kurs kataloğunun aynı dönüşüm akışı içinde görsel yenilenmesi
- Öğrenme alanı ve öğrenci panelinin ortak görsel kurallara taşınması
- Topluluk akışı, sınıf/üyelik alanları ve moderasyon ekranları
- Konuşma kulübü keşif, takvim ve etkinlik detayları
- Kurs satın alma, üyelik checkout, iptal ve faturalama ekranları

İşlevi henüz hazır olmayan sayfalar önizleme/planlandı durumunda kalır; gerçek işlem varmış gibi etkileşim vermemeli.

## 5. Uygulama ve doğrulama sırası

1. Tokenları ve bileşen temelini kur; mevcut stilleri aynı anda baştan yazma.
2. Site kabuğu ve navigasyonu yeni ürün mimarisine uyarla.
3. Üyelik/topluluk önizlemesini route manifestiyle bağla.
4. Ana sayfa ve kurs kataloğunu bir uçtan uca akış olarak güncelle.
5. Öğrenme alanını yeni sistemle uyumlu hale getir; mevcut ders davranışını koru.
6. Her dilimde 320, 390, 768, 1440 ve geniş masaüstü ekranlarını; klavye, focus, kontrast ve reduced-motion davranışını kontrol et.

## 6. Tasarım kabul ölçütleri

- İlk ekranda platformun ne öğrettiği ve ücretsiz başlangıcın nasıl yapılacağı anlaşılır.
- Üyelik ile tekil kursun ve konuşma kulübünün farkı satın alma öncesinde anlaşılır.
- Kullanıcı, çalışan özellik ile pilot/hazırlık durumunu karıştırmaz.
- Mobil ve masaüstünde yatay taşma, kesilen CTA veya erişilemeyen navigasyon bulunmaz.
- Birincil eylemler renk, metin ve focus göstergesiyle ayırt edilir.
- Öğrenme ekranlarında dekorasyon içerik, okunabilirlik ve tamamlanma akışını gölgelemez.

## 7. Pazar araştırmasından gelen güncellemeler

- Landing sayfası, tek ücretsiz CTA ve gerçek bir örnek dersle başlar; kurs, üyelik, küçük grup kulübü ve özel ders ayrımını ürün akışında gösterir.
- Seviye kataloğu A1–C1'i “yapabilirim” hedefleriyle açıklar. Ücretli içerik yayınlanıp incelenmeden satın alınabilir gibi gösterilmez.
- Üyelik ve kurs ekranları ödeme modelini ve neyin dahil olduğunu anlatır. Fiyat, yenileme, iptal ve iade koşulu belirlenmeden ödeme fiyatı veya satın alma düğmesi gösterilmez.
- Konuşma kulübü kartı seviye, konu, süre, host, kontenjan ve katılım biçimi gibi bilgileri tasarımda yer tutucu olarak tanımlar; gerçek takvim yoksa tarih üretmez.
- Öğretmenli hizmet, ayrı bir ürün olarak tanıtılır; öğretmenin haftalık kapasitesi ve iptal koşulları netleşmeden sınırsız ders vaadi verilmez.
- Pazar odağı yabancı öğrenci olduğundan arayüz dilinin İngilizce destekli tasarlanması gerekir. Türkçe metin, örnek ve öğrenme görevleri görsel olarak kolay ayırt edilmeli.
- Dribbble konseptlerinden hiyerarşi, modüler bölümleme ve ürün gösterimi için ilham alınır; tasarım varlıkları, özgün kompozisyon ve olmayan sosyal kanıt alınmaz.

Bu ilk uygulama içerik/ürün modeli görünürlüğünü artırır; WCAG 2.2 AA uygunluğu, gerçek mobil cihazlarda ekran okuyucu ve klavye deneyimi ayrıca doğrulanmalıdır.
