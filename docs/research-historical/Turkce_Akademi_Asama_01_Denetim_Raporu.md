# Türkçe Akademi — Aşama 01: Mevcut Durum Denetimi

**Tarih:** 27 Aralık 2026 (İstanbul)  
**Depo:** [pektasf/Turkish-Turkish](https://github.com/pektasf/Turkish-Turkish)  
**İncelenen dal:** `main` — [98bc3056321799c95d38c297c65508dd65c2dd34](https://github.com/pektasf/Turkish-Turkish/commit/98bc3056321799c95d38c297c65508dd65c2dd34)  
**Karar:** Aşama 01 tamamlandı; ticari ve açık topluluk yayınına henüz hazır değil. Kontrollü eğitim prototipi olarak geliştirilmeye uygun.

## 1. Yönetici özeti

Depo boş bir taslak değildir. React tabanlı eğitim arayüzü, A1 içerik çekirdeği, seviye ön değerlendirmesi, yazma/konuşma pratikleri, kullanıcı ilerleme modeli, yönetim ekranı ve topluluk/öğretmen/ticaret için kısmi sunucu altyapısı vardır. Son GitHub değişiklikleri bu altyapıya üyelik ve topluluk önizlemeleri ile ürün araştırması eklemiştir.

Asıl problem, arayüz, eğitim ve ticari altyapının farklı olgunluk düzeylerinde olmasıdır. Kodun çalışması, öğrencilerin kalıcı olarak kayıt olup toplulukta etkileşebildiği veya ödeme yapabildiği anlamına gelmez. Statik web yayını yalnızca arayüzü taşır; sunucu, kimlik doğrulama ve veri tabanı ayrı olarak çalıştırılmalıdır. En büyük ticari fırsat, mevcut A1 çekirdeğini koruyarak yabancı öğrenci dostu ücretsiz öğrenme/topluluk döngüsü ile öğretmen yönlendirmeli küçük konuşma kulübünü birleştirmektir.

**Önerilen ürün kararı:** Baştan yazma yapılmasın. Mevcut eğitim materyalleri, ders denemesi, güvenlik politikaları, CI ve veri modelinden yararlanılsın. Satışa hazır olmayan işlevler önizleme olarak kalsın; hedef öğrenci araştırması ve pilot sonrasında yalnızca gerekli özellikler tamamlanarak yayınlansın. Teknoloji/ödeme sağlayıcısı veya fiyat henüz kesinleştirilmedi.

## 2. Denetim kapsamı ve kanıt yöntemi

- GitHub'ın `main` dalı, belirtilen commit ile karşılaştırıldı: aynı commit ve sıfır fark.
- İnceleme için o commit'in kaynak arşivi ayrı çalışma dizinine alındı. Depo, kullanıcı verileri, mevcut site, üretim veri tabanı ve ödeme hesabı değiştirilmedi.
- Kaynak kod, sayfa yönlendirmeleri, yapılandırmalar, veri şeması, SQL migration journal, testler, içerik ve geçmiş karar dokümanları incelendi.
- [GitHub Actions CI çalışması #43](https://github.com/pektasf/Turkish-Turkish/actions/runs/52112559372) aynı commit için loglarıyla incelendi.
- Aynı commit üzerinde `pnpm build:static`, üretim sunucusu derlemesi, izole HTTP rota ve erişim kontrolleri, `pnpm audit --prod --json` çalıştırıldı. Kullanılan önceden kurulu bağımlılıkların kilit dosyası aynıydı.
- Yerel Chromium komutu mevcut görünse de gerçek tarayıcı çalıştırıcısı (`/usr/lib/chromium/chromium`) eksik olduğundan yeni görsel inceleme gerçekleştirilemedi. GitHub CI'daki tarayıcı testleri bağımsız kanıt olarak kullanıldı.
- Gerçek kayıt/oturum açma, MySQL migration uygulama, gerçek kullanıcılarla çapraz erişim, ödeme, üretim sunucusu, görsel ekran incelemesi, ekran okuyucu, gerçek cihaz ve saldırı/istismar testleri yapılmadı. Çünkü denetim ortamında çalışan, yapılandırılmış bir kimlik sağlayıcısı ve test veri tabanı yoktu. Sonuç, kod ve sınırlı çalışma zamanı denetimidir; güvenlik sertifikası veya tam penetrasyon testi değildir.

## 3. Sayısal envanter

| Veri | Sonuç |
|---|---:|
| `APP_ROUTES` içindeki uygulama sayfası | 14 (ayrıca 404) |
| Drizzle MySQL tablo tanımı | 28 |
| Migration journal girdisi | 11 (`0000`–`0010`) |
| Dokümantasyon (`docs/`) | 52 dosya |
| Vitest test dosyası / başarılı test | 22 / 75 |
| Playwright E2E dosyası / başarılı test | 4 / 40 |
| A1 ünite | 12 |
| A1 ortak ders tasarım kaydı | 10 (A1-3–A1-12; ilk iki ders özel şablon) |
| Sunucu ders kataloğu | 20 kimlik: A1 12, A2 3, B1 2, B2 2, C1 1 |
| Seviye/beceri testi türü | 6 (genel, gramer, kelime, okuma, iletişim, dinleme) |
| Yerel WAV dinleme varlığı | 4 dosya, yaklaşık 4.86 MB (ondalık) |
| Statik JS / CSS (minifiye) | 850.56 kB / 212.50 kB; gzip 229.44 kB / 39.82 kB |

**Yorum:** Bu sayılar içerik hacmi ve teknik altyapı göstergesidir; A1–C1 tam kursun satışa hazır olduğunu, pedagojik onayı veya kalite yüzdesini göstermemektedir.

## 4. Ürün ve ekran envanteri

| Ekran/işlev | İnceleme sonucu | Sınıf |
|---|---|---|
| `/` Ana sayfa | Ücretsiz ders, ürün açıklamaları, özel ders başvuru formu; başvuru API gerektirir | Arayüz mevcut |
| `/dersler` | A1–C1 hedefleri, uygunluk durumları; hazır olmayan seviyeleri açıkça işaretler | Katalog |
| `/uyelik` | Ücretsiz, kurs, üyelik, kulüp, özel ders seçenekleri; checkout yok | Önizleme |
| `/topluluk` | Ürün formatı ve güvenlik açıklaması; gönderi alanı yok | Önizleme |
| `/seviye-testi` | Tarayıcıda puanlanan testler ve daha kapsamlı placement pilotu; sonuç kaydı API gerektirir | Kısmen çalışır, doğrulama gerek |
| `/mufredat`, `/notlar`, `/soru-cevap` | İçerik ve rehber sayfaları (soru-cevap statik FAQ; sosyal soru-cevap değil) | Mevcut |
| `/ogrenme` | A1 örnek ders, ünite/ders akışı, kontrollü pratik; kullanıcı ilerlemesi API'ye bağlı | Eğitim prototipi |
| `/yazma` | Yazma görevleri ve tarayıcıda saklanan taslaklar | Yerel pratik |
| `/konusma` | Mikrofonla ses kaydı ve yerel dinleme; öğretmen/AI değerlendirmesi yok | Yerel pratik |
| `/ogrenci-paneli` | Öğrenci test ve ders ilerlemesi; tam kimlik ve veri tabanı gerektirir | Kısmi |
| `/profil` | Giriş gerektiren, tarayıcıya kaydedilen tercih önizlemesi; sunucu profiline bağlı değil | Önizleme |
| `/yonetim` | Başvurular ve test sonuçları listesi; yetkisiz kullanıcı sunucu tarafından reddedilir | Kısmi |
| `/topluluk/sinif/:id` | Plan sözleşmesinde var, `APP_ROUTES` içinde yok | Eksik |
| Kulüp takvimi/rezervasyon, ödeme, özel ders takvimi, öğretmen görev ve yönetim ekranları | Veri altyapısının bir kısmı var, çalışan ürün akışı yok | Eksik |

Kanıt: `client/src/navigation/siteNavigation.ts`, `client/src/App.tsx`, ilgili `client/src/pages/` dosyaları ve `server/routers.ts`.

## 5. Teknik mimari: korunacak temel

- Frontend React 19, TypeScript, Vite, Wouter, TanStack Query, tRPC istemcisi, Tailwind ve Radix bileşenleri.
- Backend Express, tRPC, Zod şema doğrulama, Drizzle ORM ve MySQL. Web uygulaması ve API tek uygulama içinde, ayrılmış client/server/shared klasörleriyle yapılandırılmış.
- OAuth/JWT oturum akışı mevcut; `MANUS_*` ortam değişkenleri ile platforma bağlı. Girişte OAuth nonce kontrolü, imzalı JWT ve uygulama kimliği kontrolü, HTTP-only cookie kullanılıyor.
- Sunucu rol kontrolleri, önkoşullu ders kataloğu, kullanıcı kimliğine bağlı veri sorguları, topluluk sınıf üyeliği kontrolleri, öğretmen-öğrenci ataması kontrolü, benzersiz indeksler ve bazı tekrar/idempotency önlemleri iyi geliştirme başlangıçlarıdır.
- Dockerfile, üretim derlemesi, kilit dosyası, PR/push CI ve başlangıç kalite testleri mevcuttur.

**Mimari yön:** Tek uygulama yaklaşımını koru; ürün alanlarını (auth, öğrenme, topluluk, canlı hizmet, ticaret, yönetim) modülerleştir. Mikroservis veya kendi görüntülü görüşme altyapısı bu aşamada gerekli değil. Mevcut MySQL/Drizzle altyapısını yeni gereksinimler ve barındırma araştırması yapılmadan değiştirme.

## 6. Eğitim ve içerik denetimi

### Olumlu bulgular

- 12 A1 ünitesi için hedef, kelime, dil bilgisi, dinleme, okuma, konuşma, yazma, görev ve değerlendirme alanları mevcut. İlk iki ders özel; sonraki on ders ortak yapı içinde işleniyor.
- İçerik yapısal tutarlılık testleri, çoklu beceri hedefleri, yanlış cevap ipuçları, transkript, kendi cümlesini üretme ve can-do kontrolleri mevcut.
- Kaynak izi ve özgün içerik oluşturma yaklaşımı `docs/a1-content-provenance.md` ve kalite notlarında kayıtlı. Dokümanda beyan edilen kaynak/lisans geçmişi, tek tek her materyalin bağımsız telif doğrulaması değildir.
- A1 dışında 8 ders kimliği var; bunlar yalnızca örnek ve sınırlı çalışma materyalleridir.

### Geliştirme ihtiyacı

- Yabancı A1 öğrencisine Türkçe arayüz ve yoğun Türkçe yönergeler sunuluyor. İngilizce destek, kısa yönergeler, seviyeye uygun açıklama ve kademeli Türkçe yoğunluğu ürünün ilk kalite kapısı olmalı.
- Yapısal testler pedagojik kaliteyi kanıtlamaz. `a1LessonDesigns.test.ts` içerik asgari uzunluğunu ve bazı bilinen eski veri uyuşmazlıklarını kontrol eder. Örnek: A1-5 ve A1-6 eski okuma kaydı ile yeni ders tasarımının farklı işlediği açıkça test edilmektedir. Bunlar tek kaynak standardına taşınmalıdır.
- Dinleme için dört kaydedilmiş WAV var; A1 derslerinde tarayıcı konuşma sentezi de kullanılıyor. Türkçe sesin cihazda varlığı, doğallığı ve telaffuz tutarlılığı garanti değil. Doğal/yavaş insan sesleri, transkript, hız ve erişilebilir alternatif için plan gerekli.
- Yazma ve konuşma çıktısının kesin yeterlilik olarak değerlendirilmesi önlenmeli. Bazı kelime/kalıp denetimleri form kontrolü niteliğindedir; gerçek üretken beceri değerlendirmesi değildir.
- Ders verileri farklı dosyalara ve sunucu kataloğuna dağılmış. Sonraki aşamada bir sürümlü ders manifesti, öğretmen/editör onayı, yayın durumu ve arşiv modeli tasarlansın. A1 çekirdeği uzman pedagojik değerlendirilmeden ücretli tam kurs diye satılmasın.

## 7. UI/UX, erişilebilirlik ve müşteri kazanımı

Mevcut tasarımda lacivert, yeşil ve sıcak nötr palet, semantik renk tokenları, ortak navigasyon, responsive kurallar, odak işaretleri ve reduced-motion desteği bulunuyor. A1 ders deneyimi için duyarlı ekran testleri ve kamu sayfalarında yatay taşma kontrolleri CI'da mevcut.

**Başlıca açıklar:**

1. Ana sayfa/sayfa menüleri ve form yönergeleri Türkçe; `client/index.html` `lang="tr"` ile başlıyor. İngilizce dil seçimi profilde yalnız yerel bir tercih; gerçek çeviri mekanizması yok. Hedef kitlenin erişimi için İngilizce-first vitrin ve iki dilli ders desteği P0.
2. Üyelik sayfasında beş ayrı teklif öne çıkarılıyor, önceki ürün vizyonumuzdaki basit topluluk merkezli yolculuktan daha karmaşık. İlk vitrin: ücretsiz başla → toplulukla pratik yap → öğretmenden destek al. Tematik kurs, kulüp ve özel ders bu üç ana yolun altında yer almalı.
3. Haftalık görev, son etkinlik, yardım bekleyen soru ve yaklaşan kulüp gibi geri dönüş nedenleri öğrenci kontrol panelinde merkezi değil. Bağlılık yaratacak öğrenci ana sayfası tasarlanmalı.
4. `CommunityPreview.tsx:6` durum etiketi “Davetli pilot” derken canlı pilot yüzeyi henüz yok. “Pilot hazırlığında” gibi tutarlı durum metni gerekli. Ücretli hizmet ve takvim metinleri büyük ölçüde dürüst, bu yaklaşım korunmalı.
5. `client/index.html:5` viewport `maximum-scale=1` kullanıyor. Büyütme davranışını sınırlayabilir. Çok sayıda küçük sabit yazı boyutu var. 200% zoom, kontrast, klavye, form hataları, erişilebilir isimler, ekran okuyucu ve sesli ders alternatifleri ayrı elle doğrulanmalı.
6. Ana sayfadaki ücretsiz not kartlarının bazı bağlantıları `#notlar` bölümüne geri dönüyor. İçerik kartları doğru not sayfasına/ayrıntısına bağlanmalı. Gezinme ve CTA sözleşmeleri İngilizce akışla birlikte gözden geçirilmeli.
7. Statik HTML tek sayfa başlığı ve açıklaması içeriyor; sayfa bazlı SEO, sitemap, canonical, paylaşım metadata'sı ve çok dilli SEO için kanıt bulunmadı. Yabancı öğrenci edinimi için ürün ve ders sayfalarında düzenlenmeli.

**Tasarım kararı:** Görsel yenileme aşamasında yeni prototip yapılacak; bu denetimde ölçülmemiş kontrast, görsel kalite veya erişilebilirlik uyumluluğu iddia edilmiyor.

## 8. Güvenlik ve veri bütünlüğü bulguları

Öncelikler: **P0 = gerçek kişisel veri, kapalı pilot veya satış açılmadan önce**; P1 = ilgili ürün yayımlanmadan önce/kalite geliştirmesi; P2 = ihtiyaçla genişletme. P0 bulguları birer sürüm engelidir; doğrulanmış istismar iddiası değildir.

| ID | Öncelik | Bulgu ve kanıt | Önerilen kapatma ölçütü |
|---|---|---|---|
| S01 | P0 | `pnpm audit --prod` 3 yüksek derece dahil 8 ayrı güvenlik bildirimi buldu. | Bağımlılık yollarını inceler, uygun yamaları günceller/boşta kalan starter bağımlılıklarını kaldırır, CI ve audit tekrar çalıştırılır. |
| S02 | P0 | `server/_core/env.ts`, `client/src/const.ts`, `server/_core/oauth.ts`: kimlik akışı Manus platform değerlerine bağlı. Statik yayında yapılandırma boş. | Bağımsız çalıştırılabilir kimlik sağlayıcısı veya doğrulanmış mevcut sağlayıcı; test/üretim yapılandırması, giriş/çıkış/sıfırlama/rol akışları. |
| S03 | P0 | `server/_core/oauth.ts:51-57`, `_core/cookies.ts:3-5`, `sdk.ts:181-233`: bir yıllık JWT, logout cookie temizleme; sunucuda tek oturum iptal listesi/yenileme rotasyonu görünmüyor. `SameSite=None` prod bağlamında tekrar ele alınmalı. | Kısa oturum ve yenileme/iptal tasarımı, açık cookie/Origin/CSRF politikası, dev ve prod negatif testleri. Mevcut kodda genel mutasyon koruması tespit edilmedi; istismar kanıtlanmadı. |
| S04 | P0 | `server/routers.ts:46-67`, `client/src/pages/LevelTest.tsx:59-73`: sınav puanı ve seviye istemci tarafından hesaplanıp kaydediliyor. Sunucu yalnız veri şeklini denetliyor, cevaplara göre yeniden puanlamıyor. | Sunucu sahibi test sürümü ve soru/yanıt doğrulaması; sonuç sunucuda hesaplanır. Ön değerlendirmeyi resmî yeterlilikten ayır. |
| S05 | P0 | `server/academyDomain.ts`, `routers.ts:130-158`: öğrenci kendi ilerleme durumuna `completed`, kanıtına `reviewed/mastered` verebiliyor; beceri sorgusu bu statüleri kabul ediyor. | Öğrenci eylemleri ve öğretmen onayı ayrılır; güvenilir beceri değerlendirmesi sunucu/öğretmen tarafından atanır, geçişler/aktivite ve içerik sürümü doğrulanır. |
| S06 | P0 | `server/routers.ts:72-86,228-235`, istemci içerik dosyaları: ders tamamlama önkoşulu var ancak ücretli hak kontrolü yok; statik bundle içerikleri herkese dağıtıyor. | Ücretli içerik sunucudan ve hakla sunulur. Kurs, kulüp, abonelik ve ücretsiz temel topluluk hakları ayrı, sunucu taraflı tanımlanır. |
| S07 | P0 | `server/_core/index.ts:12-54`, `client/src/main.tsx`: halka açık form/test için süreç içi IP/istek yolu kontrolü var; tRPC batch ve proxy senaryoları tam doğrulanmamış. Sosyal yazım için ayrı hız sınırı görünmüyor. | Dayanıklı hız sınırı, batch uyumu, form/spam koruması, proxy IP güveni, potansiyel kötüye kullanım testleri. |
| S08 | P0 | `useAuth.ts:53-57`, `Profile.tsx`, `WritingPractice.tsx`, `features/placement/session.ts:268-293`: tarayıcıda kullanıcı verisi, tercihler, yazı ve pilot ses verisi saklanıyor. Profil/başvuru/hesap silme akışları birleşmemiş. | Yerel saklama amacını, hesap kapsamını, süreyi ve silme mekanizmasını belirle. Paylaşılan cihazda diğer oturumdan ayır, hassas bilgileri minimum tut. |
| S09 | P0 | `server/db.ts:224-254`: export yalnız temel öğrenme kayıtlarını içerir; sosyal/ticari kayıtlar dahil değil. Silme iki ayrı sorgu, bağlı yeni kayıtların kapsamı/haricî kimlik silme durumu kanıtlanmadı. `sdk.ts:299-313` eksik DB kullanıcısını senkronize ediyor. | Hesap silme, dışa aktarma, saklama ve yeniden oluşturulmayı önleme politikası, işlem güvenliği ve gizlilik testleri. Anonim başvuru/test e-postalarının saklama süresi ayrıca belirlenir. |
| S10 | P0 | `server/db.ts:256-442`, `routers.ts:189-226`: sınıf üyeliği, rapor/engelleme, görünür içerik ve karar/audit altyapısı var. Yorum okuma, mute akışı, davet/üyelik yönetimi, operatör arayüzü, paylaşım ve kötüye kullanım kontrolleri eksik. | Kapalı pilot için yönetilebilir sınıflar, metin paylaşımı/akran düzeltmesi, tutarlı engel/mute, ihlal kuyruğu ve yetki testleri; gerçek kullanıcı verisiyle açılmazdan önce sınırlı test kullanıcıları. |
| S11 | P1 | `drizzle/schema.ts:98,268` nullable sütunlu bileşik benzersiz indeksler; `db.ts:541-565` okuma-sonra-ekleme yapıyor. Eşzamanlı null activityId yazımında yinelenen kayıt riski incelenmeli. Rapor kararında yarış ve kayıt sayfalandırma da test gerektirir. | Tekilleştirme ve işlem sınırları test edilir; eşzamanlı kayıt/rezervasyon ve migration testleri yazılır. |
| S12 | P0 | `server/_core/index.ts:69-72` sağlık endpoint'i yalnız sürecin çalıştığını gösteriyor; yapılandırılmamış DB ile dahi `200`. Env örneği, çalışır yerel DB compose, gerçek DB readiness, düzenli yedek/geri yükleme senaryosu tespit edilmedi. | Çalıştırma kılavuzu, env şablonu, izole DB, migration doğrulama, gerçek readiness, backup/restore ve izleme eklenir. |

### 8.1 Bağımlılık taraması detayı

`pnpm audit --prod --json`: 540 taranan üretim bağımlılığı, tarayıcı/üretim bağımlılık ağında 9 bulgu sayımı (0 kritik, 3 yüksek, 4 orta, 2 düşük), **8 ayrı advisory**. İki farklı KaTeX sürümü aynı bildirime bağlı olduğu için sayımın farklı olması mümkündür. Yüksek önem bildirimleri:

| Paket | Mevcut kilitli sürüm | İlk belirtilen düzeltme sürümü | Uyarı |
|---|---:|---:|---|
| `mysql2` (doğrudan) | 3.24.6 | 3.25.0 | [GHSA-f763-mv98-7rv9](https://github.com/advisories/GHSA-f763-mv98-7rv9) — belirli SQL sunucusu modu ve metin sorgu yolu koşullarında SQL injection riski |
| `dompurify` (streamdown → mermaid) | 3.4.17 | 3.5.0 | [GHSA-hrxw-jjj6-2g2j](https://github.com/advisories/GHSA-hrxw-jjj6-2g2j) — özel temizleme ve şablon işleme koşullarında güvenlik atlatması |
| `parse5` (streamdown → rehype-katex → HTML ayrıştırma) | 7.3.0 | 8.1.1 | [GHSA-wp8c-jm64-5g84](https://github.com/advisories/GHSA-wp8c-jm64-5g84) — belirli hatalı girdilerde hizmet kesintisi riski |

Diğer bildirimler: [axios](https://github.com/advisories/GHSA-26pv-57r2-4g6r) 1.21.0, [mdast-util-to-hast](https://github.com/advisories/GHSA-4fh9-h7wg-q85m) 13.2.0, [uuid](https://github.com/advisories/GHSA-w5hq-g745-h8pq) 11.1.0, [katex](https://github.com/advisories/GHSA-238p-pmpm-9mq7) 0.16.25 ve 0.16.47, [dompurify ek orta önem bildirimi](https://github.com/advisories/GHSA-qm7q-q8h9-jg8q). `AIChatBox` Streamdown kullanıyor; yalnız doğrudan yüklenen uygulama rotalarında yer almayan `ComponentShowcase` ile bağlantısı bulundu. Bu nedenle Markdown/diagram bağımlılıklarının gerçek kullanıcı erişim yolu **kanıtlanmadı**. MySQL modu ve canlı SQL motoru da incelenmedi. Paketlerin varlığı istismarın mümkün olduğunu tek başına kanıtlamaz. Yama/temizlik sonrası bağımlılık ve regresyon kontrolü yapılmalıdır.

## 9. Ticaret, topluluk ve öğretmen işletmesi

| Alan | Mevcut | Açılış için gereken |
|---|---|---|
| Ürün/üyelik | Plan, entitlement tabloları ve plan/erişim okuma API'leri | Ürün tanımı, gerçek erişim politikası, yönetim ekranı |
| Ödemeler | İşlem, webhook tablo ve event kayıt temeli | Sağlayıcı uygunluğu, checkout, imza, idempotent işleme, iade/iptal, kullanıcıya şeffaf koşullar |
| Konuşma kulübü | `live_lessons`, `live_lesson_bookings` tabloları | Takvim, saat dilimi, host rolü, rezervasyon, doluluk, iptal, katılım ve hatırlatma; ilk pilotta mevcut görüşme aracı |
| Topluluk | Sınıf üyeliği, kanal, gönderi/yorum yazma, rapor/block ve kısmi moderasyon API'leri | Kullanıcı akışı ve operatör ekranı, ücretsiz içerik/etkileşim, haftalık görev ve akran geri bildirimi |
| Özel ders | Başvuru formu, öğretmen ataması/geri bildirim sunucu API'si | Ders talebi, saat/kapasite, öğrenci ve öğretmen görünümü, takip |
| Talep stüdyosu | Ayrılmış sistem yok | Senaryo/seviye/ihtiyaç formu, talep kümeleri, anonimleştirme ve kabul/teslim sınırı |
| Yönetim | Başvuru/test kayıtlarını okuma | Öğrenci ve rol yönetimi, moderasyon, ders yayımlama, paket/gelir/iptal raporu |

**Karar önerisi:** Ücretsiz temel öğrenme ve sosyal yardımlaşma korunur. İlk canlı ücretli hizmet haftada bir kontrollü kulüp/atölye veya dört haftalık grup dönemi olsun; özel ders kontenjanlı olarak ayrıca değerlendirilsin. Bu henüz kullanıcılarla doğrulanmamış iş modeli hipotezidir. Ödeme sağlayıcısı bağlanmadan önce ders kapasitesi, ülke ve satıcı uygunluğu araştırılacaktır. Gerçek ödeme kabulü açılmadı.

`server/commercePolicy.ts` içinde bazı kural fonksiyonları ve `stripe/manual` sağlayıcı değerleri var; bunlar ödeme entegrasyonu veya seçilmiş sağlayıcı anlamına gelmiyor.

## 10. Kod, veri ve teknik borç

| ID | Öncelik | Tespit ve öneri |
|---|---|---|
| T01 | P0/P1 | `README.md` hâlâ starter/Manus rehberine bağımlı; Windows ve bağımsız canlı yayın için adım adım gerçek kılavuz eksik. Ortam değişkeni örneği, çalışır sunucu/DB yolu, Netlify vitrin ile API barındırma ayrımı yazılmalı. |
| T02 | P1 | `client/src/App.tsx` bütün sayfaları eager import ediyor; 850.56 kB minifiye JS ve 212.50 kB CSS. Route bazlı lazy loading, ders modülü ve gereksiz starter paketleri ile küçültme yapılmalı. Vite non-module config uyarısı da giderilmeli. |
| T03 | P1 | `LearningLibrary.tsx` yaklaşık 58 kB, `Home.tsx` yaklaşık 23 kB, `client/src/index.css` yaklaşık 116 kB ham kaynak; büyük tek satır JSX ve CSS kuralları bakım riskini artırıyor. Kullanıcı akışına göre modüller ve ders render bileşenleri ayrılmalı. |
| T04 | P1 | Öğrenme içerikleri `a1Curriculum.ts`, `a1LessonDesigns.ts`, `lessonContent.ts`, `learningCatalog.ts` ve ekranlarda farklı temsiller. Bir yayın manifesti ve içerik sürümü sözleşmesi belirlenmeli. |
| T05 | P1 | 52 dokümanın bir kısmı farklı tarihli mimari/plan notları; örneğin commerce readiness dokümanı rapor/engelleme API'sini eksik sayıyor, güncel router bunları kısmen sağlıyor. Ana karar günlüğü ve tek backlog oluştur; eski dokümanlara tarih/durum ver. |
| T06 | P1 | CI install, typecheck, unit, build, Chromium E2E ile iyi temel. Gerçek DB migration ve kullanıcı/rol entegrasyon testi, payment sandbox, moderasyon, idempotency/eşzamanlılık, a11y ve bağımlılık taraması kapıları ayrı tamamlanmalı. |
| T07 | P1 | Repo genelinde eski şablon yardımcıları, `/__manus__/debug-collector.js`, demo ComponentShowcase ve kullanılmayan özellik adayları var. Her birinin çağrı alanı araştırılıp gerekli olmayanlar kontrollü kaldırılmalı; geliştirme logları üretime taşınmamalı. |
| T08 | P1 | Kamuya açık depoda `package.json` MIT beyanı var, ayrı kök LICENSE dosyası tespit edilmedi. Ticari materyal ve uygulama kaynaklarının lisans/yayın politikası ile üçüncü taraf kaynak izi proje sahibi tarafından belirlenmeli; mevcut kod/ortak katkılar korunmalı. |

## 11. Doğrulama sonuçları

| Kontrol | Sonuç | Kanıt |
|---|---|---|
| Main SHA | Başarılı | GitHub karşılaştırması `identical` |
| CI `pnpm install --frozen-lockfile` | Geçti | [Run 52112559372](https://github.com/pektasf/Turkish-Turkish/actions/runs/52112559372) |
| CI `pnpm check` | Geçti | TypeScript |
| CI `pnpm test` | Geçti | 22 dosya, 75 test |
| CI `pnpm build` | Geçti | Vite + esbuild |
| CI `pnpm test:e2e` | Geçti | 40 tarayıcı testi (Chromium, kamu rotaları, taşma, profil önizlemesi, ders ve not akışları) |
| Yerel statik build | Geçti | 1743 modül; JS/CSS boyut ve config script uyarıları |
| Statik HTTP/SPA kontrolü | Geçti (önizleme) | `/`, `/dersler`, `/topluluk`, örnek derse deep link 200 HTML; config JS 200 |
| Statik API | Çalışmıyor | `/api/health` ve `/api/trpc/auth.me` HTML fallback döndürdü; gerçek JSON API değil |
| İzole üretim sunucusu `/api/health`, `auth.me` | 200 JSON | DB ve OAuth devre dışı, misafir erişimi |
| İzole sunucuda misafir `lessonProgress.mine`, `community.channels` | Reddedildi (401) | Yetki kontrolü çalıştı |
| İzole sunucuda misafir `admin.applications` | Reddedildi (403) | Yetki kontrolü çalıştı |
| İzole sunucuda `billing.plans` | 500 (beklenen, DB yok) | Canlı ticaret için DB gerekir; hata yönetimi/readiness geliştirilmeli |
| Üretim bağımlılık taraması | Bulgular var | 8 ayrı advisory, 9 bulgu sayımı |
| Yeni yerel manuel görsel kontrol | Gerçekleştirilemedi | Chromium çalıştırıcısı eksik |
| Gerçek DB, OAuth, ödeme, yedek, rol matrisi ve güvenlik penetrasyon testi | Doğrulanmadı | Uygun izole sistem/hesap gerekir |

## 12. Proje öncelik listesi ve aşama geçişleri

| Sıra | İş paketi | Sonuç/kabul ölçütü |
|---|---|---|
| A02 | Pazar ve hedef öğrenci keşfi | Doğrudan Türkçe rakipleri, sosyal öğrenme, öğretmen hizmeti, topluluk, materyal ve fiyat tekliflerinin karşılaştırması; ilk segment ve görüşme/pilot planı. |
| A03 | Öğrenme metodolojisi ve içerik standardı | A1 örnek ders, tematik pilot, CEFR hedefleri, dört beceri, özgün materyal ve editör kontrol akışı. |
| A04 | Gelir modeli ve hizmet kapasitesi | Ücretsiz topluluk/haftalık görev, öğretmenle kulüp, mini kurs, 1:1 ve talep üretimi; ödeme isteği denemeleri, öğretmen zamanı ve kapasite. |
| A05 | Tasarım, İngilizce-first UX | Landing, öğrenci ana alanı, topluluk, kulüp ve öğretmen hizmetleri için mobil/masaüstü prototip; ücretsiz/ücretli sınırlar açık. |
| A06 | Teknik yayın güvenliği | S01–S12 ilgili P0'ların kapatılması, bağımsız çalışma/kimlik/veri tabanı, audit, rol-matris testleri. |
| A07–A08 | Öğrenme çekirdeği | Kullanıcı örnek ders → ilk başarı → hesap → ilerleme yolu ve onaylı materyaller. |
| A09–A10 | Kapalı ücretsiz topluluk ve kulüp | Görevler, soru/akran yardımı, moderasyon, davetli gruplar, haftalık kulüp/özel ders hizmeti. |
| A11 | Hak ve ticaret | Sandboxta doğru checkout/iptal/iade/entitlement, doluluk ve yönetim. |
| A12–A13 | Test, pilot, yayın | Gerçek hedef öğrencilerle kullanım ve ödeme isteği; erişilebilirlik, güvenlik, destek ve iş yükü kapıları. |

**Önemli:** Aşamalar arasında risklere göre küçük düzeltme dilimleri planlanabilir, ancak denetimden sonra otomatik geliştirmeye başlamıyorum. Ürün araştırması, mimari ve kod geliştirme birbirine karıştırılmamalıdır. Mevcut açıkları öğrenci verisi veya ücretli ürünle açmadan önce kapatacağız.

## 13. Aşama kapanış kaydı

- **Tamamlanan:** GitHub temel sürüm doğrulaması, ürün/ekran envanteri, mimari/DB/API, eğitim, UI/UX, topluluk/ticaret, güvenlik ve bağımlılık taraması, CI kayıtları ve izole HTTP/build kontrolleri, öncelikler ve bu rapor.
- **Eksik kalan doğrulama:** Görsel manuel tarayıcı kontrolü, gerçek test DB ve OAuth, canlı ödeme/rezervasyon, gerçek cihaz/ekran okuyucu, dinamik güvenlik ve içerik uzmanı/öğrenci değerlendirmesi. Bunlar daha sonraki ilgili aşamalara taşınmıştır.
- **GitHub:** Değişiklik, commit, PR, yeni dağıtım ve gerçek bilgi erişimi yapılmadı. Sabitlenen referans commit `98bc3056`.
- **Sırada:** Aşama 02 — pazar, rakipler, kullanıcı ihtiyaçları ve görsel ilham araştırmasını derinleştir; hedef segment ve test edilecek ürün hipotezleri için rapor hazırla.
- **Geçiş:** Proje sahibinin Aşama 02 komutu bekleniyor.
