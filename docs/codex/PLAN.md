# Türkçe Akademi | Uygulama planı v1

28 Aralık 2026 · A01 onayland?. ?lk teslimat A02-01?05.

## İlk teslimat

İngilizce rehberle ücretsiz Türkçe tanışma dersini bitiren misafir, giriş yaptığı hesabı görür ve sonucunu kaydeder. Panelde bir kez tamamlanmış ders ve ilk uygun sonraki görev görünür. Yenileme, ağ kesintisi, ikinci sekme ve aynı tarayıcıda hesap değiştirme ilerlemeyi çoğaltmamalı veya başka hesaba taşımamalı. Eski tarayıcı işareti varsa kısa kontrolü tekrar sun. Mevcut hesaba kaydedilmiş başarıları koru.

## Ekip ve çalışma düzeni

| Uzmanlık | Sorumlu ve çalışma sınırı |
|---|---|
| Ürün ve sistem mimarisi | Sol teknik koordinatör işleri sıralar, sözleşme ve bağımlılıkları tutar. Ana oturum kabul kanıtını birleştirir. Kritik yetki veya veri kararı için Astra çağrılır. |
| Frontend | Sol Medium, ders, panel ve hesap arayüzü. |
| Backend ve veritabanı | Sol High, tRPC, sunucu politikaları, Drizzle ve işlem tutarlılığı. |
| UI/UX ve erişilebilirlik | Terra Medium, gerçek masaüstü, 360–390 px mobil, klavye, odak, hata ve boş ekranlar. |
| Eğitim ve müfredat | Luna High dar envanter ve metin kontrolü, Sol öğrenme akışı, insan eğitim editörü yayın kararı. |
| Topluluk ve deneyim | Sol kanal ve kulüp işlemleri, Terra katılım deneyimi. Pilot moderatörü ve etkinlik sorumlusu atanacak. |
| Abonelik ve ticaret | Sol High hak ve seans işlemleri. Sağlayıcı, fiyat ve iade koşulları ürün sahibine ait. |
| Güvenlik ve gizlilik | Bağımsız Sol incelemesi. Hesaplar arası erişim, oturum iptali, veri kaybı ve ödeme sınırında gerektiğinde Astra. |
| Test ve kalite | Uygulayıcıdan farklı Sol oturumu entegrasyon ve regresyonu, Luna basit envanteri doğrular. |

Rol dosyaları .codex/agents altında. Koordinasyon için academy_builder, envanter için academy_content, görsel kontrol için academy_ux kullan. Bağımsız rutin incelemeye Sol ile ROLE_PROMPTS inceleme görevini ver. Erişim yoksa gerçek alternatifi kaydet. En çok üç bağımsız yardımcı, aynı dosya için tek yazıcı. İnceleme koddan ayrı yürür. Her dilimde kapsam, test, bağımsız bulgu, düzeltme, tekrar kontrol ve kanıt WORKLOG'a, güncel durum STATUS'a girer.

## Karar taslakları

- **ADR-01** Tek hesap, bağımsız roller, kaynak ataması ve süreli hak. API kimliği oturumdan alır. Öğretmen yalnız kabul edilmiş ve geçerli paylaşımı, moderatör yalnız kendi grubunu, host yalnız kendi etkinliğini yönetir.
- **ADR-02** İlk dilimde ders bitirme ve kilit açma için lesson_progress yetkili kaynaktır. learner_progress etkinlik ve tekrarı, skill_evidence değerlendirme türünü taşır. Tek sunucu özeti bunları birleştirir. Genel tablo dönüşümünden önce eski kayıtlar, çakışma ve geri alma incelenir.
- **ADR-03** Örnek dersin yapılandırılmış cevabını sunucu sürüme göre doğrular. Serbest üretim öz değerlendirme olarak kalır. Kısa süreli, tek kullanımlık aktarım giriş denemesine bağlanır. Hesap onayı, aktarımı tüketme ve ders kaydı güvenli tekrar destekler. Kalıcı misafir metni veya ses kaydı gerekmiyor.
- **ADR-04** Türkçe URL'leri ve mevcut React/Vite, tRPC, Drizzle/MySQL yapısını koru. Free ilk başarıyı sunar. Academy Plus yayımlanmış rotaları açar. A1 ilk yayın adayıdır. Seviye önerisi ve ders önkoşulları ayrı değerlendirilir. Taslak → inceleme → yayın → emeklilik akışında hedef, içerik sürümü, örnek, açıklama, üretim, tekrar ve editör onayı zorunlu.
- **ADR-05** Davetli gruplar, haftalık görev ve kapsamlı moderasyonla başla. Akran ve öğretmenli kulüpler ayrı hak kullanır. Birebir görev, teslim, geri bildirim ve seans geçmişini aktif paylaşım yönetir. Kulüp kontenjanı ve seans kullanımı aynı işlemde doğrulanır.
- **ADR-06** Hazır olmayan hizmette talep topla. Üyelik, doğrulanmış sağlayıcı olayından bir kez doğar. Süre bitimi, iptal ve iade kararları sunucuda uygulanır. Öğrencinin kendi geçmişi korunur.

## Görev sırası

P0 ilk teslimat veya açılış engeli, P1 pilot kapsamı, P2 büyüme. Her satır bağımlılık ve kabul kanıtı gerektirir. A02-01 plan onayını bekliyor. Diğerleri bağımlılıklarını bekliyor.

| ID | Öncelik ve sahip | Bağımlılık | Kapsam ve risk | Kabul kanıtı |
|---|---|---|---|---|
| A02-01 | P0 Sol Medium | A00, plan | package.json dev/start, playwright.config.ts webServer, server/_core/env.ts ve publicConfig.ts. Windows ve eksik oturum ayarları | PowerShell başlangıcı, health, yapılandırma eksikliğinde anlaşılır durum, server/platform.test.ts. İzole OAuth dönüşü ve iptali ayrı doğrulanır. |
| A02-02 | P0 Sol High | 01 | server/academyDomain.ts, learningCatalog.ts, routers.ts lessonProgress.complete ve academy.*. İstemcinin kanıtsız başarı bildirmesi | Vitest/tRPC ile kimlik tek başına reddedilir, yanlış sürüm ve eksik yanıt reddedilir, geçerli örnek iki giriş yolunda da kabul edilir. |
| A02-03 | P0 Sol High | 02, izole MySQL | drizzle/schema.ts, server/db.ts completeLessonForUser, server/_core/oauth.ts. Tek kullanımlık kaydın eşzamanlı tüketilmesi | Sentetik DB'de son kullanma, iptal, çift talep, ikinci hesap, işlem geri alma ve güvenli tekrar. Mevcut ders tarihi ve tekrar planı korunur. |
| A02-04 | P0 Sol Medium | 03 | LearningLibrary.tsx, StudentDashboard.tsx, client/src/const.ts startLogin. Yanlış hesaba aktarım | Playwright ile misafir → giriş → panelde hesap onayı → yenileme, hata ve tekrar, iptal, eski bayrak, depolama engeli. |
| A02-05 | P0 Sol High | 04 | useAuth.ts, learningNavigation.ts, StudentDashboard ve LearningLibrary. Hesap önbelleği ve yanlış ünite | A/B aynı cihazda kişisel sorgular ayrılır. Kilitli son ziyaret yerine ilk uygun ders görünür. Terra mobil ve klavye kontrolü, ayrı Sol kod incelemesi. |
| A02-06 | P0 Sol High | 05, saklama kararı | server/db.ts deleteUserAccount, exportUserData, server/_core/sdk.ts. Eski oturum ve kısmi silme | İzole iki oturum testi, hesap geri oluşmuyor, hata geri alınıyor. Veri kapsamı ve saklama kararı doğrulanır. |
| A02-07 | P1 Sol Medium | 05, yayın listesi | learningCatalog.ts ve learningNavigation.ts. Genel seviye kilidi | A1 ve B1 önerisi, taslak reddi ve doğrudan bağlantı testi. Panel ve tekrar görünümü tutarlı. |
| A03 | P0 Sol + Luna | A02 | A1 yayın kalitesi ve editör akışı | 12 ünitenin içerik kontrolü, editör onayı, taslak erişim testi. |
| A04 | P0 Sol | A03, moderasyon sahibi | Üyelik, rapor, engel, sınıf kapsamı | İki sınıf, 101 rapor, iki eşzamanlı karar, audit. |
| A05 | P1 Sol | A04, host | Akran kulübü, hazırlık, katılım ve iptal | Son koltuğa iki istekten biri kabul edilir. Yetkisiz toplantı bağlantısı kapalı. |
| A06 | P0 Sol | A05, paylaşım kapsamı | Öğretmen daveti, ödev, geri bildirim | Süresi biten atama reddedilir. Farklı sınıf, asgari alanlar ve öğrenci geçmişi kontrol edilir. |
| A07 | P0 Sol | A06, sağlayıcı ve işletme kararı | Hak, ödeme, iptal ve seans | Test ortamında yinelenen/geciken olay, iade, hak süresi, korumalı içerik. Canlı satış ayrıca onaylı. |
| A08 | P0 Sol + Terra | A01–07 kanıtları, operasyon sahibi | Davetli pilot, erişilebilirlik ve destek | Gerçek cihaz, ilk ders, geri dönüş, moderasyon, geri yükleme ve olay tatbikatı. |
| A09 | P2 Sol + Luna | A08 sonuçları | Sonraki seviyeler | Dönüş ve içerik verisine göre her yeni seviye kendi yayın incelemesini geçer. |

## Karar sınırı

Plan onayı sonrası ilk iş A02-01. Rutin teknik kararları koordinatör alır. Üretim, canlı ödeme, gerçek kişisel veri, geri döndürülemez işlem, sağlayıcı bağlantısı, önemli ürün değişikliği ve GitHub yayını için ayrı sahip onayı gerekir. Testler sentetik hesaplarla yürütülür. Barındırma, kimlik sağlayıcısı ve veri saklama kapsamı dış ortama geçmeden karara bağlanır.
