# Türkçe Akademi — Uçtan Uca Proje Planı

**Son gözden geçirme:** 2026-12-27  
**Ürün hedefi:** Türkçeyi yabancı öğrenenlere gerçek hayat bağlamında öğreten, ücretsiz öğrenme çekirdeği ve isteğe bağlı ücretli öğretmen desteği sunan platform.  
**Durum:** Başlangıç doğrulaması tamamlandı; ilk CI düzeltmesi PR #5’te.

## 1. Ürün kararı ve ilk hedef

İlk pazar varsayımı, Türkiye’de yaşayan ve İngilizce arayüz desteğiyle Türkçeye başlayan yetişkinlerdir. Bu varsayım pilotla doğrulanacak; farklı ana diller için arayüz ve içerik yatırımı kullanıcı verisine göre yapılacaktır.

Öğrenci önce ücretsiz bir dersi deneyebilmeli, başlangıç seviyesini görebilmeli, A1 öğrenme rotasında ilerlemeli ve ne öğrendiğini anlayabilmelidir. Ücretli hizmet, öğretmen zamanı ve kişisel geri bildirim gibi açıkça teslim edilebilen ek değer sunmalıdır.

### Ücretsiz çekirdek

- Örnek ders ve seviye ön değerlendirmesi
- Tamamlanmış A1 dersleri ve öğrenme notları
- Temel okuma, dinleme, konuşma ve yazma pratiği
- Hesaplı kullanıcılar için ilerleme, tekrar ve test geçmişi

### Ücretli destek

İlk ücretli pilot için bir hizmet seçilecek: öğretmen tarafından yazı/konuşma geri bildirimi, küçük grup dersi veya bire bir ders. Satış sayfası ve ödeme akışı, hizmet kapasitesi ve operasyonu hazır olmadan açılmayacak. Fiyat, pilot talebi ve maliyet ölçülmeden sabitlenmeyecek.

## 2. Doğrulanmış başlangıç durumu

- Depo herkese açık; varsayılan dal `main`; teknoloji React/Vite, Express/tRPC, Drizzle ve MySQL.
- Ana sayfa, müfredat, notlar, seviye testi, öğrenme alanı, öğrenci paneli, yazma ve konuşma pratikleri için uygulama kodu mevcut.
- Hesap, ders ilerlemesi, beceri kanıtı, tekrar kuyruğu, öğretmen geri bildirimi, topluluk ve ticaret için API/veri modeli temelleri bulunuyor.
- Gerçek checkout, ödeme/iade operasyonu, rezervasyon ve canlı ders hizmetlerinin tamamlanmış olduğu doğrulanmadı. Bunlar çalışan özellik gibi pazarlanmamalı.
- `main` dalındaki son commit 2026-12-19 tarihliydi. O committe CI’nin TypeScript, birim testleri ve build aşamaları geçiyor, Playwright’ta 3 eski beklenti kalıyordu.
- PR #5’te ders akışı ve navigasyon testleri mevcut arayüzle eşleştirildi. PR CI sonucu: TypeScript başarılı, 22 test dosyasında 73 test başarılı, build başarılı, 34 Playwright testi başarılı. PR henüz `main`e birleştirilmedi.

## 3. Aşamalar

### Aşama 0 — Başlangıç ve kalite kapısı

**Yapılacaklar**
- CI’yi yeşile getir ve uygulama davranışına dayalı test sözleşmelerini koru.
- Ana sayfa, dersler ve ücretsiz/ücretli hizmetlerdeki vaatleri gerçek işlevlerle karşılaştır.
- Ürün durumunu tek bir özellik envanterinde tut; eski ve çelişen TODO kayıtlarını bu plana bağla.

**Çıkış ölçütü**
- PR #5 CI’si başarılı; kullanıcıya sunulan her özellik çalışan, pilotta veya planlandı olarak doğru işaretli.

### Aşama 1 — Ürün gereksinimi ve kullanıcı akışı

**Yapılacaklar**
- İlk kullanıcı tipini ve hedefini pilot varsayımı olarak sabitle.
- Ziyaretçi, ücretsiz üye, öğretmen ve yönetici için sayfa/izin haritası çıkar.
- İlk oturumdan ilk ders tamamlamaya kadar akışı tanımla.
- Ücretsiz ve ücretli hizmetlerin farkını, başvuru/rezervasyon/iptal akışını yazılı hale getir.

**Çıkış ölçütü**
- Her ekranın kullanıcı amacı, ana eylemi, boş/hata durumu ve kabul kriteri belli.

### Aşama 2 — A1 içerik ve pedagojik kalite

**Yapılacaklar**
- 12 ünite planını gerçek ve tamamlanmış derslerle karşılaştır; yalnızca taslak olan üniteleri açıkça ayır.
- Her dersin hedef, açıklama, örnek, alıştırma, cevap anahtarı, dört beceri ve seviye uygunluğunu öğretmen/editör kontrolünden geçir.
- Doğal olmayan dil, belirsiz soru, yanlış cevap anahtarı ve seviye dışı görevleri düzelt.
- Metin ve seslerin özgünlük/lisans bilgisini kaynak kaydıyla tut.
- Açık uçlu konuşma ve yazmada otomatik sistemi kesin yeterlilik kararı veren araç gibi sunma.

**Çıkış ölçütü**
- A1 rotasında kullanıcıya açılan her ders içerik kalite kontrolünden geçmiş; eksik dersler gizli veya “hazırlanıyor” durumunda.

### Aşama 3 — Ücretsiz öğrenme MVP’si

**Yapılacaklar**
- Seviye testi → önerilen başlangıç → örnek ders → A1 rotası → pratik → ilerleme akışını bağla.
- Misafir kullanımı ile hesaplı kullanımın sınırını ve hesap açınca ilerleme aktarımını anlaşılır yap.
- İlerlemeyi yalnızca ünite tamamlandı olarak değil, beceri ve etkinlik kanıtlarıyla göster.
- “Devam et”, “Tekrar et” ve sonraki ders önerilerini gerçekten kaydedilmiş öğrenci durumuna bağla.
- Yazma taslağı ve konuşma kaydı deneyimindeki geçici/kalıcı saklama durumunu açıkça belirt.

**Çıkış ölçütü**
- Yeni öğrenci ilk derse takılmadan başlayabilir; hesabıyla ilerlemesini saklar; kaldığı yerden devam eder; hangi beceriyi çalışacağını görür.

### Aşama 4 — Ücretli hizmet pilotu

**Yapılacaklar**
- Önce tek ücretli hizmet seç ve öğretmen kapasitesini tanımla.
- Öğretmen atama, geri bildirim, takvim, rezervasyon, iptal/telafi ve destek süreçlerini tamamla.
- Ödeme sağlayıcısını, webhook/idempotency davranışını, fatura/iadeyi ve abonelik iptalini uçtan uca uygula.
- Plan/entitlement kayıtlarını gerçek ödeme durumuyla güvenli şekilde eşleştir.
- Öğrenci ve öğretmen verilerine rol bazlı erişim ve denetim kayıtları ekle.

**Çıkış ölçütü**
- Kullanıcı hizmeti satın alıp alabilir; öğretmen hizmeti sağlayabilir; başarısız ödeme, iptal, iade ve destek talepleri yönetilebilir.

### Aşama 5 — Pilot ve yayın hazırlığı

**Yapılacaklar**
- Davetli küçük kullanıcı grubu ile A1 akışını ve seçilen ücretli hizmeti dene.
- İçerik hataları, kullanıcı takıldığı noktalar, öğretmen iş yükü ve ödeme ilgisini kaydet.
- Gizlilik, kullanım koşulları, veri dışa aktarma/silme, yedekleme, hata izleme ve destek kanallarını gözden geçir.
- Üretim yayınından önce mobil, klavye erişimi, düşük bant genişliği ve tarayıcı desteğini doğrula.

**Çıkış ölçütü**
- Pilot sorunları kapatılmış; ürünün sınırları ve hizmet koşulları açık; yayın kararı ölçümlere dayanıyor.

### Aşama 6 — Kontrollü büyüme

- A2/B1 içeriklerini A1’de kullanılan kalite standardıyla genişlet.
- İlk hedef pazarda kullanıcıların seçtiği arayüz dilini ve öğrenme hedeflerini destekle.
- Davetli topluluğu ancak raporlama, engelleme, moderasyon ve audit akışları hazırsa aç.
- Kişiselleştirme ve AI geri bildirimini önce öğretmen denetimli, açıkça sınırlı bir yardımcı olarak dene.

## 4. Her geliştirme diliminin çalışma kuralı

1. Önce kabul ölçütünü ve etkilenen kullanıcı akışını yaz.
2. Mevcut davranışı ve dosyaları doğrula.
3. Küçük, tek amaçlı bir branch’te değişiklik yap.
4. İlgili testleri, typecheck’i ve build’i çalıştır; mobil/klavye akışını kontrol et.
5. PR açıklamasına değişenleri, kanıtı ve bilinen sınırlamaları yaz.
6. Kontroller geçmeden `main`e birleştirme ve yayınlama yapma.

## 5. İzlenecek ürün ölçüleri

- Seviye testine başlayan ve tamamlayanların oranı
- İlk derse başlayan ve ilk dersi tamamlayanların oranı
- İlk hafta geri dönen öğrenciler
- Ders ve beceri bazlı tamamlama/tekrar kullanımı
- Öğretmen geri bildirimi talebi ve teslim süresi
- Ücretsiz deneyimden ücretli hizmete ilgi ve dönüşüm
- İptal/iade ve destek talebi nedenleri

İlk pilotta hedef eşikleri kullanıcı verisi görülmeden kesinleştirilmeyecek.
