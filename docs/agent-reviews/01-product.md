# Türkçe Akademi — Ürün Kurgusu ve Faz Sıralaması İncelemesi

**İnceleme amacı:** Yalnızca mimari değerlendirme. Kod geliştirilmemiş, dosya değiştirilmemiş ve yeni özellik uygulanmamıştır.

**İncelenen kaynaklar:**
- `docs/product-architecture-blueprint.md`
- `docs/ux-architecture-and-e2e-plan.md`
- `README.md`
- `client/src/App.tsx` ve ilgili sayfalar
- `server/routers.ts`, `server/db.ts`, `server/learningCatalog.ts`
- `drizzle/schema.ts`

## 1. Yönetici özeti

Türkçe Akademi için en tutarlı ürün tezi, yabancıların Türkçeyi gerçek hayat bağlamında öğrenmesini sağlayan **öğrenme rotası merkezli** bir ürün olmaktır. Blueprint bu tezi doğru biçimde kuruyor: ana döngü keşfetme, seviyeyi anlama, girişsiz örnek dersi deneme, rota oluşturma, beceri çalışma, ilerlemeyi görme ve ihtiyaç halinde destek alma şeklinde ilerliyor. Topluluk ve ücretli hizmetler çekirdeğin önüne alınmıyor; ücretli katman da öğrenme içeriğini yapay biçimde kapatmak yerine öğretmen geri bildirimi, canlı ders ve atanmış sınıf gibi hizmetlerle tanımlanıyor.

Mevcut istemci route’ları blueprintteki bilgi mimarisinin büyük bölümünü şimdiden temsil ediyor: `/dersler`, `/seviye-testi`, `/mufredat`, `/notlar`, `/ogrenme`, `/yazma`, `/konusma`, `/ogrenci-paneli`, `/profil`, `/topluluk` ve `/yonetim` mevcut. A1 öğrenme ekranında URL state, modal ders akışı, transkript/alternatif, role-play, yazılı üretim ve server-side ders tamamlama yönünde anlamlı bir temel de var.

Buna karşın gerçek ürün omurgası henüz starter seviyesinde. Sunucu tarafındaki model yalnızca kullanıcı, başvuru, test denemesi ve `lesson_progress` tablolarından oluşuyor. Blueprintin gerektirdiği profil tercihleri, beceri kanıtı, öğrenme olayları, tekrar tarihi, içerik sürümü, etkinlik/attempt ayrımı, yetki/entitlement ve topluluk güvenlik modeli mevcut değil. Bu nedenle bugün görünen deneyim, “öğrenme rotası ürünü” için iyi bir prototip/kanıt yüzeyi; henüz güvenilir, kişiselleştirilmiş ve fazlar arası geçişe hazır bir ürün sözleşmesi değil.

Önerilen sıralama: **MVP = Faz 0 + sınırlı A1 örnek/ilk rota ve ölçülebilir dönüşüm akışı; P1 = hesap, profil, server-side ilerleme ve ilk beceri kanıtı; P2 = tekrar/ilerleme derinliği ve davetli topluluk; daha sonraki faz = ücretli destek ve ödeme.** Topluluk, ödeme, AI, genel sosyal akış ve tam A1–C1 genişlemesi P1’in önüne alınmamalıdır.

## 2. Güçlü yanlar

### 2.1 Ürün tezi ve kapsam sınırı doğru

Blueprint, ürünü sosyal ağ, video kurs vitrini veya yalnızca öğretmen rezervasyon sistemi olmaktan açıkça ayırıyor. Bu önemli bir stratejik karar; mevcut ana sayfa da “gerçek hayat Türkçesi”, “konuşma odaklı” ve A1–C1 rota mesajlarıyla bu tezi destekliyor. Öğrenme ekranında hedefler küçük, somut ve günlük iletişim davranışlarına bağlanmış: selamlaşma, kendini tanıtma, dinleme, yazma ve role-play.

Ücretli katmanın destek hizmeti olarak konumlandırılması da sağlıklı. Mevcut profil ve topluluk metinleri ücretsiz çekirdeği koruyor; öğretmen geri bildirimi, canlı ders ve atanmış sınıfı ayrı bir hizmet olarak anlatıyor. Bu, “para ödeyince CEFR sonucu garanti edilir” gibi riskli bir vaadi önlüyor.

### 2.2 Ziyaretçi → üye dönüşüm akışı iyi tasarlanmış

Landing’de ana CTA girişsiz örnek derse, ikincil CTA seviye testine gidiyor. `LearningLibrary` girişsiz örnek ilerlemeyi localStorage’da minimal bir bayrakla tutuyor ve giriş sonrası `lessonProgress.complete` ile server-side kayda taşıma yönünde guest merge davranışı uyguluyor. Bu akış blueprintteki “önce dene, sonra kaydet” teziyle uyumlu.

Buradaki olumlu nokta, localStorage’a e-posta, serbest metin veya hassas veri koyulmaması yönündeki sınırın korunmuş görünmesidir. Ancak bu davranışın E2E ve veri yaşam döngüsü sözleşmesiyle kesinleştirilmesi gerekir; mevcut kod yalnızca örnek ders tamamlandı bayrağını taşıyor.

### 2.3 Öğrenme yüzeyi, route sözleşmesini erken doğruluyor

`/ogrenme?level=...&unit=...&lesson=...` URL yapısı blueprintle uyumlu. `LearningLibrary` pushState, replaceState ve popstate kullanıyor; kilitli veya geçersiz URL’yi A1/Tümü bağlamına düzeltiyor. Bu, deep-link, refresh ve Back/Forward davranışını ürünün erken aşamasında doğrulamak için iyi bir temel.

Modal ders açılışında focus trap/focus return gibi davranışların bileşen düzeyinde kontrol edilmesi ayrıca doğrulanmalıdır; fakat route/state ayrımının düşünülmüş olması güçlüdür.

### 2.4 Server-side önkoşul kontrolü başlamış durumda

`server/routers.ts` içindeki `lessonProgress.complete`, dersi server-owned katalogdan buluyor ve `canCompleteLesson` ile önceki A1 derslerinin tamamlanmasını server-side denetliyor. İstemci kilidi tek başına güvenlik sınırı olarak kullanılmıyor; bu blueprintin kritik kuralıyla uyumlu.

`lesson_progress` üzerinde `(userId, lessonId)` unique index bulunması ve tamamlamanın mevcut kayıt kontrolüyle idempotent olmaya çalışması da olumlu. E2E’de eşzamanlı duplicate çağrılar ayrıca test edilmelidir.

### 2.5 Topluluk ve ticari dürüstlük mesajları doğru yönde

`Community.tsx` gerçek akış varmış gibi davranmak yerine davetli/moderasyonlu kapalı pilotu anlatıyor. Dosya, DM, public profil ve moderasyonsuz akışın ilk pilotta olmadığını açıkça söylüyor. Bu, blueprint ve UX planındaki “rapor/block/mute/audit olmadan public post açılmaz” kararına uyuyor.

Benzer biçimde, mevcut uygulamada ödeme router’ı veya sahte entitlement ekranı olmaması, ticari açıdan eksik olsa da dürüstlük açısından daha güvenlidir. Eksik yetenekleri aktifmiş gibi pazarlamamak korunmalıdır.

### 2.6 Mevcut kod, ürün sözleşmesini görünür kılacak bir başlangıç yüzeyine sahip

README teknik starter niteliğini açıkça belirtiyor; `App.tsx` route’ları, `routers.ts` domain başlangıcını, `schema.ts` ise mevcut veri sınırını okunabilir biçimde gösteriyor. Bu, blueprint ile gerçek uygulama arasındaki farkları tespit etmeyi kolaylaştırıyor ve “önce sözleşme, sonra UI” ilkesinin uygulanmasına uygun bir zemin sağlıyor.

## 3. Riskler ve blueprint-kod farkları

### 3.1 Ürün tezi ile ana sayfanın ticari mesajı arasında öncelik riski

Blueprintte öğrenme çekirdeği birinci sırada; mevcut Home sayfasında ise başvuru, birebir ders ve “yeni dönem kayıtları” görsel ağırlığı yüksek. Başvuru modalı `applications.create` ile çalışıyor ve yönetim paneli başvuruları listeliyor. Bu, erken doğrulama için yararlı olsa da kullanıcıyı ürünün ana değerinin öğrenme rotası mı, yoksa öğretmen başvurusu mu olduğu konusunda kararsız bırakabilir.

**Fark:** Blueprint “Keşfet → ölç → örnek dersi dene → rota oluştur” döngüsünü birincil kabul ediyor; Home’ta başvuru CTA’sı ve birebir ders anlatısı hâlâ güçlü bir alternatif omurga olarak duruyor.

**Risk:** Öğrenme çekirdeği yeterince kanıtlanmadan satış/başvuru akışı ürün stratejisini ele geçirebilir.

### 3.2 Seviye testi ürün sözleşmesinden daha ileride görünüyor

Blueprint ve UX planı seviye testinin `recommendedLevel` üretmesini, resmi belge üretmemesini söylüyor. Sunucu `testAttempts.create` ile skor, test tipi, seviye ve cevapları kaydediyor; ancak `recommendedLevel` adıyla ayrı ve açıklanmış bir çıktı sözleşmesi yok. İstemci `StudentDashboard` içinde skor yüzdesinden bir sonraki seviyeyi türetiyor; bu hesap basitçe yüzde eşiklerine dayanıyor.

**Fark:** Blueprint seviye geçişini beceri kanıtı, içerik sürümü ve gerektiğinde uzman kontrolüyle birlikte ele alıyor; mevcut uygulama öneriyi test skoru ve ders sayısına yakın bir mantıkla sunuyor.

**Risk:** Kullanıcı test sonucunu resmi seviye veya üst seviyeye otomatik erişim gibi algılayabilir. Ayrıca test algoritması, test türleri ve öneri açıklaması ürün kararı olarak dondurulmamış.

### 3.3 Tamamlama modeli etkinlik ve kanıt modelini temsil etmiyor

Blueprint içerik hiyerarşisini `Level → Unit → Lesson → Activity → Attempt → Evidence` olarak tanımlıyor. Mevcut Drizzle şemasında yalnızca `lessonProgress(userId, lessonId, completedAt)` var. `Activity`, `Attempt`, `Evidence`, rubrik sürümü, içerik sürümü, `needs_review`, `locked`, `unavailable` gibi durumlar veri modelinde yok.

İstemcide A1 görevleri için yazı kuralları, can-do kutuları ve mini testler bulunuyor; fakat bunlar server-side kanıt olarak saklanmıyor. Bir kullanıcı “dört beceri etkinliğini” tamamladı mı, hangi içerik sürümünde tamamladı mı, açık uçlu üretim inceleme gerektiriyor mu soruları cevaplanamıyor.

**Risk:** Üst seviye erişimi veya beceri özeti güvenilir biçimde hesaplanamaz; ürün, görünürde kanıt tabanlı ama gerçekte tek boolean/tek ders kaydı tabanlı kalır.

### 3.4 İlerleme yüzeyi ile hesaplanan metrikler tutarsız olabilir

`StudentDashboard` tamamlanma yüzdesini `lessons.length` üzerinden hesaplıyor; `LearningLibrary` ise A1 ünite görevlerini ve farklı bir içerik birleşimini kullanıyor. `Profile` ilerleme çubuğunu `completedCount * 8` ile yaklaşık gösteriyor. Bu üç metrik aynı katalog, aynı seviye kapsamı veya aynı tamamlanma kriterini kullanmıyor.

**Fark:** Blueprint beceri özeti ve ilerleme durumlarının tek bir server-side domain kaynağıyla tutarlı olmasını gerektiriyor; mevcut ekranlar farklı istemci veri kümeleri ve yaklaşık hesaplar kullanıyor.

**Risk:** Kullanıcı panelde yüzde, profil ve öğrenme rotasında farklı gerçekler görebilir. Ürün güveni ve “kaldığın yerden devam et” vaadi zarar görür.

### 3.5 Profil ekranı gerçek profil yönetimi değil, özet ekranı

Blueprint profil için görünen ad/takma ad, arayüz dili, öğrenme hedefi, başlangıç seviyesi, bildirim tercihi, veri görünürlüğü ve hesap oluşturma yöntemi tanımlıyor. Mevcut `Profile.tsx` bu alanları sabit metin olarak gösteriyor; `profiles` tablosu ve profile query/mutation’ı yok.

**Risk:** Kullanıcı hedefini veya gizlilik tercihini güncelleyemez. Veri dışa aktarma, silme, hesap kapatma ve guest merge için gerçek backend sözleşmesi bulunmadığı halde ürün metni bu beklentiyi oluşturabilir.

### 3.6 Yetki matrisi ve route koruması eksik/dağınık

`App.tsx` tüm route’ları doğrudan component’e bağlıyor; auth gate’leri sayfa içinde uygulanıyor. Server’da roller yalnızca `user/admin`; teacher, moderator, paid/support member veya resource membership modeli yok. `routers.ts` içinde `admin`, `protected`, `public` prosedürleri mevcut olsa da entitlements, community membership ve owner/resource kontrolleri bulunmuyor.

**Fark:** Blueprint her korumalı query/mutation için role, membership, entitlement ve resource ownership kontrolü istiyor; mevcut kod yalnızca kullanıcı oturumu ve admin rolünü destekliyor.

**Risk:** Yeni özellikler eklenirken frontend’deki görünür kilitler yanlışlıkla güvenlik sınırı sanılabilir. Öğretmen veya topluluk erişimi açıldığında veri sızıntısı riski doğar.

### 3.7 Topluluk yalnızca açıklama/önizleme; bu şu an doğru ama faz sınırı net olmalı

`Community.tsx` gerçek post, comment, report veya membership sorgusu yapmıyor. `schema.ts` topluluk tablolarını içermiyor. Bu, kapalı pilot öncesi doğru bir eksikliktir; ancak topluluk kartlarında soru-cevap ve seviye grupları gibi ifadeler kullanıcıda hazır özellik beklentisi oluşturabilir.

**Risk:** Faz 3 veri modeli, moderasyon operasyonu, davet akışı ve audit kriterleri yazılmadan topluluk “yakında” durumundan aktif görünüme kayarsa ürün ve güvenlik borcu oluşur.

### 3.8 Ücretli destek ve ödeme için erken veri modeli riski

Blueprint gerçek sağlayıcı seçilmeden `entitlements` ve plan modelinin dondurulmamasını söylüyor. Mevcut kodda ödeme/plan/entitlement hiç yok; bu iyi bir başlangıç sınırı. Ancak Home ve dashboard metinleri öğretmen görüşmesine yönlendiriyor, `applications` tablosu ise ticari başvuru verisini topluyor.

**Risk:** Başvuru kaydı, satın alınmış hizmet veya entitlement olarak yanlış yorumlanırsa ücretsiz/ücretli erişim sınırları karışır. Ödeme sağlayıcısı, webhook idempotency, iptal/iade ve hizmet teslim kriterleri seçilmeden ticari akış büyütülmemelidir.

### 3.9 İçerik katalog modeli server ve client arasında ikiye ayrılmış

`learningCatalog.ts` server-owned lesson ID listesi kullanıyor; gerçek ders materyali ise `client/src/data/lessonContent` ve `a1Curriculum` içinde. Server katalogdaki derslerin bir kısmı istemci deneyiminde içerik/etkinlik karşılığı olmadan bulunabiliyor. Ayrıca katalog dosyası kendi yorumunda versioned manifest işinin P2’ye kaldığını belirtiyor.

**Risk:** İçerik yayın durumu, önkoşul, seviye ve istemci materyali zamanla ayrışır. Bir ders server’da tamamlanabilir görünürken kullanıcıya açılmayan veya farklı kurallarla çalışan bir içerik haline gelebilir.

### 3.10 Landing içindeki demo ve kanıt iddiaları doğrulanmalı

Home sayfası “4.9 / 5 öğrenci deneyimi”, “12 ülkeden öğrenciler” ve “A1’den C1’e” gibi sosyal kanıt/erişim ifadeleri kullanıyor. Blueprint demo dürüstlüğü kalite kapısı istiyor.

**Risk:** Bu değerler gerçek ölçüm veya yayınlanmış içerik kapsamıyla desteklenmiyorsa güven kaybı yaratır. MVP’de doğrulanmamış sosyal kanıt yerine açıkça “örnek/planlanan” ifadeleri kullanılmalıdır.

## 4. Önerilen ürün fazları

### MVP / Faz 0 — Sözleşmesi kapanmış keşif ve ilk öğrenme döngüsü

MVP’nin amacı tüm platformu yapmak değil, şu hipotezi kanıtlamaktır: “Yabancı bir ziyaretçi, Türkçe Akademi’nin ne öğrettiğini anlar, giriş yapmadan A1 örnek dersi tamamlar, seviye önerisini görür ve isterse ilerlemesini kaydetmek için üye olur.”

MVP’ye dahil edilmesi gerekenler:
- Public header/footer, mobil menü, gerçek route hedefleri ve aktif rota.
- Landing → girişsiz A1 örnek dersi → seviye testi → üyelik/ilerlemeyi kaydetme akışı.
- A1 başlangıç dersinde transkript/alternatif, mini pratik, role-play ve yazılı üretim.
- Mevcut server-side `lessonProgress` tamamlama; idempotency ve kilit kontrolü.
- Test sonucunun “önerilen başlangıç” olarak açıkça sunulması.
- E2E P0 navigasyon ve öğrenme testleri; `pnpm check`, `pnpm test`, `pnpm build` kalite kapısı.

MVP’den çıkarılması gerekenler:
- Public topluluk akışı, DM, dosya/ses/video paylaşımı.
- Gerçek ödeme, plan/entitlement ve canlı ders rezervasyonu.
- AI tabanlı CEFR veya otomatik yeterlilik iddiası.
- A1–C1’in bütün seviyelerini tamamlanmış ürün gibi sunmak.
- Profil veri yaşam döngüsü tamamlanmadan “hesap yönetimi tamamlandı” iddiası.

### P1 — Hesap ve güvenilir ilerleme omurgası

P1’in amacı kullanıcıyı tekrar gelen, ilerlemesi güvenilir ve kendi verisi üzerinde kontrol sahibi öğrenciye dönüştürmektir.

Dahil edilmesi gerekenler:
- `profiles`, `learner_progress`, `skill_evidence`, `learning_events` tabloları.
- Tekil profil query/mutation sözleşmesi ve gizlilik varsayılanları.
- Guest merge’in yalnızca örnek ders tamamlanma durumu ve minimal ilerleme taşıması.
- Ders/etkinlik tamamlanma kriterlerinin server-side karşılığı.
- İlk beceri kanıtı şeması: beceri, kriter, içerik sürümü, attempt ve gerekirse `needs_review`.
- Tek bir progress projection üzerinden dashboard, profile ve learning shell metrikleri.
- Test geçmişinin hesapla ilişkisi; e-posta ve serbest metnin URL/localStorage’a yazılmaması.
- Çıkış sonrası cache ve korumalı query temizliği.

P1 sonunda henüz topluluk veya ödeme açılmamalıdır. Kullanıcıya gösterilen “beceri özeti”, saklanan kanıtla gerçekten tutarlı değilse P2’ye geçilmemelidir.

### P2 — İlerleme derinliği, tekrar ve kontrollü erişim

P2’nin amacı “ders tamamlandı” göstergesini gerçek öğrenme döngüsüne dönüştürmektir.

Dahil edilmesi gerekenler:
- Son etkinlik, kaldığın yerden devam etme ve tekrar kuyruğu.
- `completed`, `needs_review`, `locked`, `unavailable` gibi durumların ürün ve veri sözleşmesi.
- İçerik sürümlü manifest ve server/client katalog senkronizasyonu.
- A1 pilotinde seçilmiş derslerde dört beceri kanıtı; A1-1, A1-2, A1-3 ve A1-12 için ölçülebilir pilot kapsamı.
- Üst seviye erişimi için yayın durumu + minimum kanıt paketi + gerekirse uzman incelemesi.
- Kilit nedeninin ve sıradaki küçük adımın kullanıcıya gösterilmesi.

P2 içinde topluluk teknik olarak hazırlanabilir; ancak davetli pilot, moderasyon ve audit kabul kriterleri tamamlanmadan public görünürlük açılmamalıdır.

### Faz 3 — Davetli topluluk pilotu

Yalnızca 10–20 davetli kullanıcıyla sınıf/kanal içi metin postu ve tek katman yorum açılmalıdır. `classes`, `channels`, `memberships`, `posts`, `comments`, `reports`, `blocks`, `notifications`, `audit_events` veri modeli; membership/resource ownership kontrolleri; report/block/mute; moderasyon kuyruğu ve audit birlikte teslim edilmelidir.

### Faz 4 — Ücretli destek ve canlı hizmet

Önce hizmet kapsamı ve sağlayıcı seçilir; sonra plan/entitlement, webhook idempotency, iptal/iade ve öğretmen erişim sınırları dondurulur. Ücretli katman ücretsiz öğrenme çekirdeğini yapay biçimde kilitlememeli; satın alınan destek hizmetini somut biçimde tanımlamalıdır.

## 5. Geliştirmeye başlamadan önce kesinleştirilecek kararlar ve kabul kriterleri

Aşağıdaki kararlar yazılı olarak onaylanmadan yeni özellik geliştirilmemelidir.

### Karar 1 — MVP’nin tek başarı hipotezi

**Karar:** MVP, öğrenme rotasının keşif → örnek ders → test → kaydetme döngüsünü kanıtlar; topluluk ve ödeme MVP kapsamı değildir.

**Kabul kriteri:** Bir ziyaretçi giriş yapmadan A1 örnek dersini tamamlayabiliyor, sonuçta seviye önerisini görebiliyor ve üyelik sonrası yalnız minimal örnek ilerlemesini hesabında görebiliyor; bu akış için en az bir uçtan uca test ve analitik başarı metriği tanımlanmış oluyor.

### Karar 2 — Seviye testinin statüsü ve çıktı sözleşmesi

**Karar:** Test yalnız `recommendedLevel` üretir; resmi CEFR belgesi, otomatik üst seviye yetkisi veya yeterlilik garantisi üretmez.

**Kabul kriteri:** API çıktısında önerilen başlangıç açık bir alan olarak tanımlıdır; UI’da “önerilen başlangıç” ifadesi görünür; test sonucu tek başına A2–C1 kilidini açmaz; örnek skor/öneri açıklaması ürün ve içerik sahibi tarafından onaylanmıştır.

### Karar 3 — Katalog ve içerik kaynağının sahibi

**Karar:** Ders, ünite, etkinlik, önkoşul ve yayın durumu için server-owned, sürümlü bir katalog sözleşmesi kullanılır; client yalnız bu sözleşmenin görünümünü oluşturur.

**Kabul kriteri:** Her açılabilir dersin tekil ID’si, seviyesi, sırası, yayın durumu, önkoşulu ve içerik sürümü vardır; server tamamlanmayan/yayınlanmayan dersi reddeder; client ve server manifest ayrışmasını yakalayan test bulunur.

### Karar 4 — Tamamlama ve beceri kanıtı tanımı

**Karar:** `lessonProgress` tek başına ürünün tamamlanma kaynağı değildir; etkinlik attempt’leri ve kanıt kriterleriyle ilişkilendirilir.

**Kabul kriteri:** En az pilot A1 derslerinde tamamlanma için gereken etkinlikler, doğru cevap/üretim kanıtı, can-do kontrolü, içerik sürümü ve `needs_review` durumu server-side saklanır; aynı mutation tekrar çağrıldığında duplicate kanıt üretmez.

### Karar 5 — İlerleme metriğinin tek kaynağı

**Karar:** Dashboard, profil ve öğrenme ekranı aynı server-side progress projection ve aynı katalog paydasını kullanır.

**Kabul kriteri:** Aynı kullanıcı için üç yüzeyde tamamlanan ders/ünite, yüzde, beceri özeti ve sıradaki adım aynı veriyi gösterir; katalog değiştiğinde metriklerin nasıl yeniden hesaplanacağı yazılıdır.

### Karar 6 — Profil ve veri yaşam döngüsü sınırı

**Karar:** Profil ilk sürümde yalnız gerekli alanları tutar; gerçek ad, yaş, adres, telefon, milliyet ve sağlık bilgisi istenmez. Dışa aktarma, silme ve kapatma sözleşmesi hazır olmadan bu vaatler UI’da tamamlanmış gösterilmez.

**Kabul kriteri:** `profiles` alanları ve gizlilik varsayılanları onaylanmıştır; kullanıcı kendi profilini okuyup güncelleyebilir; başka kullanıcının profilini okuyamaz; guest merge hassas veri taşımaz; çıkış sonrası korumalı veri ekranda kalmaz.

### Karar 7 — Yetki ve rol matrisi

**Karar:** MVP’de ziyaretçi/ücretsiz üye/admin sınırı; topluluk ve ücretli hizmet fazlarında teacher/moderator/support member rolleri ayrı ayrı tanımlanır. Yetki frontend’de değil server’da uygulanır.

**Kabul kriteri:** Her korumalı query/mutation için role, resource ownership, membership ve entitlement kontrolü yazılıdır; doğrudan API çağrısıyla UI kilidi atlanamaz; öğretmen yalnız atanmış öğrenci/sınıf kapsamını görebilir.

### Karar 8 — Topluluk pilotunun açılma koşulu

**Karar:** Public sosyal akış açılmaz; önce davetli sınıf/kanal içi metin, tek katman yorum, report/block/mute ve audit pilotu tamamlanır.

**Kabul kriteri:** Davetsiz kullanıcı özel içeriği göremez; her post/comment için üyelik kontrolü vardır; rapor ve moderasyon kararı kategori, gerekçe, aktör, zaman ve içerik referansıyla audit’e yazılır; 10–20 kullanıcıyla kapalı pilot gözlemlenmiştir.

### Karar 9 — Ücretli hizmet ve ödeme kapsamı

**Karar:** Ödeme sağlayıcısı ve hizmet sözleşmesi seçilmeden plan/entitlement veri modeli dondurulmaz. Ücretli özellikler öğrenme çekirdeğinin yerine geçmez.

**Kabul kriteri:** Planın sağladığı hizmet, öğretmen erişimi, canlı ders, iptal/iade ve webhook idempotency yazılıdır; satın alma olmadan ücretli kapsam aktif görünmez; ücretsiz üye temel A1 rotasını kullanabilir.

### Karar 10 — Ürün mesajı ve demo dürüstlüğü

**Karar:** Yayınlanmamış içerik, gerçek olmayan sosyal kanıt ve çalışmayan CTA aktif ürün gibi gösterilmez.

**Kabul kriteri:** Landing’deki “4.9/5”, “12 ülkeden öğrenci”, A1–C1 kapsamı ve “yakında” etiketleri gerçek veri veya açıkça demo/plan etiketiyle doğrulanmıştır; tüm header/footer/CTA linkleri gerçek hedefe gider; quality gate’te demo dürüstlüğü kontrolü geçer.

### Karar 11 — Faz geçiş kapısı

**Karar:** Bir faz; yalnız UI bitince değil, veri sözleşmesi, test, build, mobil/klavye/reduced-motion ve demo dürüstlüğü birlikte tamamlanınca kapanır.

**Kabul kriteri:** Her faz için değişen dosyalar ve karar günlüğü, ilgili E2E testleri, `pnpm check`, `pnpm test`, `pnpm build`, HTTP route smoke test ve manuel responsive/accessibility kontrolü kayıtlıdır; herhangi biri başarısızsa sonraki faz başlatılmaz.

## 6. Sonuç

Projenin en güçlü tarafı, ürün yönünün erken aşamada doğru seçilmiş olmasıdır: öğrenme rotası merkezdedir, örnek ders girişsiz denenebilir, topluluk kontrollü tasarlanır ve ücretli katman destek hizmeti olarak ayrılır. Mevcut route ve A1 öğrenme deneyimi bu tezi gösterecek kadar ileridir.

En önemli risk, görünen arayüz kapsamının veri ve yetki sözleşmesinden daha ileride olmasıdır. Profil, beceri kanıtı, tekrar, içerik sürümü, seviyeye geçiş, öğretmen erişimi ve topluluk güvenliği gerçek backend modelleri olmadan büyütülürse ürün mesajı ile gerçek yetenek ayrışır. Bu nedenle sonraki geliştirme adımı yeni ekran eklemek değil, Faz 0 kalite kapısını kapatmak ve ardından P1 hesap/ilerleme omurgasını kurmaktır.

Önerilen karar: **Önce sözleşme ve test altyapısını dondur; MVP’yi öğrenme döngüsünün kanıtı olarak sınırlı tut; P1’de güvenilir ilerleme ve profil omurgasını tamamla; P2’de tekrar ve beceri kanıtını derinleştir; topluluk ve ücretli hizmeti ancak kendi güvenlik/entitlement kabul kriterleriyle aç.**
