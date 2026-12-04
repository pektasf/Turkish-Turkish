# Türkçe Akademi — Birleştirilmiş Mimari Onay Öncesi Karar Raporu

**Tarih:** 2026-12-04
**Kapsam:** Ürün tezi, bilgi mimarisi, öğrenme ilerlemesi, profil/üyelik, topluluk, teknik veri/API sırası ve yayın öncesi kalite kapısı
**Kaynak:** 7 uzman incelemesi; `product-architecture-blueprint.md`; `ux-architecture-and-e2e-plan.md`
**İnceleme durumu:** Başarısız inceleme yok. Ancak aşağıdaki P0/P1 blokajları çözülmeden mimari onay verilmemeli ve yeni ürün özelliği geliştirilmemeli.

## 1. Yönetici özeti

Türkçe Akademi’nin doğru ve ayırt edici omurgası **öğrenme rotası merkezli** üründür: ziyaretçi keşfeder, seviyesini anlamaya çalışır, girişsiz A1 örnek dersini dener, üyelik sonrası ilerlemesini kaydeder, becerilerini geliştirir ve ihtiyaç halinde destek alır. Mevcut uygulama bu tezi görünür kılan güçlü bir başlangıç sunuyor: public/learning/member route’larının çoğu mevcut, A1 örnek dersinde farklı etkinlik türleri bulunuyor, URL tabanlı öğrenme durumu ve Back/Forward temelleri var, server-owned katalog ve önkoşul kontrolü kullanılıyor, ders tamamlaması için unique index/idempotency yaklaşımı bulunuyor ve topluluk/ücretli özellikler henüz aktifmiş gibi sunulmuyor.

Buna karşılık mevcut yapı starter düzeyinde kalıyor. Blueprint’teki `Level → Unit → Lesson → Activity → Attempt → Evidence` modeli yerine ağırlıklı olarak `lesson_progress` bulunuyor. `profiles`, `learner_progress`, `skill_evidence`, `learning_events`, sürümlü içerik manifesti, rubrik/review, tekrar durumu, öğretmen ataması, membership/entitlement, topluluk üyeliği ve audit modeli uygulanmış değil. İlerleme yüzdeleri ve katalog paydaları ekranlar arasında farklılaşabiliyor; seviye testi sonucu resmi yeterlilikmiş gibi algılanabilir; client/server katalogları ayrışabilir; UI kilidi server yetkisinin yerine geçemez.

**Birleştirilmiş karar:** Önce sözleşme ve test altyapısı, sonra sınırlı A1 ilerleme omurgası, sonra tekrar ve beceri kanıtı, sonra davetli topluluk, en son gerçek ödeme/öğretmen desteği. MVP’nin tek başarı hipotezi, girişsiz örnek dersin tamamlanması ve üyelik sonrası minimal ilerlemenin server’da görünmesidir. A1 pilotunda ilerleme yalnız ders sayısıyla değil, server doğrulamalı etkinlik denemeleri ve beceri kanıtlarıyla tanımlanmalıdır. Seviye testi yalnız `recommendedLevel` üretir; resmi belge veya otomatik üst seviye erişimi vermez.

### Ortak bulgular

- Öğrenme çekirdeği doğru biçimde topluluk, ödeme ve AI özelliklerinin önünde tutulmuş.
- Public keşif → örnek ders → test → üyelik → ilerlemeyi kaydetme döngüsü iyi bir dönüşüm hipotezi.
- A1 örnek ders deneyimi, transkript/yazılı alternatif, role-play, yazma ve can-do gibi pedagojik temeller içeriyor.
- Server-side katalog, önkoşul kontrolü ve `(userId, lessonId)` benzersizliği iyi başlangıçlar.
- Topluluk mevcut haliyle kontrollü önizleme olarak dürüst; ancak gerçek akış için gerekli schema/API/moderasyon yok.
- `pnpm check`, `pnpm test` (18/18) ve `pnpm build` geçmiş olsa da gerçek browser E2E, HTTP smoke, axe, viewport, klavye, reduced-motion, auth bypass ve topluluk güvenlik kapısı henüz yok.

### Ortak kritik blokajlar

1. P1 veri sözleşmesi (`profiles`, `learner_progress`, `skill_evidence`, `learning_events`) ve server-side yetki kuralları yazılı olarak dondurulmalı.
2. Sürümlü katalog/manifest ve kanonik route/ID standardı client-server ayrışmasını önlemeli.
3. Completion, attempt, evidence, rubric/version, `needs_review`, repeat ve level-transition ilişkileri tanımlanmalı.
4. İlerleme metriği, katalog paydası ve A1 kanıt/tamamlanma kriteri tek projection ve sözleşmede birleşmeli.
5. `role`, `membership`, `entitlement` ve `ownership` ayrımı server-side uygulanmalı; teacher/moderator/supported-member kapsamı belirlenmeli.
6. Guest merge yalnız minimal örnek ilerlemesi taşımalı; hassas veri ve serbest metin taşınmamalı.
7. Topluluk, üyelik + görünürlük + report/block/mute + audit olmadan açılmamalı.
8. Gerçek ödeme sağlayıcısı ve öğretmen hizmet kapsamı seçilmeden ücretli erişim uygulanmamalı.
9. Ortak shell, route/CTA matrisi ve canonical öğrenme URL sözleşmesi onaylanmalı.
10. E2E kalite kapısı, bir başarısız maddede faz geçişini durdurmalı.

### Çelişkiler ve çözümü

| Çelişki | Karar |
|---|---|
| A1 tamamlanması yalnız ders sayısı mı, dört beceri kanıtı mı? | Ders tamamlanması etkinlik kriterlerine bağlıdır; seviye geçişi için ayrıca minimum kanıt paketi, içerik sürümü ve gerektiğinde uzman review gerekir. |
| Seviye testi skoruna göre üst seviye açılır mı? | Hayır. Test yalnız `recommendedLevel` üretir; UI/API bunu resmi yeterlilik veya sertifika olarak sunmaz. |
| `/ilerleme` ve `/tekrar` ayrı route mu panel bölümü mü? | Faz 0’da karar kaydı yapılmalı; seçilen model canonical navigation, auth gate, deep-link ve Back/Forward testini birlikte sağlamalıdır. Başlangıç önerisi: ayrı canonical route veya açıkça tanımlı panel alt-route; iki davranışın karıştırılmaması. |
| Guest test geçmişi e-posta ile hesaba bağlanabilir mi? | E-posta eşleşmesi tek başına sahiplik kanıtı olamaz. İlk fazda yalnız minimal örnek ilerlemesi, açık authenticated merge ve kısa ömürlü bütünlük kontrollü payload taşınır; test geçmişi için rıza/retention kararı ayrıca onaylanır. |
| Ücretli katman öğrenme içeriğini kilitler mi? | Hayır. Ücretli katman öğretmen geri bildirimi, canlı ders ve atanmış sınıf gibi ölçülebilir destek hizmetidir; ücretsiz öğrenme çekirdeği korunur. |
| Topluluk public preview mı gerçek akış mı? | Public yüzey yalnız açıklama/erişim kapısıdır. Gerçek pilot davetli sınıf/kanal içinde, text-only ve tek katman yorumla açılır. |

## 2. Mevcut güçlü temel

1. **Ürün konumlandırması:** Öğrenme rotası merkezi; topluluk ve ücretli hizmetler çekirdeğin yerine geçmiyor.
2. **Dönüşüm akışı:** `Üye olmadan dene` ve `Seviyeni ölç` CTA’ları, keşfet–ölç–dene döngüsünü taşıyor.
3. **Öğrenme prototipi:** Dinleme, transkript, role-play, okuma, yazma ve can-do pratikleri tek ders akışında görünür.
4. **Katalog ve kilit temeli:** `lessonProgress.complete` server-owned katalog ve sıralı önkoşul kontrolü kullanıyor; istemci kilidi tek güvenlik sınırı değil.
5. **İlerleme idempotency temeli:** Kullanıcı-ders unique index’i duplicate completion riskini azaltıyor.
6. **URL davranışı:** Öğrenme state’i query parametreleriyle tutuluyor; `pushState`/`replaceState`/`popstate` ve deep-link temelleri mevcut.
7. **Dürüst kapsam iletişimi:** Topluluk ve ücretli destek, hazırmış gibi gösterilmiyor; testler sertifika gibi sunulmuyor.
8. **Erişilebilirlik niyeti:** Lesson dialog’da focus trap, Escape, scroll lock ve focus return yaklaşımı bulunuyor; ses alternatifi mevcut.
9. **Operasyonel başlangıç:** Zod input doğrulaması, migration geçmişi, temel protected/admin procedure ve kullanıcıya göre filtrelenen sorgular var.

**Bu temel için kabul kriteri:** Mevcut akışın korunduğunu göstermek üzere ziyaretçi, 320/375 px mobil, klavye ve reduced-motion senaryolarında girişsiz A1 örnek dersini açıp tamamlayabilmeli; protected kullanıcı akışında yalnız kendi server verisini görmeli; `pnpm check`, `pnpm test` ve `pnpm build` geçmeli.

## 3. Kesinleştirilecek ürün kararları

### 3.1 Başarı hipotezi ve MVP sınırı

**Karar:** MVP’nin tek başarı hipotezi: ziyaretçi girişsiz A1 örnek dersini tamamlar, önerilen başlangıç noktasını görür ve üyelik sonrası minimal ilerleme server’da görünür.

**Kabul kriteri:** Bir fixture ziyaretçisi örnek dersi tamamlar; placement sonucu `recommendedLevel` olarak gösterilir; fixture üye giriş yaptığında yalnız onaylı minimal sample completion server projection’ında görünür; duplicate merge yeni kanıt üretmez.

### 3.2 Seviye testi güven modeli

**Karar:** Test skoru başlangıç önerisidir, resmi yeterlilik değildir; üst seviye erişim test skoruna doğrudan bağlanmaz.

**Kabul kriteri:** API’de alan adı `recommendedLevel` veya eşdeğer açık isimle tanımlıdır; UI “önerilen başlangıç” metnini kullanır; dokümantasyon testin sertifika/CEFR belgesi olmadığını söyler; forged score ile üst seviye açılması server testinde 403 veya uygun durum hatası verir.

### 3.3 Tek içerik kaynağı

**Karar:** Server-owned, sürümlü katalog/manifest tek kaynak olur; client içerik kopyası manifestten türetilir.

**Kabul kriteri:** Her içerikte ID, level, unit, sıra, önkoşul, publish state, completion policy ve `contentVersion` vardır; client/server aynı fixture’ı üretir; version mismatch otomatik testte yakalanır.

### 3.4 Tamamlanma ve kanıt

**Karar:** `completed`, `needs_review`, `locked`, `unavailable`, `in_progress`, `not_started` ayrıdır. Completion, attempt ve evidence ilişkisiyle server’da doğrulanır.

**Kabul kriteri:** Dört beceri pilot etkinliklerinde attempt, evidence, skill, rubric/content version ve review durumu saklanır; duplicate mutation tek mantıksal evidence üretir; açık uçlu üretim otomatik CEFR yeterliliği iddia etmez.

### 3.5 Progress projection

**Karar:** Dashboard, profil ve öğrenme ekranı tek server-owned progress projection kullanır.

**Kabul kriteri:** Aynı kullanıcı/manifest sürümü için tüm ekranlar aynı yüzdeyi, skill summary’yi, `nextStep` ve lock reason’ı gösterir; yüzde ders sayısını kanıt özeti gibi sunmaz.

### 3.6 Profil, gizlilik ve guest merge

**Karar:** Profil allowlist’li ve varsayılan olarak private olur. Guest merge yalnız örnek dersin minimal tamamlanma durumunu taşır.

**Kabul kriteri:** Profile API yalnız görünen ad/takma ad, arayüz dili, hedef, başlangıç seviyesi, bildirim ve görünürlük gibi onaylı alanları kabul eder; başka kullanıcıya erişim 403; localStorage/URL’da e-posta, serbest metin, ses veya hassas veri bulunmaz; merge explicit, transaction’lı ve idempotenttir; logout sonrası korumalı cache temizlenir.

### 3.7 Rol, membership ve entitlement

**Karar:** Role ile membership/entitlement ayrı kavramlardır. Öğretmen yalnız atanmış öğrenci/sınıf kapsamını görür; moderator ödeme/hesap verisini görmez.

**Kabul kriteri:** Her protected query/mutation için role + membership + entitlement + ownership matrisi bulunur; doğrudan API çağrısı ile UI kilidi aşılamaz; fixture kullanıcılar cross-user ve cross-class erişimde 401/403 alır.

### 3.8 Topluluk pilotu

**Karar:** İlk gerçek topluluk yalnız davetli sınıf/kanal içi text-only gönderi ve tek katman yorumdur. Public feed, DM, medya, arama ve public profile kapsam dışıdır.

**Kabul kriteri:** `classes`, `channels`, `memberships`, `posts`, `comments`, `reports`, `blocks`, `notifications`, `audit_events` sözleşmesi ve server kontrolleri hazır olmadan post procedure açılmaz; 10–20 kullanıcıyla kapalı pilot yapılır; davetsiz kullanıcı içerik göremez/yazamaz.

### 3.9 Ücretli destek

**Karar:** Gerçek ödeme sağlayıcısı, plan, webhook, iptal/iade ve öğretmen hizmet kapsamı seçilmeden entitlement dondurulmaz.

**Kabul kriteri:** Her ücretli CTA gerçek entitlement durumuna bağlıdır; signed webhook idempotent işlenir; expiry/iptal/iade erişimi keser; ücretsiz çekirdek erişilebilir kalır; destek hizmeti otomatik seviye/sertifika vaadi içermez.

## 4. Sayfa hiyerarşisi

### 4.1 Kanonik hiyerarşi

- **Public:** `/`, `/dersler`, `/seviye-testi`, `/mufredat`, `/notlar`, `/topluluk` (açıklama/önizleme).
- **Learning:** `/ogrenme?level=A1&unit=...&lesson=...`, `/yazma`, `/konusma`.
- **Member:** `/ogrenci-paneli`, `/profil`, `/ilerleme` veya açıkça tanımlı panel bölümü, `/tekrar`, `/topluluk/sinif/:id`.
- **Support/commerce:** `/destek`, `/ogretmen`, `/planlar`, `/odeme` — sonraki faz; aktif değilse tamamlanmış gibi linklenmez.
- **Operations:** `/yonetim`, `/yonetim/basvurular`, `/yonetim/icerik`, `/yonetim/moderasyon` — role/resource guard olmadan açılmaz.

### 4.2 Shell ve CTA kararı

Public, member ve operations shell’leri ayrıdır; header/footer ve merkezi link konfigürasyonu paylaşılır. Ziyaretçide en fazla beş ana hedef bulunur: Dersler, Öğrenme alanı, Müfredat, Notlar, Seviyeni ölç. Her sayfada tek primary CTA vardır.

**Kabul kriteri:** Route matrisi her route için shell, auth, faz durumu, primary CTA, fallback, veri kaynağı, loading/empty/error ve `aria-current` davranışını içerir; desktop ve mobil aynı hedefleri sunar; footer boş anchor veya sahte “yakında” hedefi içermez.

### 4.3 Öğrenme URL sözleşmesi

`/ogrenme` canonical shell’dir. Query state parse/serialize merkezi olmalı; ders açılışı `pushState`, canonical düzeltme `replaceState`, Back/Forward `popstate` kullanmalıdır. Yeni route scroll’u üste alır; modal kapanınca tetikleyici focus’a döner.

**Kabul kriteri:** Refresh, deep-link, geçersiz kombinasyon düzeltmesi, Back/Forward, locked/unavailable deep-link, scroll-top ve modal focus-return browser testlerinden geçer.

## 5. Kullanıcı / entitlement matrisi

| Yetki / alan | Ziyaretçi | Ücretsiz üye | İlerleyen üye | Destekli üye | Öğretmen | Moderatör/Admin |
|---|---:|---:|---:|---:|---:|---:|
| Public landing/notlar/müfredat | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Girişsiz A1 örnek ders | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| A1 öğrenme rotası | Örnek | ✓ | ✓ | ✓ | Atanan kapsam | Operasyonel/test kapsamı |
| Server ilerleme kaydı | – | ✓ | ✓ | ✓ | Atanan öğrenciler | Gerektiğinde projection |
| Test geçmişi | Sınırlı/retention kararlı | ✓ | ✓ | ✓ | Atanan kapsam | Role-specific projection |
| Yazma/konuşma | Temel | ✓ | ✓ | ✓ + feedback | Atanan kapsam | Gerekli operasyonel kapsam |
| Profil | – | Kendi profili | Kendi profili | Kendi profili | Kendi profili | Allowlist projection |
| Davetli topluluk | – | Davetle | Davetle | Plan/davetle | Atanan sınıf | Moderasyon kapsamı |
| Öğretmen feedback/canlı ders | – | – | – | Entitlement ile | Hizmet rolü | – |
| Moderasyon/audit | – | – | – | – | – | Role/resource ile |

**Kabul kriteri:** Matristeki her hücre için en az bir allow ve deny fixture testi vardır. `role`, `membership`, `entitlement`, `ownership` ve `resource scope` kontrolleri server’da yapılır; route guard yalnız kullanıcı deneyimi katmanıdır.

## 6. Öğrenme ilerleme modeli

### 6.1 Kanonik domain

```text
Level → Unit → Lesson → Activity → Attempt → Evidence
```

- **Level/Unit/Lesson/Activity:** sürümlü manifestte yayınlanabilir içerik ve önkoşul.
- **Attempt:** kullanıcının belirli activity sürümündeki denemesi.
- **Evidence:** skill, kriter, rubric sürümü, content version, kaynak attempt ve review durumuyla bağlı kanıt.
- **LearningEvent:** başlatma, cevaplama, tamamlama, tekrar, review gibi audit/projection girdisi.

### 6.2 Durumlar ve geçişler

`not_started → in_progress → completed` temel akıştır; açık uçlu içerik `needs_review` durumunda kalabilir. `locked` önkoşul/kanıt eksikliğini, `unavailable` yayın veya entitlement engelini ifade eder. `completed` yalnız dersin açıldığını değil, server kriterlerinin karşılandığını belirtir.

**Kabul kriteri:** Durum geçişleri server state machine ile doğrulanır; her kilit/unavailable durumunda makine okunabilir reason code ve kullanıcıya anlaşılır mesaj vardır; client status göndererek completion’ı zorlayamaz.

### 6.3 A1 pilotu ve üst seviye geçişi

A1-1, A1-2, A1-3 ve A1-12’de dört beceriyi temsil eden pilot kanıt seti kullanılmalıdır. Üst seviyeye geçiş; yayın durumu, minimum evidence paketi, içerik sürümü ve gerekiyorsa uzman review şartlarına bağlıdır. Placement sonucu bu geçişin yerine geçmez.

**Kabul kriteri:** A1 pilot fixture’ında dört beceri evidence’ı, kriter, rubric/content version ve `needs_review` davranışı doğrulanır; A1 completion olmadan A1-2 açılamaz; yalnız test score ile A2 deep-link completion mümkün değildir.

### 6.4 Tekrar

Tamamlandı ile tekrar önerilir ayrıdır. Tekrar önerisi skill/due state ve server projection’dan gelir; tekrar yapmak geçmiş completion’ı silmez veya sahte yeni seviye açmaz.

**Kabul kriteri:** `repeatRecommendation` veya eşdeğer alan server’dan döner; tekrar denemesi ayrı attempt olarak tutulur; due/repeat state dashboard ve öğrenme ekranında tutarlıdır.

## 7. Topluluk sınırı

Topluluk ilk aşamada öğrenme çekirdeğini güçlendiren kapalı bir sınıf alanıdır; genel sosyal ağ değildir. Veri akışı `classes → channels → memberships → posts → comments` ve güvenlik yan akışı `reports / blocks / notifications / audit_events` şeklindedir.

- Varsayılan görünürlük sınıf/kanal içi.
- Yalnız text-only, tek katman yorum.
- Davet tek kullanımlı/süreli olmalı; kabul, iptal, çıkarma ve askıya alma davranışları tanımlanmalı.
- Report, block, mute, moderasyon kararı ve immutable audit olmadan gerçek içerik açılmamalı.
- Dosya, ses, video, DM, public profile, genel arama ve public feed ilk pilotta yok.

**Kabul kriteri:** Başka sınıf ID’siyle API çağrısı 403 döner; davetsiz/süresi dolmuş/iptal edilmiş davet reddedilir; duplicate post/comment engellenir; report kararı actor, subject, category, reason, time, previous/new state ve correlation id ile audit’e yazılır; block/mute post/comment/mention/notification filtrelerinde tutarlıdır; 10–20 kişilik kapalı pilot güvenlik E2E’lerini geçer.

## 8. Teknik veri / API sırası

### Sıra 0 — Sözleşme ve test altyapısı

1. Route/CTA/auth/faz matrisi ve public/member/operations shell kararı.
2. Canonical route parse/serialize ve error/lock reason standardı.
3. Versioned manifest, ID standardı ve completion policy.
4. Role–membership–entitlement–ownership matrisi.
5. Browser E2E, HTTP smoke, accessibility ve fixture altyapısı.

**Kabul kriteri:** Kodlamaya başlamadan önce her sözleşme örnek payload, hata kodu, sahiplik kuralı ve en az bir negatif test senaryosuyla kayıtlıdır.

### Sıra 1 — P1 hesap ve ilerleme omurgası

Migration sırası: `profiles → learner_progress → skill_evidence → learning_events`. Buna uygun tRPC domain router’ları: `auth`, `catalog`, `lessonProgress`, `skillEvidence`, `profile`. Tüm input/output’lar Zod ile doğrulanmalı; mutation’lar transaction/idempotency standardına uymalı; PII’siz hata/log ve rate limit uygulanmalıdır.

**Kabul kriteri:** Mevcut sample progress için backfill/rollback planı vardır; profile yalnız owner erişimine açıktır; completion attempt/evidence/event yazımları atomik veya deterministik yeniden çalıştırılabilirdir; projection tek kaynaktan üretilir.

### Sıra 2 — İlerleme derinliği ve tekrar

Dört beceri pilot etkinlikleri, attempt/evidence/rubric, `needs_review`, next step, repeat due state ve içerik sürümü uyumluluğu uygulanır.

**Kabul kriteri:** Duplicate completion, duplicate event, version mismatch, locked deep-link, needs_review ve A1→A2 evidence gate otomatik testlerle doğrulanır.

### Sıra 3 — Topluluk

Ayrı migration ve router seti: sınıf/kanal/üyelik, post/comment, report/block/mute, notification ve audit. Moderasyon kuyruğu ve role-scoped projection uygulanmadan pilot açılmaz.

**Kabul kriteri:** Davetsiz erişim, ID manipülasyonu, role escalation, cross-class read/write, duplicate mutation ve report-to-audit senaryoları geçer.

### Sıra 4 — Entitlement ve ücretli destek

Sağlayıcı seçimi sonrası plan/entitlement, signed webhook, idempotency, expiry, cancel/refund, öğretmen assignment ve hizmet kapsamı birlikte tasarlanır.

**Kabul kriteri:** Ödeme sağlayıcısı ve hizmet sözleşmesi yazılı olmadan production entitlement yoktur; webhook tekrarında tek durum değişikliği olur; iptal/iade/expiry sonrası korumalı erişim kesilir; ücretsiz çekirdek etkilenmez.

## 9. E2E kalite kapısı

Her faz için tek komutla çalıştırılabilen browser E2E + HTTP smoke + axe + viewport testleri ve trace/screenshot artifact’ları üretilmelidir. Mevcut unit/check/build başarısı gerekli ama yeterli değildir.

### P0 — Dönüşüm ve navigasyon

**Kabul kriteri:** 320/375/768/1024/1440 px’te yatay taşma yok; hero CTA örnek derse, test CTA test merkezine gider; tüm header/footer/mobile hedefleri gerçek route’a gider; `#apply`/`#notlar` boş anchor değildir; mobil menü `aria-expanded`, focus, Escape ve route değişimiyle kapanır; `aria-current` doğrudur.

### P0 — Öğrenme

**Kabul kriteri:** Ziyaretçi örnek dersi, transkripti, mini test/role-play/yazma akışını tamamlar; üye server progress’i görür; kilitli ders URL ile tamamlanamaz; A1-1 olmadan A1-2 açılmaz; yanlış cevap ve tekrar deneme çalışır; duplicate completion duplicate kayıt üretmez.

### P1 — Hesap ve gizlilik

**Kabul kriteri:** Profil yalnız sahibi tarafından okunur/güncellenir; guest merge minimal payload taşır; logout sonrası protected cache temizlenir; test sonucu hesaba kanonik attempt olarak bağlanır veya açıkça geçici tutulur; e-posta/serbest metin URL/localStorage’a yazılmaz; export/delete/close-account tamamlanmış gibi gösterilmez, gerçek backend durumunu yansıtır.

### P1 — Yetki ve topluluk

**Kabul kriteri:** Her route/procedure için visitor/free/support/teacher/moderator-admin fixture allow/deny sonuçları vardır; davetsiz kullanıcı sınıf akışını göremez; başka sınıf/user ID’siyle erişim 403; public post moderation araçları olmadan üretilemez; moderasyon kararı audit’e yazılır.

### Erişilebilirlik, responsive ve dürüst demo

**Kabul kriteri:** Klavye ile tüm CTA, menü ve modal akışları tamamlanır; dialog initial focus/focus trap/Escape/focus return/scroll lock doğrulanır; `prefers-reduced-motion` bilgi kaybettirmez; 200% zoom ve kontrast kontrolü geçer; ses yokken transkript/yazılı alternatif vardır; axe kritik ihlali yoktur; ücretli/Topluluk özellikleri aktifmiş gibi gösterilmez; ana bundle uyarısı sahibi ve fazı kayıtlı backlog maddesidir.

### Faz kapısı

Aşağıdaki dört çıktı birlikte yoksa faz tamamlanmış sayılmaz: (1) karar/değişen dosya takip notu, (2) ilgili testler ve `pnpm check`, (3) `pnpm build`, (4) mobil/klavye/reduced-motion/demo dürüstlüğü kontrolü. Bir tek başarısız madde sonraki fazı bloke eder.

## 10. Geliştirmeye başlama kriterleri

Aşağıdaki maddeler yazılı karar kaydına alınmadan yeni ürün özelliği veya yeni sayfa geliştirilmemeli:

1. Öğrenme rotasının tek ürün omurgası ve MVP başarı hipotezi.
2. Public/member/operations shell’leri, route hiyerarşisi, faz durumu ve primary CTA’lar.
3. `/ogrenme` canonical URL, parse/serialize, deep-link ve Back/Forward sözleşmesi.
4. Versioned catalog manifesti ve Level–Unit–Lesson–Activity kimlikleri.
5. Completion/Attempt/Evidence/LearningEvent modeli, durum enum’ları ve A1 kanıt paketi.
6. `recommendedLevel` ile resmi yeterlilik/üst seviye erişiminin ayrımı.
7. Tek progress projection, katalog paydası, next step ve repeat modeli.
8. Profil allowlist’i, gizlilik varsayılanı, guest merge, export/delete/close-account yaşam döngüsü.
9. Role–membership–entitlement–ownership matrisi ve negative server testleri.
10. P1 migration sırası, backfill, deploy uyumluluğu ve rollback planı.
11. Topluluk pilotunun sınıf/kanal, davet, moderasyon, report/block/mute ve audit sınırı.
12. Ödeme sağlayıcısı ve öğretmen hizmet sözleşmesi; aksi halde yalnız anlatı/preview.
13. Browser E2E, HTTP smoke, responsive, accessibility ve demo dürüstlüğü kalite kapısı.

**Kabul kriteri:** Bu 13 başlığın her biri imzalı/versiyonlu karar kaydında; owner, örnek veri, hata durumu ve kabul testi ile yer alır. Eksik başlık varsa geliştirme yalnız karar/test altyapısı ile sınırlıdır.

## 11. Önerilen ilk faz

### Faz 0 — Sözleşme, shell ve kalite altyapısı

İlk fazın amacı yeni ürün özelliği eklemek değil, mevcut yüzeyi mimari olarak güvenilir hale getirmektir.

**Kapsam:**

- Ortak public header/footer, member shell ve merkezi link/CTA konfigürasyonu.
- Route/auth/faz/CTA matrisi ve aktif rota `aria-current` standardı.
- Canonical `/ogrenme` parse/serialize, deep-link, Back/Forward, scroll/focus davranışı.
- Sahte/boş anchor ve tamamlanmış gibi görünen “yakında” bağlantıların temizlenmesi.
- Browser E2E runner, HTTP smoke, axe, viewport fixture’ları ve artifact üretimi.
- Placement metinlerinin `recommendedLevel` ve “resmi belge değil” sözleşmesine uyarlanması.
- P1 migration ve API karar kayıtlarının, fixture’ların ve negatif yetki testlerinin hazırlanması.

**Faz 0 kabul kriteri:** P0 dönüşüm/navigasyon/örnek öğrenme E2E’leri geçer; tüm hedef viewport’larda overflow yoktur; klavye, reduced-motion, dialog focus ve 200% zoom kontrolleri geçer; route/CTA/auth/faz matrisi imzalıdır; `pnpm check`, `pnpm test`, `pnpm build`, HTTP smoke ve axe çıktıları kayıtlıdır; yeni topluluk postu, ücretli entitlement veya teacher data surface açılmaz.

### Faz 0 sonrası geçiş kararı

Faz 0 kapısı geçilirse **P1 hesap omurgasına** geçilir: `profiles`, `learner_progress`, `skill_evidence`, `learning_events`, server-side projection, minimal guest merge ve A1 evidence contract. P1 tamamlanmadan topluluk ve ücretli destek geliştirilmez. P1 kapısından sonra tekrar/beceri derinliği; ardından 10–20 kişilik davetli topluluk pilotu; en son sağlayıcıya bağlı ücretli destek gelir.

## 12. Nihai go/no-go kararı

**Şu anki durum: NO-GO — özellik geliştirme için mimari onay verilmemeli.** Mevcut prototip, Faz 0 sözleşme ve test altyapısına başlanabilecek kadar güçlüdür; ancak P1 veri modeli, server-side yetki, canonical route/manifest ve E2E kalite kapısı tamamlanmadan üretimsel ilerleme, topluluk veya ticari erişim açılması erken ve risklidir.

**Önerilen koşullu onay:** Yalnız Faz 0’ın sözleşme/test altyapısı için onay verilsin. Faz 0 kapısı geçildikten sonra P1 hesap/ilerleme omurgası ayrı karar noktası olarak onaylansın. Her faz için başarısız bir kalite maddesi otomatik blokajdır.
