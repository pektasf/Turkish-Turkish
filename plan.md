# Türkçe Akademi — Uygulama Planı

## Ürün yaklaşımı
Türkçe Akademi, yabancılara Türkçe öğretmek isteyen bir Türk Dili ve Edebiyatı mezununun kişisel eğitim markasını, zamanla üyelikli bir çevrim içi eğitim platformuna dönüştürecek şekilde tasarlanır. İlk sürüm; güven veren tanıtım, ders başvurusu, ücretsiz seviye testi ve ileride öğrenci paneline evrilecek içerik mimarisini görünür kılar.

Uzun vadeli ürün konumu, **kendi kendine öğrenme merkezli ve gerektiğinde öğretmen desteği sunan dijital Türkçe öğrenme ekosistemi** olarak güncellenmiştir. Ücretsiz temel öğrenme deneyimi korunur; öğretmen pazaryeri, topluluk, çok dilli arayüz ve yapay zekâ destekli kişiselleştirme, çalışan öğrenme ve ölçme çekirdeğinin üzerine kademeli olarak eklenir. Ayrıntılı karar matrisi `PRODUCT_STRATEGY.md` dosyasındadır.

## Tasarım yönü

### Değerlendirilen stiller
- **Kültürlü editoryal akademi** — %0,06
- **Minimal teknoloji okulu** — %0,04
- **Renkli dil kulübü** — %0,08

### Seçilen yön: Kültürlü editoryal akademi
- **Design Movement:** Çağdaş editoryal tasarım ile geleneksel kitap/seramik/kâğıt referanslarını birleştiren dijital akademi.
- **Core Principles:** sıcak ama profesyonel; içerik hiyerarşisi güçlü; güven veren boşluk kullanımı; kültürel ayrıntılarla ayırt edici.
- **Color Philosophy:** Lacivert bilgi ve güveni, safran sarısı merakı ve Anadolu sıcaklığını, kiremit tonu insan temasını taşır; krem zemin ekranı ders notu gibi hissettirir.
- **Layout Paradigm:** Merkezî kart ızgarası yerine, sol hizalı editoryal akış; hero alanında metin ile eğik “öğrenme rotası” paneli; içerik bölümlerinde asimetrik vurgu.
- **Signature Elements:** El yazısı hissi veren bölüm etiketleri; seviye merdiveni/rota çizgisi; küçük mühür ve nokta desenleri.
- **Interaction Philosophy:** Her tıklama öğrenciyi bir sonraki adıma taşır; başvurular kısa ve güvenli; test sonucu anında anlamlı bir öneriye dönüşür.
- **Animation:** Yavaş ve ölçülü; hero rota noktaları sırayla görünür, kartlar hafifçe yükselir, CTA hover durumları kısa ve net olur.
- **Typography System:** Başlıklarda Fraunces, gövde ve arayüzde DM Sans; büyük başlıklar kısa, konuşkan ve nefes alan satır aralığıyla kullanılır.
- **Brand Essence:** Türkçeyi yalnızca kurallarla değil, kültür ve gerçek hayatla öğrenmek isteyenler için kişisel, özenli çevrim içi akademi. Kişilik: meraklı, sıcak, nitelikli.
- **Brand Voice:** Net, cesaretlendirici, kültürel ama akademik jargondan uzak. Örnek: “Türkçeyi ezberlemeyin; hayatın içinde kullanın.” / “İlk kelimeden akıcı sohbete, rotanızı birlikte çizelim.”
- **Wordmark & Logo:** “ü” harfinin iki noktasını konuşma balonu ve mühür motifi gibi kullanan iki satırlı logotip.
- **Signature Brand Color:** Safran sarısı `#E7A928`.

## İlk sürüm kapsamı
- Duyarlı ana sayfa ve navigasyon.
- Ders modelleri ve seviye rotası.
- Ücretsiz genel seviye tespit sınavı: 20 soru, dört bölüm, ilerleme göstergesi ve sonuç önerisi.
- Başvuru formu modalı: ad, e-posta, seviye, hedef ve not alanı.
- Materyal vitrini ve blog/öğrenme notları bölümü.
- Öğrenci platformu için gelecek özelliklerini görünür kılan güven alanı.
- `/manus-routes.json` route manifesti.

## Gelecek mimarisi
React + tRPC + Drizzle tabanı korunur. Başvurular ve tüm test türlerinin sonuçları veritabanı tabloları ve tRPC prosedürleriyle saklanır; kimlik doğrulama ile öğrenci paneli, içerik erişimi ve ilerleme takibi sıradaki öğrenme ürünü fazında bağlanır. Ödeme, canlı ders ve dosya depolama daha sonra bağımsız modüller olarak eklenebilir.

## Proje yapısı
- `client/src/pages/Home.tsx`: ana pazarlama ve etkileşimli ilk sürüm.
- `client/src/App.tsx`: route tanımları ve uygulama sağlayıcıları.
- `client/src/index.css`: marka teması, responsive düzen ve mikro etkileşimler.
- `public/manus-routes.json`: kaynak rotalarının platform manifesti.
- `drizzle/schema.ts`, `server/db.ts`, `server/routers.ts`: sonraki fazda kayıt/test/panel veri akışının ekleneceği backend katmanı.

## Eksiklikler yol haritası ve uygulama sırası

### Faz 1 — Operasyonel temel (tamamlandı)
Yönetici paneli; başvuruları, test sonuçlarını ve temel istatistikleri yönetici rolüyle gösterir. Öğrenci paneli; oturum açmış kullanıcının öğrenme rotasını, ilerleme özetini ve müfredat bağlantılarını görmesini sağlar. A1-C1 müfredat kataloğu, dersleri seviyelere ve modüllere ayırır.

### Faz 2 — Öğrenme ürünü (ilk dikey dilim tamamlandı)
`/ogrenme` alanında A1-C1 seviyelerine göre filtrelenen gerçek ders içerikleri, öğrenme hedefleri, kelime kutuları, örnek cümleler ve mini çoktan seçmeli pratikler bulunur. Dinleme için ilk özgün ses ve soru prototipi eklendi. Sıradaki adım, ders tamamlanma ve ilerleme kayıtlarını kullanıcı hesabına bağlamak; ardından dinleme, yazma ve konuşma etkinliklerini öğrenme rotasına bağlamaktır.

### Faz 3 — Ölçme ve CEFR kanıtı (aktif)
Test merkezi; beş ayrı akışa ek olarak A1-B2 düzeylerini beşer soruyla kapsayan 20 soruluk genel seviye tespit sınavına ulaştı. Sınav; dil bilgisi, zamanlar, hâl ekleri, bağlaçlar, koşul yapıları, kelime/ifade bilgisi ve paragraf-anlama alanlarını dengeli biçimde ölçer. Tüm test türlerinin sonuçları test türü, toplam soru sayısı ve giriş yapmış kullanıcı ilişkisiyle `test_attempts` tablosuna kaydedilir; eski kayıtlar migration ile korunur. Sıradaki adım dinleme, yazma ve konuşma bölümlerini eklemektir. Her beceri için ayrı puan ve CEFR can-do hedefleri tutulur. Pilot uygulama, madde analizi, güvenirlik ve standard-setting süreci için ölçme-değerlendirme uzmanı iş akışı hazırlanır. Resmî onay iddiası ancak dış uzman doğrulaması ve ilgili kurum süreçlerinden sonra değerlendirilebilir.
### Faz 3 — Ölçme ve CEFR kanıtı (aktif)
Test merkezi; altı ayrı akışa ek olarak A1-B2 düzeylerini beşer soruyla kapsayan 20 soruluk genel seviye tespit sınavına ulaştı. Sınav; dil bilgisi, zamanlar, hâl ekleri, bağlaçlar, koşul yapıları, kelime/ifade bilgisi ve paragraf-anlama alanlarını dengeli biçimde ölçer. Tüm test türlerinin sonuçları test türü, toplam soru sayısı ve giriş yapmış kullanıcı ilişkisiyle `test_attempts` tablosuna kaydedilir; eski kayıtlar migration ile korunur. Dinleme prototipi ve özgün A1-A2 ses kaydı eklendi; sıradaki adım dinlemeyi A2-B2 düzeylerine genişletmek, ardından yazma ve konuşma bölümlerini eklemektir. Her beceri için ayrı puan ve CEFR can-do hedefleri tutulur. Pilot uygulama, madde analizi, güvenirlik ve standard-setting süreci için ölçme-değerlendirme uzmanı iş akışı hazırlanır. Resmî onay iddiası ancak dış uzman doğrulaması ve ilgili kurum süreçlerinden sonra değerlendirilebilir.

### Faz 4 — Öğretmen desteği, ticari ve canlı eğitim
Ders paketleri, öğretmen profilleri, uzmanlık alanları, randevu takvimi, Stripe ödeme, canlı ders bağlantıları, otomatik hatırlatmalar, iptal/iadeler ve ders sonrası öğretmen geri bildirimi eklenir. Öğrenci, öğretmen satın almadan da temel öğrenme rotasını sürdürebilmelidir.

### Faz 5 — Güvenlik, uyumluluk ve dağıtım
KVKK/gizlilik metinleri, veri dışa aktarma/silme, çerez tercihi, rate limit, spam koruması, audit log, otomatik testler, sitemap/robots ve sosyal paylaşım metadata’sı tamamlanır.

### Faz 6 — Kontrollü öğrenme topluluğu
Seviye bazlı gruplar, öğrenci/öğretmen profilleri, rol hiyerarşisi, soru-cevap, kronolojik sosyal akış, yazı paylaşımı, yorum, beğeni/kaydetme ve konuşma pratiği; raporlama, engelleme, moderasyon kuyruğu, işlem geçmişi, bildirimler ve topluluk kurallarıyla birlikte küçük bir davetli pilot olarak açılır. `profiles`, `roles`, `groups`, `group_members`, `posts`, `comments`, `reactions`, `reports`, `blocks`, `notifications` ve `moderation_actions` veri varlıkları ayrı yetki sınırlarıyla tasarlanır. Güvenlik ve moderasyon araçları hazır olmadan herkese açık topluluk başlatılmaz.

### Faz 7 — Uluslararasılaşma ve kişiselleştirme
Kullanıcı davranışı ve pazar verisine göre bir hedef pazar seçilir; çok dilli arayüz ve onboarding pilotu hazırlanır. Sonraki aşamada beceri sonuçlarına göre önerilen çalışmalar, öğrenme analitiği ve öğretmen denetimli yapay zekâ destekli taslak geri bildirim eklenir. Yapay zekâ, öğretmen veya ölçme-değerlendirme kararının yerine konumlandırılmaz.

## A1 sonrası ürün mimarisi notu — onboarding ve erişim sınırları

Bu aşamada yalnızca A1 öğrenme ürünü Preview’da hazırlanır. Ürün gereksinimi olarak; ziyaretçi giriş yapmadan tanıtım, örnek içerik ve temel açık materyallere erişebilmelidir. Kayıt/giriş sonrasındaki ilk ana adım seviye tespit sınavıdır; sonuç, kullanıcıyı uygun başlangıç seviyesine ve ücretsiz başlangıç öğrenme patikasına yönlendirir.

İleride ücretsiz başlangıç patikasından ayrı bir ana ders alanı tasarlanacaktır. Bu alanın bilgi mimarisi ayrıca planlanacak; bu A1 diliminde A2-C1 içerik üretimi, topluluk, profil veya ticari alan geliştirmesi yapılmayacaktır. A1 tamamlanmadan üst seviye derslerin kilitli görünmesi kuralı korunacaktır. Kilit mesajları ilerleme diliyle sınırlı tutulur: “Önce A1 rotanı tamamla” ve “Ön koşul tamamlanmadı”.

## Ürün genişleme planı — uzman araştırması sonrası

Bu bölüm, sekiz uzman incelemesinden sonra önceki planın üzerine eklenmiştir. Ayrıntılı bulgular `docs/product-architecture-expert-review.md` içindedir. Yeni özellikler aynı anda açılmayacak; önce A1 öğrenme akışının güvenilirliği, erişilebilirliği ve veri sözleşmeleri tamamlanacaktır.

### 30 gün — öğrenme omurgası ve yayın öncesi güven

- `LearningLibrary.tsx` davranış korunarak öğrenme shell’i, navigasyon durumu, ilerleme özeti, ders kartı, A1 oynatıcı ve ünite görevi modüllerine ayrılacak.
- `/ogrenme`, `?level=A1&unit=...` ve `?lesson=...` URL sözleşmesi; `pushState`, `replaceState`, `popstate`, Back/Forward ve deep-link davranışıyla sabitlenecek.
- Ders modalında focus-on-open, Tab/Shift+Tab döngüsü, Escape, inert arka plan, scroll lock ve focus-return uygulanacak.
- Gerçek sonraki ders rota sırasından hesaplanacak; sabit `a1-tanisma` yönlendirmesi kaldırılacak.
- `lessonProgress.complete` sunucu tarafı katalog allowlist’i, erişim/önkoşul kontrolü, idempotency ve Zod input/output sözleşmeleriyle korunacak.
- Public başvuru ve test uçlarına rate limit, payload limiti, duplicate suppression, bot koruması ve PII’siz log eklenecek.
- Misafir örnek ders ve OAuth akışı korunacak; yeni parola sistemi eklenmeyecek. Minimum profil/gizlilik sözleşmesi yazılacak.

### 31–60 gün — beceri kanıtı, profil, sınırlı topluluk ve ödül pilotu

- A1-1, A1-2, A1-3 ve A1-12’de `learner_progress`, `skill_evidence` ve minimum `learning_events` modeli pilotlanacak.
- Dört beceri, `activityId`, `attemptId`, `rubricVersion`, `contentVersion` ve `reviewDueAt` saklanacak; “Devam et” son etkinliğe, “Tekrar” yeni denemeye bağlanacak.
- `/profil` altında takma ad, arayüz dili, hedef, seviye ve bildirim tercihi isteğe bağlı olacak; export/delete ve guest merge akışları tanımlanacak.
- Topluluk ilk olarak davetli A1 sınıfı, öğretmen duyuruları ve ünite panolarıyla sınırlı tutulacak. Varsayılan görünürlük sınıf/kanal içi olacak; rapor, engelleme ve audit baştan bulunacak.
- İlk ödül; sunucu doğrulamalı tek beceri rozeti ve isteğe bağlı kişisel hedeftir. Leaderboard, kayıp-seri, rastgele kutu ve parasal ödül kapsam dışıdır.

### 61–90 gün — kontrollü beta ve öğretmen görünümü

- Atanmış sınıf kapsamlı salt-okunur öğretmen görünümü ve görev bazlı RBAC eklenecek.
- Moderasyon kuyruğu, rapor kategorileri, SLA, karar gerekçesi, itiraz, blok/mute ve spam limiti devreye alınacak.
- İçerik manifesti server-only ve sürümlü hale getirilecek; `publishedAt`, `locale`, `skill` ve `rubricVersion` kalite kapısına bağlanacak.
- A1-12 dört becerili portfolyo görevi olarak kullanılacak; A2 erişimi yalnızca ünite sayısına değil, kanıt paketi ve uzman kontrolüne dayalı beta kararıyla açılacak.
- Playwright/axe, auth matrix, IDOR, rate-limit, migration, reduced-motion, düşük bant genişliği ve ses yokluğu testleri yayın öncesi kapı yapılacak.
- 10–20 davetli yabancı öğrenenle kapalı önizleme başlatılacak; güvenlik, erişilebilirlik ve ilk görev başarısı geçmeden kapsam genişletilmeyecek.

### Ürün ilkeleri

- `/ogrenme` birincil öğrenme yüzeyi olarak kalacak; yeni kullanıcı için tek ana CTA “Örnek derse başla”, geri dönen kullanıcı için “Kaldığın yerden devam et” olacak.
- A1 ilerlemesi yalnızca `completedAt` değildir; rota durumu, son etkinlik, beceri kanıtı, deneme, rubrik/içerik sürümü ve tekrar tarihi ayrı tutulacak.
- OAuth korunacak, veri minimizasyonu uygulanacak; gerçek ad, yaş, adres, telefon, milliyet ve sağlık bilgisi varsayılan olarak istenmeyecek.
- Topluluk genel sosyal ağ değil, önce davetli ve moderasyonlu A1 öğrenme alanıdır. DM, herkese açık profil, dosya/ses/video ve leaderboard ilk sürümde kapalıdır.
- Ödül öğrenmenin yerine geçmeyecek; hız, ekran süresi veya kayıp-seri yerine anlamlı üretim, geri bildirim sonrası yeniden deneme ve beceri kanıtı desteklenecek.

## Kapsam güncellemesi — uygulanabilir yol haritası

Bu sürümde Supabase/backend hizmetleri, gerçek hesap ve kalıcı kullanıcı verisi, gerçek ödeme, öğretmen profili, öğretmen takvimi/rezervasyon, seans paketi ve canlı öğretmen hizmetleri kapsam dışıdır. Bu alanlar backlog’da ertelenir; prototipte çalışan özellik gibi gösterilmez. Yayınlama, domain bağlama veya internete açma yapılmaz; yalnızca Preview kullanılır.

### Dilim kalite kapısı

Her dilim için sıra değişmez: önce kabul kriteri, sonra test senaryosu, sonra uygulama. Uygulama sonrası `pnpm check`, ilgili testler, `pnpm build`, manuel akış, mobil görünüm, klavye erişimi ve demo dürüstlüğü kontrol edilir. Bir dilimin kabul/test/build sonucu başarısızsa sonraki dilime geçilmez. Başarılı dilim ayrı bir commit ile kaydedilir ve mevcut GitHub/Manus teslim akışına pushlanır; otomatik yayınlama açılmaz.

### P0 mevcut kodlama sırası

1. İstemci URL durumu ve kanonik `/ogrenme` sözleşmesi.
2. Ders açılışı/kapanışı, `pushState`/`replaceState`, `popstate`, Back/Forward ve deep-link.
3. Modal focus-on-open, focus trap, Escape, inert arka plan, scroll lock ve focus-return.
4. Müfredat sırasından gerçek `nextLesson` geçişi.
5. Server-owned lesson allowlist, A1 önkoşulu, idempotent tamamlanma ve Zod/tRPC hata sözleşmesi.

P0 tamamlanıp kapıdan geçmeden A1 içerik genişletmesi, kelime defteri veya topluluk prototipi kodlanmayacaktır.

### P0 sonrası A1 içerik hattı — Ünite 5–6

P0 kapısından sonra Ünite 5–6 tamamlanacaktır: yemek/alışveriş/miktar/fiyat/sipariş ve hobiler/tercihler/davetler/genel tekrar/bütünleşik A1 görevleri. Her ders hedef, tahmini süre, bağlam, kelime, dil yapısı, fark etme, kontrollü pratik, okuma, dinleme, konuşma, yazma ve yansıtma bölümlerini taşımalıdır. Açık uçlu konuşma/yazma için kesin otomatik yeterlilik sonucu verilmeyecek; yönerge, öz değerlendirme ve ileride öğretmen geri bildirimi alanı sağlanacaktır. Hedef içerik envanteri yol haritasındaki 24 ders sayısına göre ayrıca doğrulanacak; mevcut A1 rota kimlikleriyle çakışma yaratılmayacaktır.

Her yeni A1 dersi içerik uzman kapısından geçer: dil doğruluğu, doğallık, A1 uygunluğu, görev–materyal–değerlendirme hizası, dört beceri dengesi, tek doğru cevaplı etkinlik cevap anahtarı ve kapsayıcılık yeniden doğrulanır. A1 hedefleri CEFR can-do referanslı ürün/pilot hedefleridir; resmi sınav, akreditasyon veya sertifika değildir.

### Telif, araştırma ve medya kayıtları

İnternet/kitap araştırmasında telifli kitapların sayfaları, alıştırmaları, cevap anahtarları, görselleri, uzun metinleri ve sesleri depoya alınmayacaktır. Yalnızca konu sırası, dilbilgisi kapsamı, görev türü ve pedagojik yapı incelenerek özgün içerik üretilecektir. Her kaynak için ad, URL, erişim tarihi, lisans/telif durumu, yararlanılan fikir ve depoya alınmayan içerik kaydedilecektir. Açık lisans/kamu malı kaynaklarda lisans, atıf ve türev kullanım koşulları doğrulanacak; lisansı belirsiz medya kullanılmayacaktır.

Ses önceliği özgün kayıt, izinli kayıt veya uygun CC0/CC sesidir. Her ses için metin, kaynak/üretici, kayıt tarihi, lisans, atıf, kullanım kapsamı, hız, seviye, kalite kontrolü ve format kaydı tutulacaktır. Ses bulunmadığında arayüz bunu dürüstçe belirtecek; erişilebilir metin ve cihaz TTS alternatifi sunacaktır. Telifli kitap sesleri ve rastgele YouTube indirmeleri kullanılmayacaktır.

### Kelime hedefleri ve kelime kartı sözleşmesi

CEFR sabit kelime sayısı dikte etmez. Aşağıdaki sayılar yalnız ürün/pilot başlangıç varsayımlarıdır ve resmi seviye şartı olarak sunulmaz: A1 günde 5–8 yeni öğe + 10–15 tekrar; A2 6–10; B1 8–12; B2 10–15; C1 10–15. Öğrenci hedefi azaltıp artırabilir; arayüz “kesin öğrenilmesi gereken sayı” değil, öneri/tamamlanan/tekrar bekleyen dilini kullanır.

Kelime kartı lemma/temel biçim, sözcük türü, kısa doğal açıklama, arayüz anlamı, özgün örnek, kalıp/eşdizim, çekim/ünlü uyumu notu, telaffuz ve lisanslı/özgün ses, seviye, tema ve aralıklı tekrar durumunu destekler. Kelime sayımı yüzey biçimleri yerine pedagojik lemma ve kalıplarla yapılır; hedefler pilotta tamamlanma, hatırlama ve bırakma verisiyle ayarlanır.

## v2 revizyonu — kurgu ve uygulama planı bağlantısı (2026-12-04)

Bu bölüm sonradan eklenmiştir; yukarıdaki içerik silinmemiştir. Yeni anlatı, bilgi mimarisi ve öğrenme yolculuğu [docs/kurgu-v2.md](docs/kurgu-v2.md) içinde; dilimler, kabul kriterleri, testler, efor ve paralellik [docs/plan-v2.md](docs/plan-v2.md) içinde tanımlanmıştır. Uygulanacak iş listesi artık `plan-v2.md` §2–§4'tür.

**Yeni sıra:** P0 güven ve tutarlılık (ortak shell, CSS tekrarı, örnek ders akışı, 12 durak çerçevesi, 404) → P1 içerik kapsamı (ünite 4–9 ve 12) → P2 ürünleşme (üye shell, beceri kanıtı, ticari yüzey).

**Bu planla çelişen veya eskimiş maddeler (silinmedi, işaretlendi):**

1. "Kapsam güncellemesi" bölümündeki "gerçek hesap ve kalıcı kullanıcı verisi … kapsam dışıdır" maddesi güncel kodla çelişiyor: Manus OAuth, `lesson_progress` ve `test_attempts` çalışıyor. Madde artık "P2'ye ertelenen ticari/hesap genişlemesi" olarak okunmalıdır.
2. "Faz 2 — Öğrenme ürünü" bölümündeki "A1-C1 seviyelerine göre … gerçek ders içerikleri" ifadesi abartılı: A2–C1'de yalnız sekiz taslak ders (5 mini ders + 3 dinleme) var. `kurgu-v2` bu dersleri "Çok yakında" etiketiyle kapsam dışına alır.
3. "Faz 3 — Ölçme ve CEFR kanıtı (aktif)" başlığı iki kez yazılmış (56–59. satırlar) ve biri "beş", diğeri "altı ayrı akış" diyor. Güncel test merkezi altı akıştır; ilk kopya eskidir.
4. "A1 sonrası ürün mimarisi notu" bölümündeki kilit dili ("Önce A1 rotanı tamamla" / "Ön koşul tamamlanmadı") güncel arayüzle uyuşmuyor: kilitli ünite kartında görünen etiket yalnız "Sırada". `kurgu-v2` görünür kilit nedeni olarak "Ünite N tamamlanınca açılır" der; teknik ifade yalnız yardımcı metinde kalır.
5. "Ürün ilkeleri" bölümündeki "yeni kullanıcı için tek ana CTA 'Örnek derse başla'" ilkesi doğrudur; mevcut hero bu ilkeyi ihlal ediyor (`a1-1` diye bir ders kimliği yok). Düzeltme P0-3'te.
6. "P0 mevcut kodlama sırası" tamamlanmıştır; `plan-v2` P0'ı yeni kapsamla (ortak shell, 404, örnek ders, 12 durak çerçevesi) yeniden tanımlar.
7. "A1 içerik hattı — Ünite 5–6" bölümündeki "yol haritasındaki 24 ders sayısı" ile güncel 12 ünite / 12 durak modeli çelişiyor. `plan-v2` 12 durağı esas alır; ünite başına 1 görev dersi + ek pratik kararı P1-1'de verilir.

## 2026-12-18 aktif yürütme planı

Bu dosyanın önceki tarihli faz notları korunmuştur. Güncel geliştirme sırası ve çıkış kapıları için [Onaylı Akademi Uygulama Planı](docs/academy-execution-plan-2026-12.md) esas alınır. Kullanıcı tüm ürün katmanlarının geliştirilmesine onay vermiştir; uygulama yine de öğrenme çekirdeği, ilerleme/kanıt ve güvenlik kapıları geçilmeden topluluk, öğretmen ve ödeme özelliklerini üretim özelliği gibi açmayacaktır.
