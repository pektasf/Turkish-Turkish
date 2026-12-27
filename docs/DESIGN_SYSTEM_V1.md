# Türkçe Akademi — Görsel Sistem ve Bilgi Mimarisi v1

**Tarih:** 2026-12-27  
**Durum:** İlk tasarım dilimi; uygulama öncesi karar kaydı  
**İlgili ürün planı:** [PROJECT_EXECUTION_PLAN.md](PROJECT_EXECUTION_PLAN.md)

## 1. Mevcut tasarım denetimi

Kod incelemesinde görülen mevcut temel:

- Renkler: lacivert `#10253f`, krem `#f7f3eb`, safran `#e7a928`, kiremit `#c9674b`, zeytin `#718064`, mürdüm `#746178`.
- Yazı karakterleri: başlıklarda Fraunces, gövde metninde DM Sans.
- Ana sayfa sıcak, editoryal ve illüstratif bir görünüm taşıyor.
- Global stil dosyası yaklaşık 116 KB; farklı sayfalara ait kurallar tek dosyada ve çok sayıda yinelenen responsive blokta tutuluyor.
- Ziyaretçi navigasyonunda şu an Dersler, Müfredat, Notlar ve Soru-cevap öne çıkıyor; üyelik, kurs kataloğu, topluluk ve konuşma kulübü için belirgin ürün girişleri yok.
- Kurs sayfası ve öğrenme alanı birbirinden ayrı ürün gibi görünüyor; kullanıcı için ücretsiz deneme → abonelik → kurs/etkinlik ilişkisi görsel olarak kurulmamış.

Bu denetim görsel kalite puanı değil; kaynak kodu ve bilgi mimarisinden çıkan başlangıç bulgularıdır. Canlı ekranın görsel kontrolü, önizleme kurulunca yapılacaktır.

## 2. Tasarım yönü

Yön: **çağdaş, güvenilir, uluslararası ve sıcak bir dijital akademi**. Mevcut kültürel sıcaklığı korurken kâğıt/rozet/çok renkli süslemeyi azalt; gerçek ders, kurs ve konuşma deneyimini daha görünür kıl.

### Önerilen ilk palet

| Token | İlk değer | Kullanım |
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

Renk kullanımında tek eylem rengi ve sınırlı vurgu tercih edilecek. A1–C1 rozetleri ve hata/başarı durumları renk dışında metin veya ikonla da ayırt edilecek. Metin kontrastı ve renk körlüğü erişilebilirliği gerçek ekranlarda kontrol edilecek; gerekli değerler revize edilecek.

### Tipografi ve bileşen yaklaşımı

- Gövde metni okunaklı sans-serif kalacak; mevcut DM Sans önce doğrulanacak.
- Fraunces yalnızca büyük editoryal başlık ve birkaç marka anında kullanılacak; uzun açıklama ve uygulama arayüzünde kullanılmayacak.
- Renk, yazı ölçeği, boşluk, köşe, gölge, durum ve katman tokenları tek yerde tanımlanacak.
- Kartlar, butonlar, etiketler, formlar ve navigasyon tekil varyant sözleşmeleriyle tutarlı hale getirilecek.
- Ders/üyelik ekranı dekoratif illüstrasyondan önce gerçek ürün örneğini ve öğrenme değerini göstermeli.

## 3. Bilgi mimarisi

### Ziyaretçi

- **Dersler:** öğrenme rotaları ve kurs kataloğu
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

### İlk görsel dilim

- Ana site kabuğu: logo, ziyaretçi/üye navigasyonu, mobil menü, footer
- Ana sayfa
- Kurs kataloğu ve kurs kartları
- Üyelik planı sayfası için yapısal yer
- Öğrenme alanı ve öğrenci panelinin ortak görsel kuralları

### Sonraki dilim

- Topluluk akışı, sınıf/üyelik alanları, moderasyon durumları
- Konuşma kulübü keşif, takvim ve etkinlik detayları
- Kurs satın alma, üyelik checkout, iptal ve faturalama ekranları

İşlevi henüz hazır olmayan sayfalar önizleme/planlandı durumunda kalır; gerçek işlem varmış gibi etkileşim vermemeli.

## 5. Uygulama ve doğrulama sırası

1. Tokenları ve bileşen temelini kur; mevcut stilleri aynı anda baştan yazma.
2. Önce site kabuğu ve navigasyonu yeni ürün mimarisine uyarla.
3. Ana sayfa ve kurs kataloğunu bir uçtan uca akış olarak güncelle.
4. Öğrenme alanını yeni sistemle uyumlu hale getir; mevcut ders davranışını koru.
5. Sonra üyelik/topluluk/kulüp sayfalarını kendi işlev fazlarıyla ekle.
6. Her dilimde 320, 390, 768, 1440 ve geniş masaüstü ekranlarını; klavye, focus, kontrast ve reduced-motion davranışını kontrol et.

## 6. Tasarım kabul ölçütleri

- İlk ekranda platformun ne öğrettiği ve ücretsiz başlangıcın nasıl yapılacağı anlaşılır.
- Üyelik ile tekil kursun ve konuşma kulübünün farkı satın alma öncesinde anlaşılır.
- Kullanıcı, çalışan özellik ile pilot/hazırlık durumunu karıştırmaz.
- Mobil ve masaüstünde yatay taşma, kesilen CTA veya erişilemeyen navigasyon bulunmaz.
- Birincil eylemler renk, metin ve focus göstergesiyle ayırt edilir.
- Öğrenme ekranlarında dekorasyon içerik, okunabilirlik ve tamamlanma akışını gölgelemez.
