# Türkçe Akademi — TODO
> **Güncel yürütme planı:** Bu TODO arşiv/backlog kaydıdır. Ürün kapsamı, üyelik, kurs satışı, tasarım ve sıradaki teslimatlar için [docs/PROJECT_EXECUTION_PLAN.md](docs/PROJECT_EXECUTION_PLAN.md) geçerlidir.


## [x] Türkçe Akademi’nin profesyonel ana sayfası
- [x] Ziyaretçi, Türkçe Akademi’nin yabancılara yönelik bir çevrim içi Türkçe eğitim platformu olduğunu ilk ekranda anlayabiliyor.
- [x] Sayfa; ana navigasyon, kişisel öğretmen güven alanı, ders modelleri, seviye rotası, ücretsiz notlar ve net başvuru çağrısı içeriyor.
- [x] Tasarım mobil ve masaüstünde duyarlı; lacivert, krem, safran sarısı ve kiremit renklerinden oluşan editoryal akademi kimliği korunuyor.

## [x] Ders ve seviye keşfi
- [x] Ziyaretçi A1’den C1’e seviyeleri ve konuşma, günlük Türkçe, akademik Türkçe gibi ders modellerini görebiliyor.
- [x] Ders başvurusu CTA’sı sayfanın birden fazla yerinden erişilebilir.

## [x] Ücretsiz seviye tespit testi
- [x] Ziyaretçi testi açabiliyor, 4 soruyu adım adım yanıtlayabiliyor ve ilerleme göstergesini görebiliyor.
- [x] Test tamamlandığında sonuç seviyesi ve kısa çalışma önerisi gösteriliyor.
- [x] Test, ileride otomatik puanlama ve öğrenci profiline bağlanabilecek ayrı bir bileşen olarak uygulanmış durumda.

## [x] Ders başvuru formu
- [x] Ziyaretçi ad, e-posta, Türkçe seviyesi, öğrenme amacı ve not bilgisini gönderebiliyor.
- [x] Form gönderildiğinde kullanıcıya başarı mesajı gösteriliyor ve form kapanıyor.
- [x] Başvurular tRPC üzerinden doğrulanıp yönetilen MySQL veritabanındaki `applications` tablosuna kaydediliyor.

## [x] Geleceğe hazır platform temeli
- [x] Öğrenci paneli, içerik kütüphanesi, ilerleme takibi, canlı ders ve ödeme gibi gelecek özellikleri görünür biçimde konumlandırıldı.
- [x] Route manifesti kaynak rotalarıyla uyumlu ve `/manus-routes.json` üzerinden JSON olarak servis ediliyor.
- [x] Başvuru kayıtlarını veritabanına kaydetme.
- [x] Seviye testi sonuçlarını e-posta, puan, seviye ve cevap JSON’u ile `test_attempts` tablosuna kaydetme.
- [ ] Öğrenci hesabı, içerik yönetimi, ödeme ve canlı ders modülleri.

## [x] Dolu iç sayfalar ve gerçek test verisi
- [x] `/dersler` sayfası ders rotaları, kapsam, süre ve yöntem detaylarıyla oluşturuldu.
- [x] `/notlar` sayfası altı özgün Türkçe öğrenme notu, haftanın seçkisi ve e-posta alanıyla oluşturuldu.
- [x] `/seviye-testi` sayfası; 20 soruluk genel seviye tespit sınavı ile birlikte dil bilgisi, kelime, okuma-anlama ve günlük iletişim olmak üzere beş ayrı gerçek test akışı içeriyor.
- [x] Genel sınavda A1, A2, B1 ve B2 düzeyleri beşer soruyla; dil bilgisi, zamanlar, hâl ekleri, bağlaçlar, koşul yapıları, kelime/ifade bilgisi ve paragraf-anlama alanlarıyla dengeli biçimde ele alınıyor.
- [x] Test akışlarında farklı soru sayısı, süre, beceri hedefi, puanlama ve sonuç açıklaması gösteriliyor.
- [x] Tüm test türlerinin sonuçlarını `test_attempts` içinde test türü, toplam soru sayısı ve giriş yapmış kullanıcı hesabıyla ilişkilendirmek; eski kayıtları geriye dönük korumak.
- [x] Yeni sayfalar route manifestine eklendi ve her biri HTTP 200 olarak doğrulandı.

## [x] CEFR uyumlu ön değerlendirme
- [x] A1-B2 maddeleri CEFR’in iletişimsel “can-do” yaklaşımına göre kademelendirildi.
- [x] Test ekranında her sorunun seviyesi ve ilgili iletişim hedefi görünür hale getirildi.
- [x] Sonuç ekranına CEFR ile eşleştirme açıklaması ve resmî sertifika/onay olmadığına dair doğru kapsam notu eklendi.
- [x] Council of Europe kaynakları ve doğrulama sınırları `CEFR_ALIGNMENT.md` içinde belgelendi.

## [x] Animasyonlu hero ve bölüm deneyimi
- [x] Hero alanına kültür odaklılık ve kendi hızında ilerleme mesajlarını taşıyan yüzen bilgi etiketleri eklendi.
- [x] Kâğıt illüstrasyonu, güneş, rota noktaları ve bölüm girişleri için sakin ve erişilebilir motion sistemi eklendi.
- [x] Ders ve not kartlarına hover yükselmesi, rota satırlarına etkileşim ve CTA butonlarına ışık geçişi eklendi.
- [x] `prefers-reduced-motion` tercihi desteklendi.

## [x] İlk öğrenme içerik kütüphanesi
- [x] `/ogrenme` rotası A1-C1 seviyeleri arasında filtrelenebilen kısa ders kartlarıyla oluşturuldu.
- [x] Dersler konuşma, dil bilgisi ve okuma becerilerine göre gerçek Türkçe örneklerle hazırlandı.
- [x] Her derse anahtar kelime, Türkçe/İngilizce örnek, öğrenme hedefi ve mini çoktan seçmeli pratik eklendi.
- [x] Mini pratikte doğru/yanlış açıklaması ve tekrar deneme durumu eklendi.
- [ ] Ders tamamlanma, süre, tekrar listesi ve öğretmen geri bildirimlerini kullanıcı hesabına bağlamak.

## [x] A1 içerik kalite kapısı
- [x] 12 A1 ünitesinin hedef, dört beceri çıktısı, dinleme/okuma materyali, okuma kontrolü ve yazma ölçütleri için otomatik bütünlük testi eklendi.
- [x] A1-1 referans dersinin rota bağlantısı, soru yapısı, cevap sınırları, dinleme/okuma metinleri ve “Memnun oldum” hedefi doğrulandı.
- [x] A1 rota görünümü, mobil kütüphane ve `a1-tanisma` referans ders oynatıcısı önizleme smoke testiyle doğrulandı; eski kimlik eşleşmesi düzeltildi.
- [x] Uzman incelemesinin ilk revizyon paketi: içerik alanı tabanlı yazma rubriği, üç eksik A1 ders bağlantısı, kritik metin/çeldirici ve görev hizalamaları uygulandı; 12 test başarılı.
- [x] İkinci uzman revizyon paketi: A1-3/A1-6/A1-8/A1-9/A1-10/A1-11/A1-12 görev ve rubrik hizalamaları tamamlandı; yazma eşleşmesi sözcük/ifade sınırları ve ayrı cümle kapsamıyla güçlendirildi.
- [x] A1-1 ve 12 ünite için ikinci dil, pedagojik uygunluk, çeldirici kalitesi, kapsayıcılık ve doğal yazma varyantı incelemesi tamamlandı; kalite kapısı GEÇER.
- [x] İkinci tur regresyonlarıyla toplam 13 test, TypeScript kontrolü ve production build doğrulandı.

## [ ] Ürün genişleme yol haritası — uzman araştırması sonrası

Ayrıntılı kararlar ve kaynaklar: `docs/product-architecture-expert-review.md`. Bu bölüm A1 kalite kapısından sonra uygulanır; yayınlama, domain bağlama veya internete açma içermez.

### P0 — ilk kodlama dalgası: öğrenme akışı ve güvenlik

- [x] **Navigasyon sözleşmesi:** `/ogrenme`, `?level=A1&unit=...` ve `?lesson=...` URL’leri deep-link, refresh, Back, Forward, Escape ve Kapat ile aynı ekran durumunu üretir.
  - Kabul: `pushState` ders açılışında, `replaceState` kanonikleştirmede, `popstate` ekranı yeniden kurmada kullanılır; Back/Forward smoke testleri geçer.
- [x] **Erişilebilir ders modalı:** açılış odağı, Tab/Shift+Tab odağı, Escape, inert/aria-hidden arka plan, aria-modal, scroll lock ve kapanınca tetikleyiciye focus-return çalışır.
  - Kabul: axe/klavye testlerinde kritik hata yok; reduced-motion tercihi ve 200% zoom bozulmaz.
- [x] **Gerçek sonraki ders:** `onNext` rota sırasındaki ilk erişilebilir derse gider; son derste modal kapanışıyla anlamlı sınır durumu gösterir.
  - Kabul: A1-1 → A1-2 geçişi ve son ders sınırı testle doğrulanır; sabit `a1-tanisma` fallback’i yoktur.
- [x] **Server-side lesson güvenliği:** `lessonProgress.complete`, katalog allowlist’i, sıralı A1/A1-tamamlama önkoşulu ve idempotency doğrulaması yapar.
  - Kabul: istemci kilidini atlayan istek tamamlanamaz; geçersiz lesson/activity reddedilir; tekrar istek duplicate üretmez.
- [x] **Public mutation abuse koruması:** başvuru ve seviye testi uçlarında input/payload limiti, IP/route rate limit, exact duplicate suppression ve PII’siz hata yanıtı bulunur.
  - Kabul: limit/rate-limit testleri geçer; e-posta, serbest metin veya token loglara yazılmaz.
- [x] **Kontrol kapısı:** P0 değişiklikleri sonrası `pnpm check`, `pnpm test`, `pnpm build` ve HTTP Preview smoke testleri geçer.

### P1 — 31–60 gün: ilerleme, profil ve davetli pilot

- [ ] **İlerleme veri sözleşmesi:** `learner_progress`, `skill_evidence` ve minimum `learning_events` tabloları; skill, activity/attempt, criterion result, rubric/content version ve `reviewDueAt` alanlarıyla migration olarak eklenir.
- [ ] **Beceri bazlı A1 ilerlemesi:** A1-1, A1-2, A1-3 ve A1-12’de dinleme, konuşma, okuma ve yazma kanıtları “başlangıç/çalışılıyor/kanıtlandı/tekrar önerilir” durumlarına ayrılır.
- [ ] **Tekrar kuyruğu:** “Devam et” son etkinliğe, “Tekrar” yeni denemeye bağlanır; ilk 1–3–7 günlük retrieval pilotu ölçümlenir.
- [ ] **Profil ve gizlilik:** takma ad/görünen ad, arayüz dili, hedef, seviye ve bildirim tercihleri isteğe bağlıdır; veri görünürlüğü, export, delete ve guest merge akışları vardır.
  - Kabul: misafir aktarımı yalnız örnek ilerlemeyi taşır; localStorage’da e-posta veya serbest metin bulunmaz.
- [ ] **Davetli sınıf içi Topluluk:** `classes`, `channels`, `memberships`, `posts`, `comments`, `reports`, `blocks`, `notifications` ve `audit_events` için kapsamlı olmayan ilk migration ve RBAC eklenir.
  - Kabul: yalnız davetli sınıf/kanal içi metin gönderisi ve tek katman yorum çalışır; rapor, engelleme, mute, görünürlük ve moderasyon audit’i olmadan yayınlanmaz.
- [ ] **Düşük baskılı ödül:** beceri kanıtına bağlı tek rozet ve isteğe bağlı kişisel hedef eklenir; leaderboard, kayıp-seri, rastgele kutu ve parasal ödül eklenmez.
  - Kabul: rozet server-side kanıtla üretilir; reduced-motion, sessiz mod, opt-out ve klavye kullanımında çalışır.

### P2 — 61–90 gün: kontrollü beta ve öğretmen sınırı

- [ ] Atanmış sınıf kapsamlı salt-okunur öğretmen görünümü ve `user/teacher/content-editor/support-readonly/admin` RBAC matrisi eklenir.
- [ ] Moderasyon kuyruğu; rapor kategorisi, karar gerekçesi, SLA, itiraz, blok/mute, spam limiti ve audit kaydıyla tamamlanır.
- [ ] Server-only, sürümlü içerik manifesti `publishedAt`, `locale`, `skill`, `rubricVersion` alanlarıyla ders tamamlanmasına bağlanır.
- [ ] A1-12 dört becerili portfolyo görevi olur; A2 erişimi kanıt paketi ve uzman kontrolüyle kontrollü beta olarak etiketlenir.
- [ ] CI kapısına Playwright/axe, auth matrix, IDOR, rate-limit, migration rollback/restore, reduced-motion, düşük bant genişliği ve ses yokluğu testleri eklenir.
- [ ] 10–20 davetli kullanıcıyla kapalı önizleme yapılır; ilk görev başarısı, erişilebilirlik, veri güvenliği, rapor yanıt süresi ve 7/30 günlük geri dönüş ölçülür.

### Kapsam dışı / sonraya bırakılanlar

- [ ] İlk pilotta herkese açık sosyal akış, özel mesaj, dosya/ses/video yükleme, herkese açık profil ve arama motoru indekslemesi açılmamalı.
- [ ] Mikroservis, yeni parola kimlik sistemi, AI öğretmen/ölçme kararı, resmi CEFR sertifikası, leaderboard ve kayıp-seri mekanizması P0/P1 kapsamında değildir.

## [ ] Uygulanabilir yol haritası kapsam güncellemesi

### Kapsam dışı ve demo dürüstlüğü

- [ ] Supabase/backend hizmetleri, gerçek hesap ve kalıcı kullanıcı verisi, gerçek ödeme, öğretmen profili, öğretmen takvimi/rezervasyon, seans paketi ve canlı öğretmen hizmetleri bu sürümde çalışan özellik gibi gösterilmemeli; backlog’da ertelenmeli.
- [ ] Yayınlama, domain bağlama veya internete açma yapılmamalı; yalnız Preview ortamı kullanılmalı.

### Dilim kalite kapısı

- [ ] Her dilim için sıralama korunmalı: önce kabul kriteri, sonra test senaryosu, sonra uygulama.
- [ ] Her dilim sonrasında `pnpm check`, ilgili testler, `pnpm build`, manuel akış, mobil görünüm, klavye erişimi ve demo dürüstlüğü kontrol edilmeli.
- [ ] Test/build başarısızsa sonraki dilime geçilmemeli; başarılı dilimin değişen dosyaları, test sonucu, bilinen sınırlamaları ve sonraki adımı takip notuna yazılmalı.

### P0 kodlama sırası

- [ ] İstemci URL durumu ve kanonik `/ogrenme` sözleşmesi tamamlanmalı.
- [ ] Ders açılışı/kapanışı, `pushState`/`replaceState`, `popstate`, Back/Forward ve deep-link tamamlanmalı.
- [ ] Modal focus-on-open, focus trap, Escape, inert arka plan, scroll lock ve focus-return tamamlanmalı.
- [ ] Müfredat sırasından gerçek `nextLesson` geçişi tamamlanmalı.
- [ ] Server-owned lesson allowlist, A1 önkoşulu, idempotent tamamlanma ve Zod/tRPC hata sözleşmesi tamamlanmalı.
- [ ] P0 kalite kapısı geçmeden A1 içerik genişletmesi, kelime defteri veya topluluk prototipi kodlanmamalı.

### A1 içerik hattı — Ünite 5–6

- [ ] P0 sonrası Ünite 5 yemek/alışveriş/miktar/fiyat/sipariş ve Ünite 6 hobiler/tercihler/davetler/genel tekrar/bütünleşik A1 görevleriyle tamamlanmalı.
- [ ] Her ders hedef, tahmini süre, bağlam, kelime, dil yapısı, fark etme, kontrollü pratik, okuma, dinleme, konuşma, yazma ve yansıtma bölümlerini içermeli.
- [ ] Açık uçlu konuşma/yazma görevleri kesin otomatik yeterlilik sonucu vermemeli; yönerge, öz değerlendirme ve ileride öğretmen geri bildirimi alanı sunmalı.
- [ ] Yol haritasındaki 24 ders hedef envanteri mevcut A1 rota kimlikleriyle çakışmayacak şekilde doğrulanmalı.
- [ ] A1 içerik uzman kapısı; dil doğruluğu, doğallık, A1 uygunluğu, görev–materyal–değerlendirme hizası, dört beceri dengesi, tek doğru cevaplı etkinlik cevap anahtarı ve kapsayıcılığı yeniden doğrulamalı.

### Telif güvenli araştırma ve ses hattı

- [ ] Telifli kitap sayfaları, alıştırmaları, cevap anahtarları, görselleri, uzun metinleri ve sesleri depoya kopyalanmamalı; yalnız konu sırası, dilbilgisi kapsamı, görev türü ve pedagojik yapı incelenmeli.
- [ ] Her araştırma kaydı kaynak adı, URL, erişim tarihi, lisans/telif durumu, yararlanılan fikir ve depoya alınmayan içeriği belirtmeli.
- [ ] Açık lisans/kamu malı kaynaklarda lisans, atıf ve türev kullanım koşulları kaydedilmeli; lisansı belirsiz medya kullanılmamalı.
- [ ] Ses önceliği özgün kayıt, izinli kayıt veya uygun CC0/CC ses olmalı; rastgele YouTube indirmesi ve telifli kitap sesi kullanılmamalı.
- [ ] Her ses için metin, kaynak/üretici, kayıt tarihi, lisans, atıf, kullanım kapsamı, hız, seviye, kalite kontrolü ve format kaydı tutulmalı.
- [ ] Ses yoksa arayüz bunu dürüstçe belirtmeli; erişilebilir metin ve cihaz TTS alternatifi göstermeli.

### Kelime hedefleri ve kart sözleşmesi

- [ ] A1 5–8 yeni + 10–15 tekrar; A2 6–10; B1 8–12; B2 10–15; C1 10–15 günlük değerleri yalnız ürün/pilot başlangıç varsayımı olarak etiketlenmeli; resmi CEFR şartı veya sertifika sonucu gibi sunulmamalı.
- [ ] Öğrenci günlük hedefi azaltıp artırabilmeli; arayüz kesin sayı değil öneri, tamamlanan ve tekrar bekleyen dilini kullanmalı.
- [ ] Kelime kartı lemma/temel biçim, sözcük türü, açıklama, arayüz anlamı, özgün örnek, kalıp/eşdizim, çekim/ünlü uyumu notu, telaffuz/lisanslı ses, seviye, tema ve aralıklı tekrar durumunu desteklemeli.
- [ ] Kelime sayımı yüzey biçimleri yerine pedagojik lemma ve kalıplarla yapılmalı; hedefler pilotta hatırlama, tamamlanma ve bırakma verisiyle ayarlanmalı.

### Takip notu şablonu

- [ ] Her tamamlanan dilim için değişen dosyalar, çalıştırılan testler ve sonuç, bilinen sınırlamalar ve sonraki adım yazılmalı.

## 2026-12-18 — Onaylı gerçek akademi yürütmesi

Güncel plan: [`docs/academy-execution-plan-2026-12.md`](docs/academy-execution-plan-2026-12.md)

### [ ] P1 — İlerleme ve beceri kanıtı omurgası
- [x] `profiles`, `learner_progress`, `skill_evidence`, `learning_events` veri sözleşmeleri migration/schema olarak eklenmeli.
- [x] Ders, etkinlik, deneme, beceri, kriter, rubrik sürümü ve içerik sürümü ayrıştırılmalı.
- [x] Server-side ownership, idempotency ve katalog allowlist testleri eklenmeli.
- [x] Profil tercihleri, veri görünürlüğü, export/delete ve guest merge sınırları yazılı ve testli.

### [ ] P2 — A1 beceri rotası ve tekrar
- [x] A1-1, A1-2, A1-3 ve A1-12 için dört becerili evidence akışının server sözleşmesi ve eksik beceri API’si açıldı.
- [ ] `needs_review` durumu ile açık uçlu yazma/konuşma görevleri korunmalı.
- [x] 1–3–7 günlük tekrar kuyruğunun server planlama ve due-list API’si eklendi; istemci “Devam et/Tekrar” yüzü sonraki dilimde.
- [ ] A1 Ünite 5–6 içerik kalite kapısından geçirilmeli.

### [ ] P3 — Profil, gizlilik ve davetli topluluk
- [x] Server-side profil ve export/delete akışları eklendi; guest merge yalnızca sınırlı örnek ilerleme taşıyor.
- [x] Davetli sınıf/kanal migrationı, aktif üyelik kontrollü text-only gönderi, tek katman yorum ve temel RBAC eklendi.
- [ ] Report/block/mute/audit hazır olmadan public feed açılmamalı.

### [ ] P4–P6 — Öğretmen, ticari katman ve uluslararasılaşma
- [x] Atanmış öğrenci kapsamlı salt-okunur öğretmen görünümü, aktif assignment kontrolü, ayrı `teacher` rolü ve auditli rubrik geri bildirimi server API olarak eklendi; öğretmen UI, görev atama ve SLA kuyruğu sonraki dilimde.
- [x] Plan/entitlement sözleşmesi, webhook event idempotency modeli ve canlı ders/rezervasyon veri şeması eklendi; gerçek sağlayıcı checkout, iade/iptal ve canlı toplantı entegrasyonu sonraki dilimde.
- [ ] Tek hedef pazar için çok dilli arayüz ve öğretmen denetimli kişiselleştirme.

Her dilim kabul kriteri → test → uygulama → check/test/build → mobil/klavye kontrolü → ayrı commit sırasıyla ilerletilecek.
