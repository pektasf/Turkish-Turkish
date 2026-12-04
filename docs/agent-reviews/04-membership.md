# Türkçe Akademi — Profil ve Ücretsiz/Ücretli Üyelik Mimari İncelemesi

**İnceleme kapsamı:** Ziyaretçi, ücretsiz üye, destekli/ücretli üye, öğretmen ve yönetici yetkileri; profil, gizlilik ve guest merge.

**İncelenen kaynaklar:** `docs/product-architecture-blueprint.md`, `docs/ux-architecture-and-e2e-plan.md`, `README.md`, `client/src/App.tsx`, `client/src/pages/Profile.tsx`, `server/routers.ts`, `server/_core/trpc.ts`, `server/db.ts`, `drizzle/schema.ts`.

**İnceleme türü:** Yalnızca mimari değerlendirme. Kod geliştirilmemiş, mevcut dosyalar değiştirilmemiştir; yalnız bu rapor oluşturulmuştur.

## 1. Yönetici özeti

Blueprint ve UX planı, üyeliği öğrenme çekirdeğinin etrafında katmanlandırıyor: ziyaretçi girişsiz örnek dersi deneyimler; ücretsiz üye A1 rotası, test geçmişi ve temel üretim pratiğini kullanır; ilerleyen üye erişimi beceri kanıtı ve önkoşullarla genişler; destekli/ücretli üye öğretmen geri bildirimi, canlı ders ve atanmış sınıf gibi açık hizmetler alır; öğretmen yalnız atanmış sınıf/öğrenci kapsamını görür; yönetici operasyon, yayın ve moderasyon sınırları içinde çalışır. Profilin de kimlikten çok hedef, seviye, tercih, gizlilik ve erişim özetinin yönetim merkezi olması; guest merge’in yalnız minimal örnek ilerleme taşıması kararlaştırılmıştır.

Mevcut uygulama bu hedefin bazı temel parçalarını taşıyor: public ve member route’ları mevcut, kimliği doğrulanmış kullanıcının kendi ders/test kayıtlarını okuyan protected prosedürler var, admin prosedürü sunucu tarafında rol kontrolü yapıyor ve ders tamamlama idempotent/önkoşul kontrollü tasarlanmış. Ancak uygulama halen starter düzeyinde. `users.role` yalnız `user|admin`; destekli üye, öğretmen, moderatör veya entitlement/membership kavramları yok. Profil tablosu ve profil mutation’ları yok; Profile ekranı sabit metinlerle tercihleri gösteriyor fakat güncelleyemiyor. Guest ilerlemesi ve merge sözleşmesi yok. Ödeme sağlayıcısı, hizmet kapsamı, iptal/iade, webhook/idempotency ve erişim süresi tanımlı değil. Bu nedenle UI’daki bazı metinler blueprint’in hedef durumunu anlatıyor olsa da backend tarafından doğrulanan gerçek yetki veya veri sözleşmesi olarak kabul edilemez.

## 2. Güçlü yanlar

1. **Rol kapısının server-side olması:** `server/_core/trpc.ts` içinde `protectedProcedure` kimliği, `adminProcedure` ise `ctx.user.role === 'admin'` kontrolünü sunucu tarafında yapıyor. Blueprint’in “yetki kontrolü yalnız frontend’de yapılmaz” kuralı için doğru bir başlangıçtır.

2. **Kullanıcı sahipliği sorgu seviyesinde korunuyor:** `testAttempts.mine` ve `lessonProgress.mine`, kullanıcı kimliğini `ctx.user.id` üzerinden alıyor; DB sorguları `userId` ile filtreliyor. Profil verisinin yalnız sahibine gösterilmesi için temel desen doğru.

3. **Ders tamamlama için önkoşul kontrolü var:** `lessonProgress.complete`, katalogdaki dersi doğruluyor ve `canCompleteLesson` ile önceki adımların tamamlanmasını kontrol ediyor. Bu, istemci kilidinin tek güvenlik katmanı olmaması ilkesine uyuyor.

4. **İdempotency yönünde iyi bir başlangıç mevcut:** `lesson_progress` üzerinde `(userId, lessonId)` unique index’i var; DB fonksiyonu mevcut kaydı algılıyor ve duplicate tamamlamayı ayrı raporluyor. Blueprint’in duplicate completion üretmeme beklentisiyle uyumlu.

5. **Public/korumalı ayrımı route yüzeyinde büyük ölçüde görünür:** `App.tsx` blueprint’teki `/dersler`, `/seviye-testi`, `/notlar`, `/mufredat`, `/ogrenme`, `/yazma`, `/konusma`, `/ogrenci-paneli`, `/profil`, `/topluluk` ve `/yonetim` yüzeylerini tanımlıyor. Guest için Profile ekranı bir giriş kapısı gösteriyor; bu UX planındaki P1 beklentisiyle uyumlu bir davranış.

6. **Profil ekranı ürün dilini doğru yönde çerçeveliyor:** `Profile.tsx`, ücretsiz çekirdeği ve ücretli desteği birbirinden ayırıyor; ücretli katmanı öğretmen geri bildirimi, canlı ders ve davetli sınıf olarak anlatıyor. “Daha hızlı CEFR sertifikası” veya otomatik yeterlilik iddiası yok; bu, ticari dürüstlük kararlarıyla uyumlu.

7. **Seviye testinin resmi belge olmadığı yönündeki ürün çerçevesi korunmuş:** Profilde seviye ve sonraki seviye önkoşullu sunuluyor; blueprint’in test sonucunu yalnız öneri saymasıyla genel anlatı uyumlu.

8. **Admin operasyonları en azından temel prosedürlerle ayrılmış:** Başvurular ve tüm test girişimleri admin prosedürü ile listeleniyor. Bu henüz hassas veri/audit açısından yeterli değildir, ancak public erişime açık bırakılmamış olması olumlu.

## 3. Riskler ve mevcut kod–blueprint farkları

### 3.1 Rol, üyelik ve entitlement modeli

- Blueprint beş ayrı operasyonel perspektif gerektiriyor: ziyaretçi, ücretsiz üye, destekli/ücretli üye, öğretmen, yönetici/moderatör. Şema ise `users.role` alanını yalnız `user` ve `admin` olarak tanımlıyor. `teacher`, `moderator`, `supported_member` veya benzeri bir rol/kapsam yok.
- Blueprint üyelikten ayrı şekilde plan, satın alınmış/atanmış hizmet ve kaynak kapsamı bekliyor. `entitlements`, plan, subscription, service assignment, expiry, cancellation/refund veya provider event tabloları yok. Ücretli kullanıcı erişimi server-side doğrulanamaz.
- Tek bir `role` alanına hem hesap rolü hem ticari üyelik konursa yetki karmaşası ve privilege escalation riski oluşur. Öğretmenin içerik editörü/yönetici olmadığı ayrımı da veri modelinde temsil edilmiyor.
- UI metinleri ücretli destek ve sınıf varmış gibi görünse de `server/routers.ts` içinde `entitlements` veya öğretmen/sınıf kapsamı router’ı yok. Bu, UX planındaki “aktifmiş gibi gösterme” ve demo dürüstlüğü açısından risklidir.

### 3.2 Profil ve gizlilik

- Blueprint’in ilk profil alanları (görünen ad/takma ad, arayüz dili, öğrenme hedefi, başlangıç seviyesi, bildirim tercihi, veri görünürlüğü, hesap oluşturma yöntemi) için `profiles` tablosu yok. `users.name`, `email`, `loginMethod` yalnız auth çekirdeği; hedef, seviye, bildirim ve görünürlük saklanmıyor.
- `Profile.tsx` tercihleri sabit metin olarak render ediyor. “Tercihleri güncelle” görevine karşılık gelen form, mutation, validation, optimistic/error state veya server persistence yok. Kullanıcı “Veri görünürlüğü”nü değiştiremiyor.
- Profil ekranı `user?.email` fallback’iyle e-postayı avatar metni olarak gösterebilir. Blueprint gereksiz kişisel verinin ifşa edilmemesini ve varsayılan olarak hassas alan istenmemesini söylüyor; görünen ad/takma ad ile e-posta gösterimi ayrıştırılmalı.
- Veri görünürlüğü, public profile ve community görünürlüğü birbirinden ayrılmamış. Topluluk pilotunda public profile kapalı olması gerekirken mevcut modelde bunu ifade eden alan veya server-side filtre yok.
- Blueprint kullanıcı verisini görüntüleme, dışa aktarma, silme talebi, hesap kapatma ve merge akışlarını gerçek backend sözleşmesine bağlar. Bu işlemlere ait router, tablo, durum modeli, audit veya veri-retention yaklaşımı yok.
- `auth.me` public procedure üzerinden kullanıcı nesnesini döndürüyor. Bu normal olabilir, fakat dönen kullanıcı tipinin hangi alanları içerdiği ve e-posta/kimlik alanlarının minimum disclosure kuralı ile sınırlandırıldığı açık bir sözleşme değil.

### 3.3 Guest merge

- Blueprint ve UX planı, girişsiz örnek ilerlemenin hesap açılınca yalnız örnek ders tamamlanma durumu ve minimal ilerleme olarak taşınmasını istiyor. Uygulamada guest progress için local/session veri sözleşmesi, imzalı payload, merge mutation veya merge audit’i bulunmuyor.
- `testAttempts.create` public ve `email` zorunlu. Bu, ziyaretçinin test geçmişini e-posta ile saklıyor; blueprint ise guest merge için e-posta, serbest metin veya hassas form verisinin localStorage’a konmamasını ister. Ayrıca public endpoint’te e-postaya bağlı veri toplama ve spam/rate-limit riski var.
- `testAttempts.create`, authenticated kullanıcının `ctx.user.id` değerini kayda bağlayabilir ancak aynı uç nokta guest email akışı ile üye akışını ayırmıyor. Hesap sonrası “hangi guest kaydı güvenle bu kullanıcıya ait?” sorusunun sözleşmesi yok.
- Guest sample ilerlemesini hesabın lesson progress’ine taşıyan transaction/idempotency/çakışma kuralı yok. Merge yeniden çağrıldığında duplicate üretmeme, payload’ın süre/format sınırı, kötüye kullanım, logout ve hesap değiştirme davranışı tanımlı değil.
- E-posta ile otomatik sahiplenme yapılırsa hesap enumeration veya yanlış hesaba bağlama riski doğar. Güvenli yöntem, yalnız authenticated session içindeki minimal, bütünlük kontrollü guest token/progress kullanmak ve explicit confirmation ile merge etmektir.

### 3.4 Yetki kapsamı ve kaynak sahipliği

- Öğretmen için “yalnız atanmış sınıf/öğrenci” kuralını uygulayan sınıf, üyelik veya assignment tablosu yok. Öğretmen `adminProcedure` ile modellenirse yanlışlıkla tüm operasyonel veriye erişebilir; `protectedProcedure` ile modellenirse atanmış kapsam kontrolü yapılmaz.
- Admin listeleri `applications` ve tüm `testAttempts` kayıtlarını döndürüyor. PII, retention, pagination, field-level redaction, audit event ve amaç/scope kontrolü yok. Blueprint’in “operasyonel veri, hassas veri ve audit sınırları” beklentisi karşılanmıyor.
- `applications.create` public olarak ad, e-posta, hedef ve serbest not topluyor. Bu başvuru verisinin kimlerce görülebileceği, saklama süresi, silme/export hakkı, spam/rate limit ve admin audit’i tanımlı değil.
- Admin rolü `upsertUser` sırasında `openId === ENV.ownerOpenId` için atanabiliyor. Bu platform bootstrap’i için makul olabilir ancak rol atama/terfi/düşürme denetimi, audit ve çoklu yönetici politikası ürün sözleşmesinde yok.

### 3.5 Route ve istemci güvenlik davranışı

- `App.tsx` route’ları tanımlıyor ancak route-level auth guard görünmüyor. Profile kendi içinde giriş kapısı gösteriyor; `/ogrenci-paneli`, `/yonetim`, `/topluluk` ve diğer member/operation sayfalarının her birinde aynı server-backed guard ve hata davranışının garanti edildiği belgelenmemiş.
- Blueprint’te `/topluluk/sinif/:id` davetli sınıf kapsamı var; mevcut App yalnız genel `/topluluk` route’una sahip. Sınıf ID’si, membership kontrolü ve resource ownership yok.
- Çıkış sonrası cache ve korumalı query’lerin temizlenmesine dair uygulama kodu veya E2E kanıtı yok. UX planı bunu açık kabul kriteri yapıyor.
- Profile ilerleme yüzdesi `completedCount * 8` gibi görsel bir yaklaşık hesap. Bu profil özeti gerçek beceri kanıtı, tekrar durumu veya katalog/önkoşul durumunu temsil etmiyor; blueprint’teki kanıta dayalı seviye modelini yanlış anlaşılır biçimde basitleştirebilir.

### 3.6 Blueprint ile uygulanmış veri katmanı arasındaki faz farkı

- Blueprint P1 migration seti `profiles`, `learner_progress`, `skill_evidence`, `learning_events` diyor; mevcut şemada yalnız basit `lesson_progress` ve `test_attempts` var.
- Blueprint tamamlanma durumlarını `not_started`, `in_progress`, `completed`, `needs_review`, `locked`, `unavailable` olarak ayırıyor; mevcut `lesson_progress` yalnız tamamlanmış kayıt ve timestamp tutuyor.
- Blueprint ödemeyi gerçek sağlayıcı seçilmeden dondurmamayı söylüyor; mevcut kodda ödeme sözleşmesi yok, bu olumlu bir eksikliktir ancak ücretli UI/route’lar bu sözleşme olmadan aktifmiş gibi genişletilmemelidir.

## 4. Geliştirmeye başlamadan önce kesinleştirilecek kararlar

Aşağıdaki kararlar uygulanmadan profil, ücretli erişim, öğretmen veya merge geliştirmesine başlanmamalıdır. Her maddede kabul kriteri verilmiştir.

### Karar 1 — Kimlik rolü ile ticari üyelik ayrılacak mı?

**Karar:** `role` (user/teacher/moderator/admin gibi operasyonel yetki) ile `membership/entitlement` (ücretsiz/destekli plan ve satın alınmış hizmet) ayrı kavramlar ve ayrı sözleşmeler olarak tanımlanmalı. Destekli üye, admin rolüne veya öğretmen rolüne dönüşmemeli.

**Kabul kriteri:** Yazılı bir role–membership matrisi; her route/query/mutation için gerekli rol, membership, entitlement ve resource ownership koşulu; aynı kullanıcının öğretmen olup ücretsiz üye olabileceği kombinasyon kuralları ve deny-by-default örnekleri mevcut olur. Server testleri ücretsiz üyenin öğretmen/admin uçlarını, öğretmenin atanmadığı öğrenciyi ve süresi bitmiş entitlement’ı reddettiğini kanıtlar.

### Karar 2 — Ücretli hizmetin kapsamı ve yaşam döngüsü nedir?

**Karar:** Destekli planın içerdiği hizmetler (öğretmen geri bildirimi, canlı ders, atanmış sınıf vb.), başlangıç/bitiş, bekleyen/aktif/askıda/iptal/iade durumları ve atama modeli ödeme sağlayıcısı seçimiyle birlikte dondurulmalı. Ücretli katman temel öğrenme rotasını yapay olarak kapatmamalı.

**Kabul kriteri:** Her ücretli CTA bir entitlement veya açıkça “yakında/başvuru” durumuna bağlanır; ödeme sağlayıcısından gelen event için idempotency anahtarı, imza doğrulama, retry ve durum geçişleri tanımlıdır; iptal/iade ve expiry sonrasında erişimin ne zaman kesileceği test edilir; UI hiçbir zaman backend entitlement yokken canlı/geri bildirim erişimi göstermez.

### Karar 3 — Profil veri sözleşmesi ve varsayılan gizlilik nedir?

**Karar:** `profiles` alanları, zorunlu/opsiyonel durumları, görünür ad ile auth adının ayrımı, varsayılan visibility, veri doğrulama ve PII minimizasyonu belirlenmeli. Gerçek ad, yaş, adres, telefon, milliyet ve sağlık bilgileri ilk aşamada toplanmamalı.

**Kabul kriteri:** Profil API’si yalnız tanımlı alanları döndürür; kullanıcı kendi profilini okuyup güncelleyebilir, başka kullanıcı profilini okuyamaz; tüm mutation’lar Zod ile doğrulanır ve audit/updatedAt üretir; varsayılan profil görünürlüğü private olur; e-posta UI’da yalnız açıkça gerekli auth bağlamında görünür; alan bazlı export ve silme davranışı dokümante edilir.

### Karar 4 — Profil veri yaşam döngüsü nasıl işletilecek?

**Karar:** Görüntüleme, dışa aktarma, silme talebi, hesap kapatma, retention ve ilişkili progress/test/entitlement kayıtlarının anonimleştirme veya silme politikası belirlenmeli.

**Kabul kriteri:** Her yaşam döngüsü işlemi için authenticated endpoint, durum (requested/processing/completed/failed veya eşdeğeri), kullanıcıya verilen süre/sonuç ve audit kaydı tanımlıdır; hesap kapatma sonrası korumalı query’ler reddedilir ve cache temizlenir; admin erişimi yalnız gerekli operasyonel alanlarla sınırlandırılır.

### Karar 5 — Guest merge tam olarak ne taşıyacak?

**Karar:** Yalnız örnek dersin minimal completion/progress özeti taşınmalı; e-posta, serbest metin, başvuru notu ve hassas form verisi localStorage veya merge payload’ına girmemeli. Merge authenticated session’a bağlı ve açıkça onaylanmış olmalı.

**Kabul kriteri:** Guest payload şeması allowlist ile sınırlıdır (ör. sample lesson ID, completion state, güvenli timestamp/version); payload boyutu ve süresi sınırlıdır; server token bütünlüğü doğrular; merge transaction/idempotency ile tekrar çağrıda tek sonuç üretir; başka hesapta tekrar kullanılamaz; hesap değişimi/logout sonrası eski guest state’i yanlış hesaba bağlanmaz; merge sonrası hangi kayıtların taşındığı kullanıcıya gösterilir.

### Karar 6 — Guest test geçmişi e-posta ile tutulacak mı?

**Karar:** Placement sonucu guest için ya geçici ve kimlikten bağımsız tutulmalı ya da açık bir hesap bağlama akışı seçilmeli. E-posta toplanıyorsa amacı, rıza, retention ve hesap bağlama güvenlik modeli belgelenmeli; e-posta yalnız merge anahtarı olmamalı.

**Kabul kriteri:** Guest test endpoint’i abuse/rate limit ve payload sınırlarına sahiptir; e-posta yoksa akış çalışabilir veya neden zorunlu olduğu ürün sözleşmesinde yazılıdır; hesap sahipliği yalnız e-posta eşleşmesiyle otomatik kurulmaz; test geçmişi kullanıcı hesabına bağlandığında `mine` sorgusunda görünür ve başka hesapta görünmez.

### Karar 7 — Öğretmen erişim kapsamı ve öğrenci ataması nasıl çalışacak?

**Karar:** Öğretmen rolü, sınıf/öğrenci assignment, read/write izinleri, geri bildirim kapsamı ve hassas alan redaksiyonu tanımlanmalı. Öğretmen genel öğrenci araması, admin paneli veya içerik yayın yetkisi almamalı.

**Kabul kriteri:** `teacher → assigned class/student → allowed resource` zinciri server-side sorguda zorunludur; atanmış olmayan öğrenci için aynı ID ile query/mutation 403 veya eşdeğer güvenli red verir; test/ilerleme/PII alanları alan bazında allowlist edilir; assignment değişikliği audit’e yazılır; öğretmen/admin ayrımı için negatif E2E testleri vardır.

### Karar 8 — Admin ve moderatör veri sınırı nedir?

**Karar:** Admin, moderatör ve operasyon rollerinin ayrımı; başvuru/test verisine hangi alanlarla erişileceği; audit, retention, pagination ve export politikası yazılmalı.

**Kabul kriteri:** Admin query’leri tüm ham PII’ı varsayılan döndürmez; rol bazlı field projection uygulanır; her hassas okuma ve değişiklik audit event üretir; bulk listeleme sayfalıdır ve rate-limitedir; moderatör admin olmayan içerik işlemlerini yapabilir ama kullanıcı hesabı/ödeme verisine erişemez.

### Karar 9 — Route guard ve kullanıcı deneyimi sözleşmesi nedir?

**Karar:** Member, support, teacher ve operations route’larının auth/role/entitlement başarısızlıklarında göstereceği tekil davranış belirlenmeli. Client görünürlük filtresi yalnız UX olmalı, server reddi esas kalmalı.

**Kabul kriteri:** `/profil`, `/ogrenci-paneli`, `/topluluk/sinif/:id`, `/destek`, `/ogretmen`, `/yonetim` için unauthenticated/unauthorized/entitlement-missing durumları ayrı test edilir; direct URL ve refresh ile bypass mümkün değildir; logout sonrası query cache temizlenir; erişim yoksa kullanıcıya PII sızdırmadan anlamlı CTA gösterilir.

### Karar 10 — Profilde ilerleme ve seviye hangi kaynaklardan hesaplanacak?

**Karar:** Profil özeti yalnız tamamlanan ders sayısına dayanmamalı; learner progress, skill evidence, repeat state, content version ve lock reason veri sözleşmeleri belirlenmeli. Test sonucu öneri olarak etiketlenmeli.

**Kabul kriteri:** Profilde gösterilen seviye ve “sıradaki adım” server-side katalog/önkoşul hesaplamasından gelir; `completed`, `needs_review`, `locked` ayrımı görünürdür; beceri özeti ile ders kayıtları tutarlılık testi geçer; test sonucu resmi sertifika gibi sunulmaz; doğrudan URL ile kilitli içerik tamamlanamaz.

## 5. Önerilen uygulama sırası (karar sonrası)

1. Faz 0’da role/membership/entitlement ve profil/merge sözleşmelerini, tehdit modelini ve negatif E2E matrisini yazılı hale getirin.
2. `profiles` ve ilerleme/evidence veri modelini, API output allowlist’lerini ve server-side ownership testlerini uygulayın.
3. Profil okuma/güncelleme, privacy defaults, export/delete/close durumlarını backend sözleşmesine bağlayın.
4. Guest sample için yalnız minimal ve bütünlük kontrollü merge akışı kurun; e-posta tabanlı otomatik sahiplenmeyi kullanmayın.
5. Gerçek ödeme sağlayıcısı ve öğretmen hizmet sözleşmesi seçildikten sonra entitlement, assignment, webhook/idempotency ve iptal/iade katmanını ekleyin.
6. En son support/teacher/admin UI’larını gerçek entitlement ve scope kontrollerine bağlayın; demo metinlerini backend durumu yoksa “yakında/başvuru” olarak tutun.

## Sonuç

Mimari yönelim doğru: öğrenme çekirdeğini koruyan, ücretli katmanı destek hizmeti olarak tanımlayan, davetli topluluğu sınırlayan ve server-side kontrolü vurgulayan bir blueprint mevcut. Fakat kod tabanı henüz bunu uygulayan üyelik sistemi değil; temel OAuth kullanıcı + admin rolü, test kayıtları ve ders completion starter’ıdır. En büyük blokajlar profil sözleşmesinin ve `profiles` tablosunun olmaması, guest merge’in hiç tanımlanmamış olması, öğretmen kapsamının bulunmaması ve ücretli entitlement/ödeme hizmet sözleşmesinin seçilmemiş olmasıdır. Bu kararlar kabul kriterleriyle dondurulmadan yeni profil, ücretli üyelik veya öğretmen özelliği geliştirilmemelidir.
