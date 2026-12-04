# Türkçe Akademi — Teknik Katman ve Veri Sözleşmesi İncelemesi

**İnceleme amacı:** Yalnızca mimari değerlendirme. Kod geliştirilmemiş, mevcut dosyalara yeni özellik eklenmemiştir.

**İncelenen kaynaklar:**
- `docs/product-architecture-blueprint.md`
- `docs/ux-architecture-and-e2e-plan.md`
- `README.md`
- `client/src/App.tsx`
- `client/src/pages/LearningLibrary.tsx`
- `client/src/pages/LevelTest.tsx`
- `client/src/pages/Profile.tsx`
- `client/src/pages/Community.tsx`
- `client/src/lib/trpc.ts`
- `server/routers.ts`
- `server/_core/trpc.ts`
- `server/_core/context.ts`
- `server/db.ts`
- `server/learningCatalog.ts`
- `drizzle/schema.ts` ve `drizzle/*.sql` migration’ları

## 1. Güçlü yanlar

### 1.1 Öğrenme rotası için temel server-side sınır mevcut

`server/routers.ts` içindeki `lessonProgress.complete` public bir istemci kilidine güvenmiyor; ders kimliğini server-owned `learningCatalog` üzerinden doğruluyor ve `canCompleteLesson` ile A1 sırasını kontrol ediyor. Bu, blueprint’in “istemci kilidi güvenlik sınırı değildir” ilkesine doğru yönde uyuyor. `lesson_progress` üzerindeki `(userId, lessonId)` unique index’i de tekrar tamamlamayı veri tabanı düzeyinde sınırlıyor.

### 1.2 Temel kullanıcı sahipliği kontrolleri doğru yönde

`lessonProgress.mine` ve `testAttempts.mine` yalnızca `ctx.user.id` ile sorgu yapıyor. İstemciden keyfi bir `userId` alınmaması, başka kullanıcının ilerleme veya test geçmişini doğrudan okumayı engelliyor. `protectedProcedure` ve `adminProcedure` ayrımı da temel auth kapısı sağlıyor.

### 1.3 URL state için önemli bir başlangıç uygulanmış

`LearningLibrary` `level`, `unit` ve `lesson` query parametrelerini okuyup `pushState`, `replaceState` ve `popstate` kullanıyor. Ders açılışının history’ye eklenmesi, modal kapanışında geri gitme ve Back/Forward ile state yeniden kurulması blueprint’teki URL sözleşmesinin önemli bir kısmını karşılıyor. Kilitli veya geçersiz state için canonical düzeltme yapılması da olumlu.

### 1.4 tRPC input doğrulaması ve bazı sınırlandırmalar var

Router input’larında Zod kullanılıyor; ad, e-posta, not, ders kimliği, puan, soru sayısı ve cevap dizisi için uzunluk/aralık kısıtları bulunuyor. `testAttempts.create` içinde `score <= totalQuestions` kontrolü olması, en azından açıkça hatalı bir payload’ı engelliyor. Bu, blueprint’in Zod sözleşmesi ve payload sınırı hedefleri için bir temel oluşturuyor.

### 1.5 Migration geçmişi izlenebilir ve FK/unique ilişkileri kullanılmış

Migration’lar Drizzle journal ve snapshot’larla sıralı biçimde tutuluyor. `test_attempts.userId -> users.id` için `set null`, `lesson_progress.userId -> users.id` için `cascade` davranışları açık. Progress unique index’i ve lazy DB pool yaklaşımı operasyonel açıdan düşünülmüş kararlar.

### 1.6 UX ile mimari niyetin bazı bölümleri tutarlı

Public route’ların önemli bölümü (`/`, `/dersler`, `/seviye-testi`, `/mufredat`, `/notlar`, `/ogrenme`, `/yazma`, `/konusma`, `/profil`, `/topluluk`, `/yonetim`) App router’da mevcut. Topluluk sayfası public sosyal akış açmak yerine davetli/moderasyonlu pilotu anlatıyor. Seviye testi sonucu da resmî sertifika olmadığını belirtiyor. Bu, blueprint/UX planındaki “ticari ve seviye dürüstlüğü” kararlarıyla uyumlu.

## 2. Riskler ve mevcut kod–blueprint farkları

### 2.1 Route yüzeyi blueprint ile eksik ve korumasız

Blueprint’te `/topluluk/sinif/:id`, `/destek`, `/ogretmen`, `/planlar`, `/odeme`, `/yonetim/basvurular`, `/yonetim/icerik` ve `/yonetim/moderasyon` ayrımları var. `App.tsx` yalnızca genel `/topluluk` ve `/yonetim` rotalarını tanımlıyor; sınıf kapsamı, destek/ticaret ve yönetim alt sınırları route seviyesinde yok. Daha önemlisi App router’da auth/role guard bulunmuyor; koruma yalnız ilgili tRPC çağrısına bırakılmış. Bu, UI’da korumalı sayfanın içeriğinin yanlışlıkla görünmesi, deep-link ve erişim davranışının belirsiz kalması riskini doğuruyor.

### 2.2 React route state canonical sözleşme olarak merkezileştirilmemiş

Blueprint, canonical parse/serialize fonksiyonlarını açıkça isterken `LearningLibrary` kendi içinde `URLSearchParams` ile parse/serialize yapıyor. `sample=1` UX planında tanımlı olmasına rağmen `LearningLibrary` için ayrı bir canonical state sözleşmesi yok. `lesson` için istemci datası (`a1-1`) ile server katalogundaki örnek ders kimliği (`a1-tanisma`) arasında adlandırma farkı var; guest sample ve guest merge davranışı bu iki kimliğin eşleşmesine bağımlı. Query parametrelerinin geçersiz kombinasyonları, sample modu, oturum açma sonrası geri dönüş ve modal focus return için tek bir doğrulanabilir veri tipi bulunmuyor.

### 2.3 Completion sözleşmesi blueprint’ten daha zayıf

Blueprint ve UX planında tamamlanma; activity’ler, server-side kriterler, skill evidence, içerik sürümü ve gerektiğinde uzman incelemesiyle ilişkilendiriliyor. Mevcut server mutation yalnızca `lessonId` alıyor ve katalogdaki sıralamayı kontrol ediyor. İstemci ise mini test, yazma metni, checkbox ve role-play durumlarını local React state’inde tutuyor; bunlar server’a kanıt olarak gönderilmiyor. Dolayısıyla mutation çağrısını bilen bir istemci, ders sırasını sağladığı sürece etkinlikleri gerçekten tamamlamadan dersi tamamlayabilir. `completedAt` dışında `in_progress`, `needs_review`, `locked`, `unavailable`, attempt/evidence veya içerik sürümü modeli yok.

### 2.4 Guest merge gerçek bir merge sözleşmesi değil

İstemci yalnızca `localStorage` içinde `turkce-akademi-a1-sample-complete` bayrağı tutuyor ve oturum açınca `lessonProgress.complete({ lessonId: "a1-tanisma" })` çağırıyor. Blueprint’in minimal guest merge ilkesiyle uyumlu bir yön olsa da, server’da merge işlemini açıkça tanımlayan, tek kullanımlık/idempotent bir sözleşme, source/session bağlamı veya yalnız izin verilen sample ilerlemesini kanıtlama mekanizması yok. İleride localStorage kapsamı genişlerse e-posta, serbest metin veya hassas veri sızdırma riski doğar.

### 2.5 Test API’si istemciye güveniyor ve PII’yi gereksiz taşıyor

`testAttempts.create` public ve e-posta zorunlu. İstemci `score`, `level`, `answers` ve `totalQuestions` gönderiyor; server cevapları yeniden hesaplamıyor, soruları server-owned bir test manifestiyle karşılaştırmıyor ve placement sonucunu doğrulamıyor. Bu nedenle skor/level spoof edilebilir. Public endpoint rate limit veya abuse kontrolü olmadan spam ve e-posta listesi büyütme vektörü taşıyor. `test_attempts.email` ile `answers` düz metin olarak saklanıyor; blueprint’in PII sınırı ve PII’siz log ilkesi açısından retention, erişim ve maskeleme kararı yok. Authenticated kullanıcı için e-posta yerine güvenilir session user bağının öncelikli olması gerekir.

### 2.6 RBAC blueprint’teki rolleri karşılamıyor

Schema `users.role` için yalnızca `user` ve `admin` değerlerine izin veriyor. Blueprint ise ücretsiz/destekli üye, öğretmen, yönetici ve moderatör ayrımı; öğretmenin yalnız atanmış sınıf/öğrenci kapsamını görmesini; admin/moderasyonun ayrıştırılmasını istiyor. Mevcut `adminProcedure` yalnızca `role === 'admin'` kontrol ediyor; teacher assignment, class membership, entitlement, resource ownership ve moderation scope için middleware veya sorgu filtresi yok. İleride teacher/admin ekranı eklenirse yatay yetki yükseltme ve kapsam dışı öğrenci verisi erişimi riski yüksek.

### 2.7 tRPC router yapısı domain blueprint’ten kopuk

Blueprint `auth`, `catalog`, `lessonProgress`, `skillEvidence`, `profile`, `community`, `entitlements`, `admin` router’larını öngörüyor. Mevcut yapı `applications`, `testAttempts`, `lessonProgress` ve `admin` ile sınırlı; profile, catalog, evidence, community ve entitlement sınırları yok. `applications` ve `testAttempts` gibi operasyonel alanlar admin altında yalnız query olarak tekrar açılıyor. Zod input var fakat tRPC output şemaları, ortak error contract’ı, PII’siz hata/log policy’si ve idempotency key sözleşmesi açıkça tanımlı değil.

### 2.8 Migration sırası P1 mimarisiyle uyuşmuyor

Blueprint’in ilk P1 migration seti `profiles`, `learner_progress`, `skill_evidence`, `learning_events`; topluluk migration’ları ayrı fazda; ödeme tabloları sağlayıcı seçilmeden dondurulmamalı. Mevcut sıra ise users → applications → test_attempts → test_attempts alan genişletmesi → lesson_progress. `profiles` yok, `lesson_progress` blueprint’teki `learner_progress`/evidence modelinin yerini tutmuyor, activity ve event kayıtları yok. Migration journal teknik olarak sıralı olsa da ürün fazı sırasını ve geriye dönük veri dönüşümünü temsil etmiyor. `drizzle/relations.ts` de gerçek relation tanımları içermiyor.

### 2.9 Progress idempotency kısmen var, atomik sözleşme net değil

Unique index ve ön okuma duplicate tamamlamayı azaltıyor; ancak concurrent request altında davranışın tek bir transaction/upsert sözleşmesiyle belgelenmediği görülüyor. `onDuplicateKeyUpdate` mevcut satırın `completedAt` değerini güncelliyor; mutation sonucunun `alreadyCompleted` hesabı yarış durumuna göre değişebilir. Completion’ın kriter doğrulama, evidence yazma ve event üretme ile birlikte atomik olması gerekecek.

### 2.10 Public mutation’larda rate limit, abuse ve güvenlik başlıkları eksik

Blueprint API katmanında rate limit ve payload sınırı ister. Zod limitleri olsa da `applications.create` ve `testAttempts.create` için IP/session/email tabanlı rate limit, idempotency, captcha/abuse sinyali, audit veya retention yaklaşımı görünmüyor. `db.ts` hata durumunda ham DB hatasını console’a yazıyor; uygulama katmanında PII içerebilecek payload’ların loglanmamasına dair merkezi politika yok.

### 2.11 Profil gerçek veri sözleşmesi değil

`Profile.tsx` ilerleme ve test geçmişini gerçek tRPC query’lerinden alıyor; ancak blueprint’in profil alanları (hedef, başlangıç seviyesi, bildirim tercihi, görünürlük, hesap yöntemi) schema’da yok. Ekrandaki hedef, dil ve görünürlük statik metin. Veri görüntüleme/dışa aktarma/silme/hesap kapatma sözleşmeleri yok. `user.name || user.email` doğrudan ekrana konuyor; görünen ad/takma ad ve e-posta görünürlüğü ayrımı tanımlanmamış.

### 2.12 Community yalnızca açıklama sayfası; güvenlik modelini uygulamıyor

`Community.tsx` pilot sınırlarını doğru anlatıyor, ancak classes/channels/memberships/posts/comments/reports/blocks/notifications/audit_events tabloları ve API’leri yok. Bu yüzden davetli kullanıcı, kanal scope’u, moderasyon kararı, mute/block ve audit kabul kriterleri henüz test edilebilir değildir. Bu yüzeyin “önizleme/kapı” olarak kalması doğru; fakat public post açılması şu an veri sözleşmesi olmadan mümkün görünmemelidir.

## 3. Geliştirme başlamadan önce kesinleştirilmesi gereken kararlar

Aşağıdaki kararlar onaylanmadan yeni ürün özelliği veya yeni veri modeli geliştirilmemelidir.

### Karar 1 — Canonical route state ve route matrisi

`/ogrenme` için izin verilen parametreler (`level`, `unit`, `lesson`, `sample`), varsayılanlar, geçersiz kombinasyonların canonical sonucu, history davranışı ve focus/scroll kuralları tek bir parse/serialize sözleşmesinde dondurulmalı; public/member/teacher/admin route’ları ve guard davranışı matrise yazılmalıdır.

**Kabul kriteri:** Aynı input URL server/client testlerinde aynı normalized state’i üretir; refresh, Back/Forward ve deep-link korunur; kilitli ders URL ile tamamlanamaz; `/topluluk/sinif/:id`, yönetim alt rotaları ve destek rotaları için beklenen auth/role sonucu belirlenir; modal kapanınca tetikleyici focus’a döner.

### Karar 2 — İçerik manifesti ve kimlik standardı

Client lesson verisi ile server learning catalog tek versioned manifest kaynağına bağlanmalı; `a1-1` ve `a1-tanisma` gibi kimlik farkları, level/unit/lesson/activity hiyerarşisi ve yayın durumu kesinleştirilmeli.

**Kabul kriteri:** Her route lesson ID’si server manifestinde tekil olarak bulunur; manifest sürümü completion/evidence kayıtlarına yazılır; unpublished/locked/unavailable durumları API’de ve UI’da aynı görünür; client datası ile server datası için CI doğrulaması vardır.

### Karar 3 — Completion, Attempt ve Evidence veri sözleşmesi

`learner_progress` ile `skill_evidence`, `attempts`, `learning_events` arasındaki ilişki; durum enum’ları, activity kriterleri, rubrik ve uzman inceleme ihtiyacı tanımlanmalı. Ders tamamlama mutation’ı istemci checkbox’ına değil server tarafından doğrulanan kanıta dayanmalı.

**Kabul kriteri:** Activity/attempt/evidence olmadan completion reddedilir; `completed`, `needs_review`, `locked` ve `unavailable` ayrıdır; dört beceri kanıtı ve içerik sürümü erişim kararında sorgulanabilir; aynı completion isteği duplicate progress/event/evidence üretmez.

### Karar 4 — Seviye geçiş ve test güven modeli

Seviye testi yalnız öneri mi üretecek, yoksa erişim için hangi minimum sinyali sağlayacak; skor server’da nasıl hesaplanacak; soru/cevap manifesti ve test attempt retention nasıl yönetilecek kesinleştirilmeli.

**Kabul kriteri:** Server client’ın gönderdiği skor/level’i kabul etmek yerine güvenilir manifestten hesaplar veya açıkça “untrusted self-report” olarak sınırlı tutar; sonuç resmî sertifika olarak kullanılmaz; authenticated attempt user ID’ye bağlanır; guest e-posta akışı opt-in ve rate-limitlidir; answers/PII erişimi ve silme süresi belgelenir.

### Karar 5 — RBAC, membership ve entitlement modeli

`user/admin` yerine blueprint rollerinin (learner/free, supported/paid, teacher, moderator, admin) teknik temsilinin; öğretmen ataması, sınıf/kanal üyeliği, entitlement ve admin/moderator ayrımının nasıl yapılacağı kararlaştırılmalı.

**Kabul kriteri:** Her korumalı query/mutation için role + membership + entitlement + resource ownership kontrolü server-side yapılır; teacher başka sınıf/öğrenci verisini okuyamaz; moderator yalnız moderasyon kapsamını görür; UI guard’ı atlatan direct tRPC çağrısı 401/403 döner; izin senaryoları otomatik testlidir.

### Karar 6 — tRPC domain sınırları ve ortak API sözleşmesi

Router’lar blueprint’teki domain’lere ayrılmalı; input/output Zod şemaları, public/protected/admin prosedürleri, hata kodları, PII’siz mesajlar, pagination, rate limit ve idempotency key standardı yazılmalı.

**Kabul kriteri:** API dokümanında her procedure için actor, input, output, hata, side effect ve ownership tanımı vardır; output şemaları runtime’da doğrulanır; tüm public mutation’lar rate-limit ve payload-limit politikasıyla kapsanır; loglar e-posta/serbest metin/cevap içeriği sızdırmaz.

### Karar 7 — Migration fazı, veri dönüşümü ve rollback

P1 migration sırası `profiles → learner_progress → skill_evidence → learning_events` olarak mı uygulanacak; mevcut `lesson_progress` ve `test_attempts` nasıl dönüştürülecek; topluluk ve ödeme tabloları hangi gate sonrasında eklenecek belirlenmeli.

**Kabul kriteri:** Her migration’ın önkoşulu, backfill’i, backward-compatible deploy sırası, rollback/restore planı ve production smoke testi yazılıdır; yeni schema ile eski uygulama kısa geçiş penceresinde çalışır; ödeme/entitlement şeması sağlayıcı ve webhook idempotency kararı olmadan eklenmez.

### Karar 8 — Profil, guest merge ve veri yaşam döngüsü

Profil alanları, görünen ad/e-posta ayrımı, localStorage’da tutulabilecek tekil guest verisi, merge token/expiry davranışı, dışa aktarma ve silme taleplerinin API sözleşmesi dondurulmalı.

**Kabul kriteri:** Guest merge yalnız önceden tanımlı sample completion taşır; e-posta, serbest metin ve hassas veri localStorage’a girmez; merge tekrarında duplicate oluşmaz; kullanıcı yalnız kendi profilini görür; export/delete/close-account talepleri gerçek backend durumlarıyla raporlanır.

### Karar 9 — Topluluk pilot güvenlik kapısı

Community preview ile gerçek sınıf/kanal API’si kesin ayrılmalı; davet, membership, post/comment, report/block/mute, görünürlük ve audit event kapsamı belirlenmeli.

**Kabul kriteri:** Moderasyon ve audit tabloları/API’leri olmadan public post procedure mevcut değildir; davetsiz kullanıcı özel içeriği okuyamaz veya yazamaz; her moderasyon kararı actor/category/reason/time/content ile audit’e yazılır; tek katman yorum ve pilot kapsamı test edilir.

### Karar 10 — Kalite ve güvenlik gate’i

Blueprint/UX’teki P0/P1 E2E senaryoları route state, authorization, migration sonrası veri, guest merge, idempotency, PII ve erişilebilirlik ile birlikte CI gate’ine bağlanmalı.

**Kabul kriteri:** `pnpm check`, `pnpm test`, `pnpm build`, HTTP route smoke testleri ve kritik E2E senaryoları geçmeden faz ilerlemez; en az 401/403, forged score, locked lesson, cross-user read, duplicate completion ve public-post-without-moderation testleri vardır; 320/375/768/1024/1440 px, klavye, reduced-motion, 200% zoom ve axe kritik ihlal kontrolleri raporlanır.

## 4. Sonuç

Mevcut kod, öğrenme rotası odaklı public prototipi ve temel kullanıcıya ait lesson progress okuma/yazma akışını kurmuş durumda. En güçlü mimari karar, ders sırasının server-side katalogla kontrol edilmesi ve progress için unique sahiplik anahtarı kullanılmasıdır. Ancak mevcut yapı blueprint’in “önce sözleşme, sonra UI” koşulunu henüz karşılamıyor: gerçek P1 tabloları, activity/evidence temelli completion, rol/membership/entitlement matrisi, versioned catalog, guest merge, güvenilir test sonucu ve topluluk audit sınırı eksik. Bu nedenle bir sonraki adım yeni ekran veya özellik geliştirmek değil; yukarıdaki kararları onaylamak, route/API/data contract testlerini yazmak ve migration planını güvenli geçiş adımlarıyla dondurmak olmalıdır.
