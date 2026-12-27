# Türkçe Akademi — Uçtan Uca Proje Planı

**Son gözden geçirme:** 2026-12-27  
**Ürün hedefi:** Ücretsiz denemeyle kullanıcı kazanan; abonelik, tekil kurs ve konuşma kulübü sunan Türkçe öğrenme platformu.  
**Durum:** Mevcut kaynakta 14 uygulama rotası, İngilizce ön yüz akışları, ücretsiz A1 öğrenme yolu, öğrenci/profil ekranları ve davetli sınıf topluluğu akışları bulunuyor. Ticari checkout ve açık kulüp rezervasyonu yok; A1 içerik editör onayı ve gerçek kullanıcı pilotu bekliyor. Güncel teknik sınırlar: [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md).

## 1. Ürün ve gelir modeli

Platform, yabancıların Türkçe öğrenirken düzenli pratik yapabildiği ve başkalarıyla kullanabildiği çevrim içi bir akademi/topluluk olacak.

İlk pazar varsayımı, Türkiye’de yaşayan ve İngilizce arayüz desteğiyle Türkçeye başlayan yetişkinlerdir. Bu varsayım davetli pilotta doğrulanacak; başka dil ve ülkelere açılma kullanıcı talebine göre planlanacak.

### Ücretsiz deneme

- Seviye ön değerlendirmesi
- Örnek ders ve açık öğrenme notları
- A1 rotasının belirli yayımlanmış dersleri
- Ücretsiz hesapla sınırlı ilerleme ve pratik

Ücretsiz deneyim, kullanıcıya öğrenme değerini göstermeli; ücretli ürünün tamamını bedelsiz vermek zorunda değil. Ücretsiz ve ücretli sınırı ürün içinde açıkça anlatılmalı.

### Ücretli abonelik

Abonelik, öğrenciye düzenli öğrenme değeri sunan ana ticari ürün olacak. İçerik ve kapasite hazır oldukça şunları içerebilir:

- Yayımlanmış seviyelerin tam öğrenme rotaları ve kurs içerikleri
- Beceri pratikleri, tekrar planı ve ilerleme görünümü
- Seviye veya hedefe göre topluluk alanları
- Düzenli konuşma kulüplerine plan dahilinde erişim veya belirli sayıda katılım
- Gerekirse öğretmen geri bildirimi için ayrı üst paket/eklenti

Aboneliğin kapsamı, kulüp kontenjanı, yenileme, iptal ve iade şartları satın alma öncesinde net görünmeli. Fiyatlar pilot ve maliyet bilgisi oluşmadan sabitlenmeyecek.

### Tekil kurs ve ek hizmet

- Üyelik dışında tek seferlik satın alınabilen tematik kurslar sunulabilir.
- Konuşma kulübü, bire bir ders veya yazı/konuşma geri bildirimi aboneliğe dahil edilebilir ya da ayrı satılabilir; pilotta hangi modelin anlaşıldığı ve sürdürülebildiği ölçülecek.
- Bir hizmet satışa açılmadan önce içeriği, eğitmen/kapasite planı, takvimi, ödeme, iptal ve destek süreci hazır olmalı.

## 2. Tasarım hedefi

Tasarım çalışması yalnızca renk değiştirmek olmayacak. Ürün hiyerarşisi ve sayfa yapısı da yeniden ele alınacak.

- Modern, güven veren, uluslararası kullanıcıya anlaşılır bir akademi görünümü.
- Ana sayfada net mesaj ve tek birincil eylem: ücretsiz denemeye başlamak.
- “Ücretsiz dene”, “Abonelik”, “Kurslar”, “Topluluk” ve “Konuşma kulübü” ayrımını kolay anlaşılır bilgi mimarisiyle sunmak.
- Renk paleti, tipografi, boşluk, kartlar, butonlar, durum etiketleri ve form davranışları için tutarlı tasarım sistemi.
- Mobil öncelikli düzen; küçük ekranda ders, takvim, topluluk ve satın alma akışları kullanılabilir olmalı.
- Erişilebilir kontrast, klavye kullanımı, azaltılmış hareket ve anlaşılır yükleniyor/hata/başarı durumları.
- Kültürel görseller ve örnekler özgün ve kapsayıcı olmalı; bayrak veya klişe kalıplara dayanmamalı.

## 3. Doğrulanmış başlangıç durumu

- Depo herkese açık; varsayılan dal `main`; teknoloji React/Vite, Express/tRPC, Drizzle ve MySQL.
- Ana sayfa, müfredat, notlar, seviye testi, öğrenme alanı, öğrenci paneli, yazma ve konuşma pratikleri için uygulama kodu mevcut.
- Hesap, ders ilerlemesi, beceri kanıtı, tekrar kuyruğu, öğretmen geri bildirimi, topluluk ve ticaret için API/veri modeli temelleri bulunuyor.
- Kod temelleri gerçek abonelik, checkout, iptal/iade, moderasyon operasyonu veya canlı kulüp hizmetinin tamamlandığını tek başına kanıtlamıyor. Bunlar hazır olmadan satış/erişim vaadi verilmemeli.
- A1 için 12 ünite planı, ünite materyalleri ve ders deneyimi kodu bulunuyor. Bu, her içerik için son pedagojik editör onayının verildiği anlamına gelmiyor.
- Başlangıçta `main` dalındaki CI, Playwright’ta eski modal ve navigasyon beklentileri nedeniyle 3 testte başarısızdı.
- PR #5 birleştirildi: E2E beklentileri ve ücretsiz/ücretli ürün metinleri güncellendi. CI geçti: TypeScript, 22 test dosyasında 73 test, build ve 34 Playwright testi.
- PR #6 birleştirildi: semantik renk tokenları, üyelik/topluluk önizlemeleri, ürün navigasyonu ve route testleri eklendi. CI geçti.
- PR #7 birleştirildi: ücretsiz A1 başlangıcı kurs kataloğundan ayrıldı, üyelik ve eğitmen bağlantıları düzenlendi, doğrulanmamış sosyal kanıt metinleri kaldırıldı. CI geçti.
- `academy_plans`, `user_entitlements`, `payment_webhook_events` ve `payment_transactions` tabloları mevcut; ödeme sağlayıcısı checkout/webhook akışı ve erişim yetkisi uygulaması henüz tamamlanmış değil. Ayrıntı: [COMMERCE_AND_COMMUNITY_READINESS.md](COMMERCE_AND_COMMUNITY_READINESS.md).

## 4. Aşamalar

### Aşama 0 — Başlangıç ve kalite kapısı

- CI’yi yeşile getir ve ürün davranışına dayalı test sözleşmelerini koru.
- Sayfalardaki vaatleri çalışan, pilot ve hazırlanan özellikler olarak ayır.
- Bu planı ticari ürün ve tasarım kararlarının tek güncel kaynağı yap; eski planları buna bağla.

**Durum:** Tamamlandı ve `main`e birleştirildi (PR #5). CI geçer; satışa hazır olmayan hizmetler açıkça işaretlidir.

### Aşama 1 — Ürün keşfi, paketleme ve tasarım

**Durum:** Pazar araştırması, ürün paketleme ve tasarım yönü belgelendi; landing, katalog, üyelik/topluluk sayfaları ve ana gezinme uygulandı. İngilizce arayüz ve yönlendirme büyük ölçüde eklendi. Mobil ve klavye davranışının insan tarafından son görsel kabulü, kullanıcı görüşmeleri ve fiyat doğrulaması yapılmadı. Checkout, fiyat, takvim veya rezervasyon açılmadı.

- Ziyaretçi, ücretsiz üye, abonelik üyesi, tekil kurs öğrencisi, öğretmen ve moderatör akışlarını tanımla.
- Üyelikte neyin bulunduğunu; seviyelerin tekil kurs olarak nasıl sunulacağını; kulüp ve özel dersin oturum/paket hakkını belirle.
- Sayfa haritasını ve kullanıcı yolculuğunu çıkar: ücretsiz deneme → ilk başarı → üyelik/kurs tanıtımı → ödeme → öğrenme/topluluk.
- Renk, yazı, sayfa ızgarası, navigasyon ve temel bileşenlerden oluşan yeni tasarım sistemi hazırla.
- Rakip tekliflerini ve Dribbble konseptlerini araştır; ana sayfa, kurs kataloğu, üyelik, topluluk ve kulüp ekranları için ürün odaklı tasarım önizlemesi oluştur.
- Mobil ve masaüstü örneklerini kullanıcı akışlarıyla gözden geçir.

**Çıkış ölçütü:** Pazar hipotezleri, paketlerin ödeme biçimi, ekran amacı ve tasarım yönü belgelenmiş; gerçek kullanıcı talebi ve yayın erişilebilirliği pilotta ayrıca doğrulanacak.

### Aşama 2 — Kurs kataloğu ve içerik kalitesi

**Durum:** Devam eden ana içerik aşaması. A1–C1 hedefleri katalogda görünür; A1 yayın incelemesi ve A2–C1 içerik üretimi/kalite kapısı tamamlanmadı. Henüz ücretli seviye kursu satışa açık değil.

- A1’deki 12 üniteyi ders, etkinlik, süre, beceri ve yayın durumu açısından envantere dök.
- A1 içeriklerini Türkçe öğretmeni/editör kontrolünden geçir; doğal dil, cevap anahtarı, görev/ölçme hizası ve kapsayıcılığı düzelt.
- A2–C1 için kapsam ve hedefleri tanımla; tamamlanmamış seviyeleri hazırmış gibi sunma.
- Kurs/kurs modülü/etkinlik/kelime/pratik/veri sürümü ilişkisini tanımla.
- Her yeni metin, görsel ve ses için özgünlük/lisans kaydı tut.
- Öğretmen geri bildiriminin kapsamını ve rubriğini yaz; açık uçlu görevleri otomatik kesin yeterlilik kararına bağlama.

**Çıkış ölçütü:** Katalogda yalnızca içeriği ve kalite kapısı tamamlanmış kurslar satın alınabilir veya “tamamlandı” diye işaretlenebilir.

### Aşama 3 — Ücretsiz deneme ve öğrenme çekirdeği

**Durum:** Ön yüz ve sunucu temeli uygulanmış; typecheck, static build ve 14 rota HTTP smoke kontrolü başarılı. Üretim backend’i, kimlik/database ortamı ve gerçek hesapla acceptance bu teslimde doğrulanmadı. A1 öğretmen/editör incelemesi devam ediyor.

- Seviye testi → örnek ders → önerilen başlangıç → A1 rotası akışını bağla.
- Misafir kullanımını, ücretsiz hesabı ve üyelik gerektiren içeriği açık ayır.
- İlerleme kaydı, tekrar önerisi ve öğrenci panelini gerçek kullanıcı verisine bağla.
- Ders içeriklerinde dinleme, konuşma, okuma ve yazma kanıtlarını gösterecek yapıyı tamamla.
- Öğrencinin hesabını/verisini dışa aktarma ve silme akışlarını görünür kıl.

**Çıkış ölçütü:** Kullanıcı ücretsiz olarak platformu deneyip ilk öğrenme başarısını tamamlayabilir; hesaplı ilerleme güvenilir biçimde kaydedilir.

### Aşama 4 — Topluluk ve konuşma kulübü MVP’si

**Durum:** Davetli sınıf kanalı, gönderi/yorum, raporlama-engelleme ve moderatör kararı için kod akışları mevcut. Etkinlik takvimi, rezervasyon/kapasite, bildirimler ve topluluk üyeliğini ticari haklara bağlama yok; herkese açık topluluk veya kulüp satışı açılmadı.

- İlk olarak davetli, seviye bazlı topluluk alanı aç.
- Profil, gönderi, yorum, soru-cevap, kulüp etkinlik sayfası ve katılım/kapasite akışlarını tanımla.
- Raporla, engelle, sessize al, moderasyon kuyruğu, karar gerekçesi ve audit kayıtlarını ilk sürüme dahil et.
- Konuşma kulübünü küçük grup, eğitmen/host, saat dilimi, kontenjan ve katılım koşullarıyla planla.
- Kullanıcı güvenliği ve moderasyon kapasitesi ölçülmeden herkese açık sosyal ağ akışı açma.

**Çıkış ölçütü:** Davetli kullanıcılar güvenli toplulukta etkileşebilir ve kulübe katılabilir; raporlanan içerik ve davranış yönetilebilir.

### Aşama 5 — Abonelik, kurs satışı ve erişim kontrolü

**Durum:** Başlamadı. Veritabanı temel tabloları bu akışların tamamlandığı anlamına gelmiyor. Ödeme sağlayıcısı, satıcı uygunluğu, iş koşulları ve gerekli credentials olmadan checkout/abonelik açılmayacak.

- Ücretsiz, abonelik ve tekil kurs ürünlerini katalogda tanımla.
- Ödeme sağlayıcısı, checkout, webhook imzası, idempotency, entitlement, abonelik yenileme/iptal ve iade akışlarını uygula.
- Ödeme başarısızlığı veya abonelik bittiğinde hangi içerik ve topluluk erişiminin devam edeceğini tanımla.
- Kurs satın alımını, kulüp kontenjanını ve öğretmen kapasitesini ödeme/erişim kurallarıyla bağla.
- Yönetici için ürün, fiyat, kampanya, kullanıcı erişimi ve satış/iade raporlarını sınırlandırılmış yetkilerle ekle.
- Öğrenciye ödeme öncesi kapsam, yenileme ve iptal koşullarını göster.

**Çıkış ölçütü:** Test ortamında satın alma, üyelik erişimi, iptal, iade ve erişim kesilmesi uçtan uca doğrulanır.

### Aşama 6 — Davetli ticari pilot

- Küçük bir ücretsiz kullanıcı grubu ve sınırlı sayıda ücretli pilot üyesiyle dene.
- İçerik tamamlama, topluluk güvenliği, kulüp katılımı, öğretmen zamanı, ödeme ilgisi ve iptal sebeplerini ölç.
- Kullanıcı geri bildiriminden sonra paket kapsamını ve fiyatı düzenle.
- Gerçek hizmet kapasitesi, destek sorumlusu ve sorun çözme süresi netleşmeden erişimi büyütme.

**Çıkış ölçütü:** Öğrenme değeri, moderasyon yükü, maliyet ve ücretli talep birlikte sürdürülebilir görünür.

### Aşama 7 — Yayın ve büyüme

- Gizlilik, kullanım şartları, destek, yedekleme, olay müdahalesi ve izleme süreçlerini tamamla.
- İlk pazarda tam yayın yap; kullanıcı talebi ve içerik kapasitesiyle A2/B1 seviyelerini genişlet.
- Daha sonra yeni arayüz dilleri, öğretmen araçları ve topluluk işlevlerini ölçümlere göre ekle.
- AI geri bildirimini öğretmen denetimli ve kapsamı açık bir yardımcı olarak değerlendir.

## 5. Her geliştirme diliminin çalışma kuralı

1. Önce kabul ölçütünü ve etkilenen kullanıcı akışını yaz.
2. Mevcut davranışı ve dosyaları doğrula.
3. Küçük, tek amaçlı bir branch’te değişiklik yap.
4. İlgili testleri, typecheck’i ve build’i çalıştır; mobil/klavye akışını kontrol et.
5. PR açıklamasına değişenleri, kanıtı ve bilinen sınırlamaları yaz.
6. Kontroller geçmeden `main`e birleştirme ve yayınlama yapma.

## 6. İzlenecek ürün ölçüleri

- Seviye testine başlayan ve tamamlayanların oranı
- Ücretsiz örnekten ilk derse ve ilk ders tamamlamaya geçenlerin oranı
- İlk hafta geri dönen öğrenciler
- Ünite, beceri ve tekrar bazlı kullanım
- Üyelik/kurs sayfası görüntüleme ve satın alma dönüşümü
- Konuşma kulübü doluluk, devam ve iptal oranı
- Topluluk raporları, moderasyon yanıt süresi ve tekrar eden ihlaller
- Abonelik iptal/iade nedenleri ve destek talepleri

Pilot verisi görülmeden kesin dönüşüm hedefi veya fiyat taahhüdü verilmeyecek.
