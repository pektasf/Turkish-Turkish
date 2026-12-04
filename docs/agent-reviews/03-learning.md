# Türkçe Akademi — Öğrenme ve Seviye İlerleme Mimari İncelemesi

**İnceleme amacı:** Yalnızca mevcut mimariyi değerlendirmek; kod geliştirmemek, dosya değiştirmemek veya yeni özellik uygulamamak.

**İncelenen kaynaklar:**

- `docs/product-architecture-blueprint.md`
- `docs/ux-architecture-and-e2e-plan.md`
- `README.md`
- `client/src/App.tsx`
- `client/src/pages/LearningLibrary.tsx`
- `client/src/pages/StudentDashboard.tsx`
- `client/src/pages/WritingPractice.tsx`
- `client/src/pages/SpeakingPractice.tsx`
- `client/src/features/learning/learningNavigation.ts`
- `client/src/data/a1Curriculum.ts`
- `server/routers.ts`
- `server/db.ts`
- `server/learningCatalog.ts`
- `drizzle/schema.ts`

## 1. Yönetici özeti

Blueprint, öğrenme çekirdeğini `Level → Unit → Lesson → Activity → Attempt → Evidence` hiyerarşisi üzerine kuruyor. Tamamlanma, erişim ve seviye geçişini yalnızca ders sayısına veya istemci durumuna değil; server-side önkoşul kontrolüne, beceri kanıtına, içerik sürümüne ve gerektiğinde uzman incelemesine bağlamayı hedefliyor. UX planı da aynı doğrultuda “tamamlandı” ile “tekrar önerilir” durumlarının ayrılmasını, kilit nedeninin açıklanmasını ve son etkinliğe dönülebilmesini bekliyor.

Mevcut kod ise işleyen ama daha dar bir **lesson-level pilot** uygulamasıdır. Server’da katalogda lesson kimliği/seviyesi, kullanıcı başına `lesson_progress` kaydı ve A1 ders sırası kontrolü vardır. Tamamlama mutation’ı, bilinmeyen dersleri ve önceki A1 dersleri tamamlanmamış dersleri reddeder; aynı ders için unique index ve tekrar çağrıda mevcut kaydı döndürme davranışı idempotent bir temel sağlar. Client’ta URL ile öğrenme durumu, kilitli derslerin görsel gösterimi, girişsiz örnek ilerlemesi ve temel tekrar açma akışı bulunur.

Buna karşılık modelde `Level`, `Unit`, `Activity`, `Attempt` ve `Evidence` için server/database sözleşmesi bulunmuyor. Tamamlanma, etkinliklerin server tarafından doğrulanmış sonuçlarına değil çoğunlukla client’taki mini test/checkbox koşullarına veya tek bir doğru cevaba dayanıyor. Yazma ve konuşma pratikleri de öğrenme ilerlemesine bağlanmıyor; yazma taslakları ve konuşma kayıtları tarayıcı yerel durumunda kalıyor. Üst seviyeye geçiş, gereken kanıt paketi veya içerik sürümü ile değil, A1 ders listesinin tamamlanmasıyla fiilen tetikleniyor. Bu nedenle mevcut yapı blueprint’in hedef mimarisi değil, ileride sözleşmeli modele dönüştürülmesi gereken bir pilot/iskelet olarak değerlendirilmelidir.

## 2. Mevcut modelin bulguları

### 2.1 Server ve veri modeli

- `server/learningCatalog.ts` yalnızca `LearningLesson { id, level }` tutuyor. A1 dersleri sıralı bir dizi; A1 dışındaki dersler, A1 tamamlanınca açılabiliyor.
- `server/routers.ts` içinde `lessonProgress.mine` ve `lessonProgress.complete` var. `complete`, lesson kimliğini server kataloğunda arıyor, `canCompleteLesson` ile önkoşulu kontrol ediyor ve `completeLessonForUser` çağırıyor.
- `server/db.ts` içindeki `lessonProgress` işlemleri yalnızca `userId`, `lessonId`, `completedAt` saklıyor. `completeLessonForUser` mevcut kaydı bulup idempotent biçimde dönüyor; unique `(userId, lessonId)` index’i duplicate kayıtları önlemek için doğru bir taban.
- `drizzle/schema.ts` içinde blueprint’in P1 migration seti olan `profiles`, `learner_progress`, `skill_evidence`, `learning_events` yok. `lesson_progress` pilotun yerine geçen tek ilerleme tablosu; activity attempt, evidence, rubric/version, review, retry veya spaced repetition alanları bulunmuyor.
- `testAttempts` placement ve beceri testlerini kaydediyor; ancak test sonucu `recommendedLevel`/placement kararı olarak ayrı bir domain nesnesine dönüştürülmemiş. Ayrıca `email` public mutation girdisi olarak zorunlu ve test geçmişi ile öğrenme kanıtı arasında ilişki yok.

### 2.2 Client davranışı

- `App.tsx`, blueprint/UX planındaki ana rotaların çoğunu tanımlıyor: `/ogrenme`, `/yazma`, `/konusma`, `/ogrenci-paneli`, `/profil`, `/topluluk`, `/mufredat` ve seviye testi. Bu, bilgi mimarisinin önemli kısmının yüzeye çıkarıldığını gösteriyor.
- `LearningLibrary.tsx` URL’de `level`, `unit`, `lesson` parametrelerini kullanıyor; push/replace/popstate akışları ve kilitli deep-link için istemci tarafı fallback mevcut.
- Girişsiz örnek tamamlanması localStorage’da tutuluyor ve giriş sonrası `a1-tanisma` dersine aktarılmaya çalışılıyor. Bu, blueprint’teki minimal guest merge fikrine kısmen uyuyor; ancak aktarımın yalnızca tek derslik olduğu server sözleşmesiyle açıkça tanımlı değil.
- A1 starter ve unit task ekranlarında mini test, role-play, yazma alanı, dinleme/transkript ve “Bunu yapabilirim” checkbox’ları bulunuyor. Ancak bu koşulların sonucu ayrı activity attempt/evidence olarak server’a gönderilmiyor; authenticated kullanıcı için ders tamamlanması tek bir lesson mutation’ıyla gerçekleşiyor.
- `A1UnitTaskLesson` unit görevi için dört beceri iddiası taşıyan UI sunuyor; fakat şemada beceri, kriter, rubrik sürümü veya kanıt kaydı yok. UI’da “kanıt hazır” denmesi, blueprint’in açık uçlu üretim için otomatik CEFR yeterliliği iddia etmeme kuralından daha güçlü/yanıltıcı olabilir.
- `StudentDashboard.tsx` ilerlemeyi tamamlanan ders sayısı ve `lessons.length` üzerinden yüzdeye çeviriyor. Skill summary, lesson type sayımıdır; gerçek beceri kanıtı değildir. “Tekrar listesi” tamamlanan dersleri yeniden açıyor, fakat tekrar önerisi, tekrar tarihi veya performans geçmişi yok.
- `WritingPractice.tsx` yalnızca seviye başına localStorage taslağı, kelime sayısı ve öz değerlendirme sunuyor; server progress/evidence kaydı yok.
- `SpeakingPractice.tsx` MediaRecorder ile geçici Blob URL üretiyor; kayıt server’a yüklenmiyor, attempt/evidence oluşmuyor ve tekrar geçmişi yok. Ekranın “yalnızca bu tarayıcıda geçici” açıklaması blueprint’in server-side ilerleme beklentisiyle uyumlu bir sınırlılık beyanı olsa da öğrenme rotasına bağlı değildir.

## 3. Blueprint’e göre güçlü yanlar

1. **Öğrenme rotası merkez alınmış.** Route shell, katalog, dashboard ve A1 timeline birbirini destekliyor; topluluk veya ödeme öğrenme çekirdeğinin önüne geçirilmemiş.
2. **Server-side önkoşul için gerçek bir temel var.** `complete` mutation’ı client kilidine güvenmiyor; katalogda olmayan dersi reddediyor ve A1 sırasını server’da kontrol ediyor.
3. **İdempotent ders tamamlaması düşünülmüş.** `(userId, lessonId)` unique index’i ve mevcut kaydı döndürme davranışı duplicate completion riskini azaltıyor. Blueprint’in “duplicate üretmez” E2E beklentisi için iyi bir başlangıç.
4. **URL öğrenme durumu için anlamlı bir sözleşme uygulanmış.** `level/unit/lesson`, `pushState`, `replaceState` ve `popstate` davranışları blueprint’teki canonical URL hedefiyle büyük ölçüde örtüşüyor.
5. **Kilitli içerik doğrudan tamamlanamıyor.** Server önkoşulu A1 dersleri için uygulanıyor; client deep-link de geri yönlendiriliyor. Bu iki katmanlı yaklaşım doğru yönde.
6. **Girişsiz örnek ile kalıcı ilerleme ayrımı mevcut.** Guest sample localStorage’da, üye ilerlemesi server’da tutuluyor; bu, kişisel veriyi gereksiz yere guest tarafa taşımama yönünde olumlu.
7. **Öğrenme etkinliklerinin pedagojik çeşitliliği iyi.** Dinleme, transkript, kontrollü diyalog, okuma kontrolü, yazılı üretim ve can-do yansıtması gibi bileşenler dört becerili pilot hedefini ürün deneyiminde görünür kılıyor.
8. **Yanlış cevap sonrası tekrar akışı var.** Mini pratiklerde feedback, ipucu ve yeniden deneme mevcut; bu, “tamamlandı”dan önce öğrenme/tekrar döngüsü kurulması için yararlı UX temeli.
9. **İçerik katalogdan türetiliyor.** Server-owned `learningCatalog` yaklaşımı, istemci kilidini güvenlik sınırı saymama ilkesini açıkça kabul ediyor. Ancak manifest sürümlemesi henüz eksik.
10. **Kapsamın pilot olduğu kodda kısmen dürüstçe ifade edilmiş.** Server yorumlarında versioned manifest işinin ileride yapılacağı belirtiliyor; speaking ekranı da kayıtların geçici olduğunu söylüyor.

## 4. Riskler ve blueprint farkları

### 4.1 Hiyerarşi ve kimlik riski — yüksek

Blueprint’in altı katmanlı modeli yerine gerçek kaynak modelinde yalnız lesson ve unit benzeri client verileri var. `Activity`, `Attempt` ve `Evidence` kimlikleri, ilişkileri ve yaşam döngüsü yok. Aynı ders içinde hangi etkinliğin tamamlandığı, kaç deneme yapıldığı veya hangi kanıtın hangi rubriğe göre değerlendirildiği sonradan yeniden üretilemez.

**Fark:** Blueprint 4.1–4.2 ve UX 4. maddesi activity/attempt/evidence bekliyor; mevcut şema `lesson_progress` ile sınırlı.

### 4.2 Tamamlanmanın client tarafından belirlenmesi — yüksek

A1 player, doğru cevap, yazı regex’i/kelime koşulu ve checkbox’larla `onComplete` çağırıyor. Server bu etkinlik sonuçlarını almadan sadece `lessonId` görüyor. Kötü niyetli veya hatalı bir istemci doğrudan lesson completion isteği gönderebilir; server yalnızca sıra önkoşulunu denetler. Blueprint “server-side tamamlanma kriterleri” derken mevcut uygulama lesson kimliği ve sıralı kilit dışında kriter doğrulamıyor.

**Fark:** Blueprint 4.3 ve UX 4; mevcut `lessonProgress.complete` tek parametreli mutation.

### 4.3 Tamamlanma durumları eksik — yüksek

`not_started`, `in_progress`, `completed`, `needs_review`, `locked`, `unavailable` ayrımı yok. Veritabanında yalnız completed timestamp var. Kullanıcının yarım kalan etkinliği, inceleme bekleyen açık uçlu üretimi veya içerik geçici olarak kullanılamaz durumunu temsil etmek mümkün değil.

### 4.4 Seviye geçişinin yanlış basitleştirilmesi — yüksek

`isA1Complete` client’ta A1 lesson/unit listesinin tamamlanmasına göre çalışıyor; server’da A1 dışı ders için `isA1Complete` tek geçiş koşulu. Beceri kanıtı, minimum içerik sürümü, uzman incelemesi, yayın durumu veya açık bir `level_transition` kararı yok. Bu, blueprint’in “üst seviye erişimi yalnız tamamlanan ders sayısına bağlanmaz” kuralıyla doğrudan çelişiyor.

`StudentDashboard.routeRecommendation` ise test yüzdesinden seviye önerisi hesaplıyor. Bu öneri UI’da doğru biçimde “öneri” olarak sunulmaya çalışılsa da, geçiş yetkisiyle aynı domain sözleşmesinde değil; kullanıcı önerilen seviyeye deep-link verildiğinde gerçek erişim yalnız A1 tamamlanmasına dayanıyor.

### 4.5 Tek ve sürümsüz katalog — yüksek

`learningCatalog.ts` sabit bir dizi; içerik yayın durumu, catalog/lesson/activity version, effective date veya migration ilişkisi yok. Blueprint Evidence’ın kriter/rubrik ve içerik sürümüyle ilişkilendirilmesini istiyor. İçerik değişirse eski completion’ın hangi sürüme ait olduğu ve yeniden doğrulama gerekip gerekmediği belirsiz.

### 4.6 Tekrar modeli yok — orta/yüksek

Dashboard tamamlanmış dersleri “tekrar listesi” olarak gösteriyor; fakat `repeat_due_at`, neden tekrar önerildiği, beceri bazlı zayıflık, son attempt sonucu veya tekrar sonrası durum yok. Blueprint’te “tekrar et”, UX’te “tamamlandı” ile “tekrar önerilir” ayrı olmalı. Mevcut akış yalnız aynı dersi yeniden açıyor ve tekrarın öğrenme durumuna etkisini kaydetmiyor.

### 4.7 Açık uçlu üretim ve kanıt dürüstlüğü — yüksek

Yazma ve konuşma ekranları server’a veri göndermiyor. A1 unit task içindeki yazılı çıktı da kanıt olarak saklanmıyor. Buna rağmen UI “yazılı kanıt hazır” ve dört becerili çıktı mesajları veriyor. Bu, blueprint’in açık uçlu yazma/konuşmanın otomatik CEFR yeterliliği iddia etmemesi kuralına karşı yanlış beklenti doğurabilir. Uzman incelemesi için `needs_review` yolu da yok.

### 4.8 Guest merge ve kimlik/veri sınırı — orta/yüksek

Guest merge yalnız `a1-tanisma` completion flag’ini taşıyor; bu iyi bir minimal başlangıç olsa da hangi event’in aktarılacağı, tekrar merge’de idempotency, hesap değişimi ve localStorage temizliği için kalıcı sözleşme yok. `WritingPractice` localStorage’a serbest metin yazıyor; blueprint guest merge bölümünde serbest metnin localStorage’a konmamasını söylüyor. Bu ekran üye/guest ayrımı yapmadan taslak saklıyor.

### 4.9 Ölçme geçmişi ile öğrenme kanıtı ayrışıyor — orta

`testAttempts` e-posta, skor ve yanıt JSON’u saklıyor; `lesson_progress` ayrı tutuluyor. Test, placement önerisi, skill evidence ve level transition arasında foreign key veya karar kaydı yok. Aynı e-posta ile farklı kullanıcı/guest kayıtlarının eşleşmesi, PII minimizasyonu ve testin ilerleme kararına etkisi yazılı değil.

### 4.10 Yetki, durum ve katalog kapsamı — orta

`lessonProgress` yalnız protectedProcedure ile korunuyor; ownership kullanıcı ID’si üzerinden doğru görünüyor. Ancak içerik yayın durumu, entitlement, öğretmen atanmış kapsamı, admin/audit ve resource ownership için learning-specific bir kontrol yok. Blueprint router ayrımında `catalog`, `lessonProgress`, `skillEvidence` ve `entitlements` ayrı sözleşmeler bekleniyor; mevcut `routers.ts` bunları tek `lessonProgress` ve test router’ı içinde topluyor.

### 4.11 UX/alan verisi ile server katalog arasında drift — orta

Client’ta `lessons`, `a1Units` ve unit lessonIds; server’da ayrı `learningLessons` listesi var. Yorumda bunların senkron tutulması gerektiği kabul ediliyor, fakat ortak versioned manifest yok. Bir içerik istemcide açılırken server’da bulunmayabilir veya sırası farklı olabilir. Bu, deep-link, sonraki ders ve completion davranışında tutarsızlık yaratır.

## 5. Geliştirmeye başlamadan önce kesinleştirilmesi gereken kararlar

Aşağıdaki kararlar kod yazılmadan önce ürün/öğretim/teknik sahipleri tarafından yazılı olarak onaylanmalıdır. Her kararın kabul kriteri, kararın yalnızca niyet değil test edilebilir sözleşme olmasını sağlar.

### Karar 1 — Kanonik öğrenme hiyerarşisi ve kimlikleri

**Karar:** Level, unit, lesson, activity, attempt ve evidence’ın kanonik kimlikleri, ilişkileri, sıraları ve içerik türleri tek bir versioned learning manifest’te tanımlanacak. Client ve server aynı manifest/sürümden beslenecek; unit ile lesson arasındaki mevcut karma eşleme kaldırılacak veya açıkça belgelenmiş olacaktır.

**Kabul kriteri:** En az A1-1, A1-2, A1-3 ve A1-12 için her activity’nin kalıcı ID’si, becerisi, completion policy’si ve parent zinciri bulunur; server ve client aynı fixture üzerinde aynı sırayı ve kilit durumunu üretir; manifest sürümü bir completion/evidence kaydında saklanır.

### Karar 2 — Tamamlanma state machine’i

**Karar:** `not_started`, `in_progress`, `completed`, `needs_review`, `locked`, `unavailable` durumlarının her biri hangi olayla oluşur, hangi olayla ilerler ve geri alınabilir mi soruları için state machine tanımlanacak. `completed` lesson açıldığı anlamına gelmeyecek.

**Kabul kriteri:** Her activity/lesson için geçerli durum geçiş tablosu vardır; server geçersiz geçişi reddeder; UI altı durumun tümünü ve locked/unavailable nedenini gösterebilir; “completed” yalnız server completion policy’si sağlandığında oluşur.

### Karar 3 — Attempt ve idempotency sözleşmesi

**Karar:** Her activity attempt’in başlangıç, cevap gönderme, yeniden deneme, tamamlanma ve başarısız/abandon edilme davranışı; client retry ve duplicate request durumlarıyla birlikte tanımlanacak. Idempotency key ve benzersizlik kapsamı belirlenecek.

**Kabul kriteri:** Aynı attempt mutation’ı en az iki kez gönderildiğinde tek mantıksal attempt/evidence oluşur; farklı denemeler ayrı attempt olarak raporlanır; yarış koşulunda duplicate completion oluşmaz; kullanıcı son attempt’i server’dan yeniden okuyabilir.

### Karar 4 — Evidence, rubrik ve açık uçlu üretim

**Karar:** Yazma/konuşma gibi açık uçlu işlerde hangi kanıtın otomatik kontrol edilebileceği, hangi durumda `needs_review` olacağı ve uzman incelemesinin zorunlu olup olmadığı belirlenecek. Kanıtın skill, criterion, rubric version ve content version ile bağı kurulacak.

**Kabul kriteri:** Bir yazma ve bir konuşma örneği server’da evidence olarak saklanır; evidence kaydı activity/attempt/skill/rubric sürümünü taşır; otomatik kontrol CEFR sonucu üretmez; inceleme gereken kayıt `needs_review` olarak kalır ve uzman kararı audit edilebilir.

### Karar 5 — Seviye testi, öneri ve gerçek geçiş ayrımı

**Karar:** `recommendedLevel`, kullanıcının çalışmaya başlayabileceği seviye ve resmi/ürün içi level transition birbirinden ayrılacak. Testin yalnız öneri üretmesi; geçiş için minimum kanıt paketi, içerik yayını ve uzman kontrolü koşulları yazılacak.

**Kabul kriteri:** Placement test sonucu yalnız `recommendedLevel` olarak kaydedilir; test sonucu tek başına üst seviye erişimi açmaz; A1→A2 örneğinde dört beceri kanıtı, gerekli içerik sürümü ve review koşulları sağlanmadan A2 completion/erişimi server tarafından reddedilir; kilit nedeni ve eksik kanıt API/UI’da listelenir.

### Karar 6 — Önkoşul grafiği ve yayın durumu

**Karar:** Önkoşullar yalnız lineer A1 dizi mi olacak, yoksa unit/activity/beceri bazlı grafik mi olacak netleşecek. `published`, `draft`, `unavailable` içerik durumları ve erişim değerlendirme sırası belirlenecek.

**Kabul kriteri:** Her lesson/activity için server’ın değerlendirdiği önkoşul grafiği test fixture’ında görünür; draft/unavailable içerik doğrudan URL’den tamamlanamaz; yayınlanmamış içerik nedeniyle kilitlenen kullanıcıya sabit ve PII’siz neden kodu verilir.

### Karar 7 — Tekrar modeli

**Karar:** Tekrar, yalnız completed lesson’ı yeniden açmak mı, yoksa skill/evidence/attempt sonucundan hesaplanan bir queue mu olacak; tekrar zamanı ve completion’a etkisi belirlenecek.

**Kabul kriteri:** Server en az `repeat_recommended` ve `repeat_due_at` veya eşdeğer bir durum döndürür; kullanıcı dashboard’dan “devam et” ile “tekrar et”i ayırır; tekrar attempt’i ilk completion’ı bozmaz ama beceri özetini ve sonraki öneriyi etkileyebilir; aynı tekrar isteği duplicate queue girdisi oluşturmaz.

### Karar 8 — Guest merge ve yerel veri sınırı

**Karar:** Guest tarafta hangi minimal progress event’lerinin tutulacağı, serbest metin/sesin tutulup tutulmayacağı, merge’in nasıl doğrulanacağı ve merge sonrası localStorage temizliği belgelenmeli.

**Kabul kriteri:** Guest merge yalnız onaylı minimal identifier/status kayıtlarını aktarır; serbest yazı ve ses localStorage’a yazılmaz veya açıkça ürün kararıyla kapsam dışı bırakılır; merge iki kez çalıştırıldığında aynı ilerleme tek kayıttır; logout/hesap değişiminde korumalı cache ve guest anahtarları temizlenir.

### Karar 9 — İlerleme özeti ve beceri ölçümünün anlamı

**Karar:** Dashboard’daki yüzde, “tamamlanan lesson” mı, “activity completion” mı, yoksa kanıt ağırlıklı bir skor mu; skill summary hangi evidence/attempt verisinden üretilecek kesinleştirilecek.

**Kabul kriteri:** Dashboard ve learning shell aynı server projection’ını kullanır; yüzde paydası ve kapsama açıkça görünür; skill summary, yalnız lesson type sayımı olarak sunulmaz; boş/needs_review verisi tamamlandı gibi gösterilmez.

### Karar 10 — İçerik sürümleme ve geriye dönük uyumluluk

**Karar:** İçerik/rubrik değiştiğinde eski completion ve evidence geçerli kalacak mı, yeniden denetlenecek mi; manifest sürümleri nasıl yayınlanıp geri alınacak belirlenecek.

**Kabul kriteri:** Aynı activity’nin iki içerik sürümünde kaydedilen evidence ayrıştırılabilir; yeni sürüm yayınlandığında eski kullanıcı kayıtları için açık migration/review davranışı vardır; rollback sonrası completion sorgusu deterministik kalır.

### Karar 11 — Öğrenme API sınırları ve yetkilendirme

**Karar:** `catalog`, `lessonProgress`, `skillEvidence`, `profile`, `entitlements` ve gerekirse `levelTransition` router sınırları; role, membership, entitlement ve resource ownership kontrolleriyle birlikte netleşecek.

**Kabul kriteri:** Her protected query/mutation’ın auth/ownership/entitlement tablosu vardır; kullanıcı başka kullanıcının attempt/evidence kaydını okuyamaz veya değiştiremez; öğretmen yalnız atanmış öğrenci/kapsamı görür; bilinmeyen kaynak ve kilit nedeni PII içermeyen hata kodlarıyla döner.

### Karar 12 — Test kapısı ve sözleşme fixture’ları

**Karar:** Öğrenme modelinin kabul testleri UI testinden önce domain/API fixture’larıyla tanımlanacak. Blueprint/UX P0-P1 senaryoları, migration ve yarış/duplicate durumları test planına bağlanacak.

**Kabul kriteri:** En az şu senaryolar otomatik testte vardır: locked deep-link completion reddi, A1-1 öncesi A1-2 reddi, doğru activity koşullarıyla completion, duplicate mutation, repeat ayrımı, needs_review, guest merge, manifest version mismatch ve A1→A2 evidence gate. `pnpm check`, `pnpm test`, `pnpm build` ve ilgili HTTP smoke testleri geçmeden faz ilerlemez.

## 6. Uygulama başlamadan önce bloklayıcılar

- `lesson_progress` tablosunun blueprint P1 modeli yerine geçip geçmeyeceği veya geçiş tablosu olup olmayacağı kararlaştırılmamış.
- Activity/attempt/evidence/rubric/version kimlikleri ve veri saklama politikası yok.
- A1 tamamlanmasının gerçek anlamı (tüm lesson’lar mı, dört beceri kanıtı mı, uzman review mu) kesin değil.
- A1’den sonraki seviye erişim gate’i mevcut server davranışında blueprint’e aykırı biçimde yalnız A1 completion’a indirgenmiş.
- Client ve server katalogları ortak versioned manifest ile bağlanmamış.
- Yazma ve konuşma çıktılarının ilerleme kanıtı olup olmayacağı, ses/metin saklama ve gizlilik sınırları belirlenmemiş.
- “Tekrar önerilir” ile “tamamlandı” için server-side model ve tekrar takvimi yok.
- Guest merge ile localStorage’da tutulan yazma taslaklarının blueprint veri sınırına uyumu karara bağlanmamış.
- Dashboard yüzde ve beceri özetinin hangi kanonik projection’dan üretileceği tanımlanmamış.
- Domain API’lerinin router ayrımı, idempotency, rate limit/payload sınırı ve yetki matrisi öğrenme modeline özel olarak yazılmamış.

## 7. Sonuç

Mevcut uygulama, A1 sıralı lesson pilotu için makul bir teknik çekirdek sunuyor: server-owned katalog, server-side sıra kontrolü, idempotent completion, URL tabanlı öğrenme navigasyonu ve temel guest/member ayrımı güçlü başlangıç noktalarıdır. Ancak bu çekirdek blueprint’teki öğrenme ve seviye ilerleme modeli değildir. Özellikle evidence ve review olmadan dört beceri/level geçişi iddiası; activity/attempt ayrımı olmadan tamamlanma; versioning ve publish state olmadan katalog güvenilirliği; repeat state olmadan tekrar deneyimi üretim öncesi kabul edilemez belirsizliklerdir.

Bu nedenle geliştirme başlamadan önce yukarıdaki kararlar ve kabul kriterleri yazılı olarak dondurulmalı; ardından önce domain/API sözleşme fixture’ları ve migration tasarımı, sonra UI uyarlaması yapılmalıdır. Mevcut `lesson_progress` davranışı ancak bu kararların ardından geriye dönük uyumluluk planı olan bir pilot katmanı olarak korunmalıdır.
