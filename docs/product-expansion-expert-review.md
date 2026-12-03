# Türkçe Akademi — Ürün Genişleme ve Uzman İnceleme Raporu

Tarih: 2026-12-04

## Karar

Türkçe Akademi’nin mevcut A1 içeriği ve öğrenme rotası, ürün genişletmeye uygun bir çekirdek oluşturuyor. Ancak yeni özellikleri aynı anda açmak yerine, güvenilir öğrenme kaydı ve erişilebilir navigasyon önce gelmeli. Önerilen ürün sırası şöyledir:

1. A1 öğrenme akışını URL, tarayıcı geri/ileri, modal erişilebilirliği ve gerçek sonraki ders davranışıyla sağlamlaştırmak.
2. Misafirden hesaba geçişi, minimum profil alanlarını, veri gizliliğini ve dört beceriye dayalı ilerleme kanıtını kurmak.
3. Davetli A1 sınıfı içinde sınırlı topluluk pilotu açmak; moderasyon ve raporlamayı ilk sürümden itibaren dâhil etmek.
4. Rekabetçi olmayan, beceri kanıtına bağlı rozetleri ve isteğe bağlı kişisel hedefleri denemek.
5. Atanmış sınıf kapsamlı öğretmen görünümü ve kontrollü beta ile ilerlemek.

Bu rapor, mevcut projeyi yayınlama veya domain bağlama kararı değildir. Proje önizleme ortamında kalmalıdır.

## Mevcut durumun uzman sentezi

Mevcut bilgi mimarisi `/ogrenme` etrafında kuruluyor. A1 rotası, 12 üniteli zaman çizelgesi, ilerleme özeti, ders kütüphanesi ve modal ders oynatıcısı aynı yüzeyde bulunuyor. A1 içerik kalite kapısı geçti; `a1Curriculum.ts` içinde hedef, dört beceri, görev, kültür ve değerlendirme alanları var. `lessonProgress` kullanıcı-ders tamamlanmasını saklıyor; misafir A1-1 örnek ilerlemesi localStorage ile tutulup giriş sonrası hesaba aktarılıyor.

Bu omurga iyi bir başlangıç olsa da ilerleme hâlâ ağırlıklı olarak `lessonId + completedAt` durumuna indirgenmiş durumda. Beceri kanıtı, deneme geçmişi, son etkinlik, tekrar tarihi, içerik/rubrik sürümü ve öğretmen görünümü henüz yok. Ayrıca ders modalı ve ünite seçimi URL geçmişiyle tam eşleşmiyor; `onNext` davranışının gerçek sıradaki derse geçmesi gerekiyor.

## Uzmanların ortak öncelikleri

### Navigasyon, sayfa içeriği ve geçişler

`LearningLibrary.tsx` URL’den seviye, ünite ve ders okuyabiliyor; fakat ders açılışı ve ünite seçimi her zaman URL geçmişine yazılmıyor. `pushState`, `replaceState` ve `popstate` ayrımı netleştirilmeli. Modal açılırken URL’ye ders kimliği eklenmeli; Back, Forward, Escape ve Kapat düğmesi aynı ekran durumunu üretmeli.

Modal için gerçek erişilebilirlik davranışı gerekiyor: açılış odağı, Tab/Shift+Tab döngüsü, Escape, arka planın inert olması, scroll kilidi ve kapanınca odağın tetikleyen karta dönmesi. `aria-modal=true` tek başına yeterli değildir. Sabit `a1-tanisma` sonraki ders yönlendirmesi kaldırılmalı ve rota sırasından türetilen `nextLessonId` kullanılmalıdır.

### UI/UX ve frontend deneyimi

İlk ziyaretçide tek ana karar görünmelidir: “Örnek derse başla”. İkincil seçenek “Seviye testiyle başla” olabilir. 12 ünite ve filtreler ikincil katmanda tutulmalıdır. Mobilde 320/375/414 px genişlikler, 200% metin büyütme, sanal klavye, dokunma hedefleri ve yatay taşma ayrıca doğrulanmalıdır.

Ürün; yükleniyor, hata, kaydediliyor, kaydedildi, ses desteklenmiyor ve tekrar dene durumlarını ortak bir durum sözlüğüyle göstermelidir. A1 öğrencileri için başlangıç yönergelerinde sade dil veya sınırlı İngilizce yardım değerlendirilebilir; Türkçe öğrenme hedefi gölgelenmemelidir.

### Eğitim içerikleri ve öğrenme yolculuğu

A1 rotası CEFR’in iletişimsel “can-do” yaklaşımına yakın güçlü bir temel taşıyor. Bir sonraki adım, her üniteyi yalnızca tamamlandı olarak değil; dinleme, konuşma, okuma ve yazma kanıtlarıyla “başlangıç / çalışılıyor / kanıtlandı / tekrar önerilir” profili olarak göstermektir.

Tek seferlik tamamlama yerine basit bir 1–3–7 günlük geri getirme döngüsü pilotlanmalıdır. İlk aşamada karmaşık adaptif algoritma gerekmez. Yanlış yapılan veya düşük güvenli alanlar daha erken, ustalaşılan alanlar daha seyrek tekrar edilebilir. A1-12 final projesi, dört beceriyi birleştiren portfolyo çekirdeği olarak kullanılmalıdır.

### Kullanıcı kaydı, profil ve gizlilik

Mevcut OAuth yaklaşımı korunmalı; aceleyle yeni bir parola sistemi eklenmemelidir. İlk profil sürümünde yalnızca takma ad/görünen ad, arayüz dili, öğrenme hedefi, seviye tercihi ve bildirim tercihi gibi isteğe bağlı alanlar olmalıdır. Gerçek ad, yaş, telefon, adres, milliyet ve sağlık bilgisi varsayılan olarak istenmemelidir.

Profil ve gizlilik yüzeyi; hangi verinin neden toplandığını, kimlerin gördüğünü, ne kadar saklandığını ve nasıl silineceğini açıklamalıdır. Kullanıcı kendi verisini görme, düzeltme, dışa aktarma ve hesabını silme yoluna sahip olmalıdır. Misafir ilerlemesi hesaba aktarılırken yalnızca örnek ders durumu taşınmalı; e-posta veya serbest metin localStorage’a yazılmamalıdır.

### Topluluk mimarisi

İlk topluluk sürümü genel bir sosyal ağ olmamalıdır. Pilot yalnızca davetli A1 sınıfı, öğretmen duyuruları ve ünite çalışma panolarıyla sınırlandırılmalıdır. Varsayılan görünürlük sınıf/kanal içi olmalı; özel mesaj, herkese açık profil, dosya/ses/video yükleme ve arama motoru görünürlüğü ilk sürümde kapalı kalmalıdır.

Önerilen asgari varlıklar `community_spaces`, `classes`, `channels`, `memberships`, `posts`, `comments`, `reactions`, `reports`, `moderation_actions`, `blocks`, `notifications` ve `audit_events` tablolarıdır. Roller `user`, `teacher/content-editor`, `support-readonly` ve `admin` olarak ayrılmalıdır. Moderasyon kararı içerikten ayrı tutulmalı; raporlama, karar gerekçesi ve itiraz akışı bulunmalıdır.

### Ders takibi ve öğrenci ilerlemesi

İlerleme üç katmana ayrılmalıdır:

- `learner_progress`: rota, ünite, ders, son etkinlik ve durum.
- `skill_evidence`: beceri, etkinlik, deneme, kanıt türü, ölçüt sonuçları, rubrik sürümü ve içerik sürümü.
- `learning_events`: anonimleştirilmiş ve minimum olay verisi.

Tamamlanma istemcinin gönderdiği `completed=true` bilgisine dayanmamalıdır. Sunucu; lesson, activity, skill, önkoşul, yayın durumu ve rubrik sürümünü allowlist ile doğrulamalıdır. Mevcut kullanıcı-ders unique index korunabilir; deneme ve kanıtlar ayrı tablolara taşınmalıdır.

İlk öğretmen görünümü salt okunur ve atanmış sınıfla sınırlı olmalıdır. Öğretmen yalnızca son etkinlik, ünite/beceri özeti, tekrar ihtiyacı ve öğrencinin açıkça paylaştığı kanıtı görmelidir. Ham sağlık, adres, aile veya serbest metin verisi varsayılan görünür olmamalıdır.

### Ödül, motivasyon ve gamification

Önizlemede leaderboard, günlük kayıp-seri, rastgele kutu, parasal ödül ve puan cezası açılmamalıdır. İlk ödül dikey dilimi tek bir açıklanabilir beceri rozeti ve isteğe bağlı 1–2 haftalık kişisel hedeften oluşmalıdır.

Rozet; hız, ekran süresi veya soru sayısına değil, anlamlı Türkçe üretime, geri bildirim sonrası yeniden denemeye ve dört beceri kanıtına bağlanmalıdır. “Seri” yerine “esnek pratik ritmi” dili kullanılmalı; mola ve telafi desteklenmeli, kaçırılan gün kullanıcıyı cezalandırmamalıdır. Tüm kutlamalar reduced-motion, sessiz mod, klavye ve ekran okuyucu kullanımına uygun olmalıdır.

## 30/60/90 günlük uygulama planı

### İlk 30 gün — Omurga ve yayın öncesi güven

- `LearningLibrary.tsx` davranış korunarak `LearningShell`, `NavigationState`, `ProgressSummary`, `LessonCard`, `A1LessonPlayer` ve `UnitTask` modüllerine ayrılır.
- `/ogrenme`, `?level=A1&unit=a1-2` ve `?lesson=a1-tanisma` URL sözleşmesi yazılır; deep-link, Back/Forward ve popstate testleri eklenir.
- Modal focus-on-open, Tab/Shift+Tab trap, Escape, inert arka plan, scroll lock ve focus-return uygulanır.
- Responsive menü, skip link, görünür focus, 320 px, 200% zoom ve ekran okuyucu smoke testleri tamamlanır.
- `onNext` gerçek rota sırasından hesaplanır.
- `lessonProgress.complete` için sunucu tarafı katalog allowlist’i, önkoşul/erişim kontrolü, idempotency ve Zod input/output sözleşmeleri eklenir.
- Public başvuru ve test uçlarına rate limit, payload limiti, duplicate suppression, bot koruması ve PII’siz log eklenir.
- OAuth, minimum profil ve gizlilik sözleşmesi yazılır; yeni parola sistemi eklenmez.

### 31–60 gün — Öğrenme kaydı, profil, topluluk ve ödül pilotu

- A1-1, A1-2, A1-3 ve A1-12 için dört beceri kanıtı, `activityId`, `attemptId`, `rubricVersion`, `contentVersion` ve `reviewDueAt` içeren minimal ilerleme modeli uygulanır.
- “Devam et” son etkinliğe, “Tekrar” yeni denemeye dönüştürülür; 1–3–7 günlük düşük riskli geri getirme pilotu başlar.
- `/profil` altında takma ad, arayüz dili, hedef, seviye ve bildirim tercihi isteğe bağlı yapılır; guest merge ve export/delete akışları tanımlanır.
- Toplulukta yalnızca davetli sınıf içi metin gönderisi ve tek katman yorum açılır. Raporlama, engelleme, görünürlük, retention ve audit sözleşmesi ilk sürüme dahil edilir.
- A1-2 anonim dil haritası ve A1-7 hayali karakter seçenekleri korunur.
- Tek beceri rozeti ve 1–2 haftalık kişisel hedef eklenir; leaderboard, kayıp-seri ve rastgele/parasallaştırılmış ödül eklenmez.

### 61–90 gün — Kontrollü beta ve ürünleşme

- Atanmış sınıf kapsamlı, salt okunur öğretmen görünümü eklenir.
- RBAC user, teacher/content-editor, support-readonly ve admin olarak ayrıştırılır.
- Moderasyon kuyruğu, rapor kategorileri, SLA, karar gerekçesi, itiraz, blok/mute ve spam limiti devreye alınır.
- Server-only sürümlü içerik manifesti; `publishedAt`, `locale`, `skill` ve `rubricVersion` alanlarıyla uygulanır.
- A1-12 dört becerili portfolyo görevi olur; A2 açılışı kanıt paketi ve uzman kontrolüyle beta olarak etiketlenir.
- Playwright/axe, auth matrix, IDOR, rate-limit, migration, reduced-motion, düşük bant genişliği ve ses yokluğu testleri CI yayın kapısına bağlanır.
- 10–20 davetli yabancı öğrenenle kapalı önizleme başlatılır; erişilebilirlik, veri güvenliği ve ilk görev başarısı geçmeden kapsam genişletilmez.

## Önerilen teknik yapı

Mevcut React 19 + Express + tRPC + Drizzle/MySQL modüler monoliti korunmalıdır. İlk aşamada mikroservis kurulması önerilmez.

İstemci tarafında `client/features/learning`, `client/features/auth`, `client/features/community` ve `client/features/awards` sınırları oluşturulabilir. Sunucu tarafında `server/routers/{auth,profile,learning,community,awards,teacher}.ts` ve bunların arkasında service/repository katmanları kullanılmalıdır. Router doğrudan veritabanı işlemlerini taşımamalı; Zod input/output sözleşmeleri ortaklaştırılmalıdır.

Minimum öğrenme veri sözleşmesi şu alanları hedeflemelidir: `unitId`, `lessonId`, `activityId`, `attemptId`, `skill`, `evidenceType`, `criterionResults`, `score`, `rubricVersion`, `contentVersion`, `submittedAt`, `durationBucket`, `feedbackShown`, `retentionUntil`. Ham öğrenci yazısı ve ses kaydı varsayılan olarak uzun süreli tutulmamalıdır.

Operasyon tarafında request ID, redacted structured log, tRPC hata/latency ölçümü, `/healthz`, `/readyz`, DB/audio/progress/rate-limit metrikleri, versioned Drizzle migration ve backup/restore provası gerekir. E-posta, serbest metin, auth token ve sağlık/adres içeriği loglara girmemelidir.

## Başarı ölçütleri

- İlk beş dakikada örnek derse başlama ve A1-1 tamamlama oranı.
- Deep-link, Back/Forward, Escape, close ve focus-return başarı oranı.
- Dört beceri kanıtı kapsama oranı ve 1–3–7 günlük tekrar dönüşü.
- Yazma değerlendirmesinde doğal varyantların yanlış reddedilme oranı.
- Guest merge çakışmaları, profil export/delete başarısı ve retention temizliği.
- Sınıf içi yararlı yanıt oranı, rapor başına ilk inceleme süresi, itiraz sonucu ve kişisel veri ifşası.
- Rozet sonrası tekrar deneme, kişisel hedefe ulaşma, beceri dengesi, 7/30 günlük geri dönüş ve algılanan baskı.
- Teknik olarak p50/p95 latency, 4xx/5xx, audio fallback, rate-limit hit, migration sonucu ve başlangıç performansında LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 başlangıç bütçeleri.

## Kritik riskler

İstemci kilitleri veya completed bayrakları güvenlik sınırı olarak kullanılmamalıdır. Sunucu tarafı katalog, erişim, rubrik ve idempotency doğrulaması olmadan yanlış ilerleme veya ödül üretilebilir.

Tek `completedAt` sinyali dört beceri arasındaki asimetriyi gizler. A1 ilerlemesi resmi CEFR sertifikası gibi sunulmamalı; Türkçe bağlamına uyarlanmış can-do kanıt profili ve beta etiketi kullanılmalıdır.

Toplulukta sınıf dışı erişim, taciz ve kişisel veri ifşası riski vardır. Varsayılan sınıf görünürlüğü, least privilege, rapor/itiraz, insan moderasyonu ve tehdit modeli olmadan kapsam genişletilmemelidir.

Seri, leaderboard ve süreli kutlamalar düzensiz veya erişilebilirlik ihtiyacı olan öğrencileri cezalandırabilir. Esnek hedefler, opt-out, reduced-motion ve rekabetsiz rozetler tercih edilmelidir.

## Kaynaklar

[1]: https://www.w3.org/TR/WCAG22/ "Web Content Accessibility Guidelines 2.2"
[2]: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ "WAI-ARIA Authoring Practices — Modal Dialog"
[3]: https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API "MDN — Working with the History API"
[4]: https://www.nngroup.com/articles/mobile-app-onboarding/ "Nielsen Norman Group — Mobile-App Onboarding"
[5]: https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors "Council of Europe — CEFR descriptors"
[6]: https://www.edresearch.edu.au/guides-resources/practice-guides/spacing-and-retrieval-practice-guide-full-publication "AERO — Spacing and Retrieval Practice"
[7]: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html "OWASP — Authentication Cheat Sheet"
[8]: https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html "OWASP — Forgot Password Cheat Sheet"
[9]: https://pages.nist.gov/800-63-4/sp800-63b.html "NIST SP 800-63B"
[10]: https://eur-lex.europa.eu/eli/reg/2016/679/oj "EU GDPR official text"
[11]: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html "OWASP — Threat Modeling Cheat Sheet"
[12]: https://www.edpb.europa.eu/topics/ai-and-technology/privacy-by-design-and-by-default_en "EDPB — Privacy by design and by default"
[13]: https://digital-strategy.ec.europa.eu/en/policies/illegal-content-online-platforms "European Commission — Illegal content online platforms"
[14]: https://www.w3.org/WAI/media/av/transcripts/ "W3C/WAI — Transcripts and media alternatives"
[15]: https://www.1edtech.org/standards/caliper "1EdTech — Caliper Analytics"
[16]: https://www.sciencedirect.com/science/article/pii/S0747563221002867 "Krath et al. — Systematic review of gamification theory"
[17]: https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2022.1030790/full "Zhang and Hasim — Gamification in EFL/ESL systematic review"
[18]: https://selfdeterminationtheory.org/SDT/documents/2000_RyanDeci_SDT.pdf "Ryan and Deci — Self-Determination Theory"
[19]: https://www.unicef.org/digitaleducation/stories/calling-play-increasingly-digital-world "UNICEF — Calling for play in an increasingly digital world"
[20]: https://trpc.io/docs/server/validators "tRPC — Validators"
[21]: https://trpc.io/docs/server/error-handling "tRPC — Error handling"
[22]: https://owasp.org/API-Security/editions/2023/en/0x11-t10/ "OWASP API Security Top 10"
[23]: https://orm.drizzle.team/docs/migrations "Drizzle — Migrations"
[24]: https://web.dev/articles/vitals "web.dev — Core Web Vitals"
