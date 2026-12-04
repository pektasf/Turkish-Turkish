# Plan v2 — Uygulama dilimleri, kabul kriterleri ve sıra

**Durum:** Onaylı uygulama planı · W1 uzlaştırması: P1-1 entegrasyon kodu P0-4 ve dondurma kararı sonrasına bağlı
**Kurgu referansı:** [kurgu-v2](./kurgu-v2.md) (bu planın "ne" sorusunun cevabı)
**Zemin (W1 doğrulaması):** Güncel ana dal `ac8faca` (W0 docs-only teslim `a1b9626` dahil), A1 dondurma etiketi `v0.1.0-a1`. `App.tsx` içinde 11 açık rota (10 manifest rotası + `/404`) ve bilinmeyen-yol fallback’i vardır; `public/manus-routes.json` uygulama rotalarının dinamik kaynağıdır. Mevcut `route-smoke.mjs` yalnız HTTP durum kodu/içerik türünü denetler, DOM işareti doğrulamaz. Playwright/axe bu depoda kurulu veya onaylı değildir; test sayısı sabit baseline olarak ileri sürülmez. Bu bölüm anlık W1 envanteridir, tarihsel önceki gözlemler §1.1’de işaretlenir.
**Kural:** Her dilim tek başına anlaşılır olmalı; uygulayan ajan başka bağlama ihtiyaç duymamalı. Dilim kartındaki dosya listesi, kabul kriterleri ve testler yeterlidir.

---

## 0. Yönetici özeti

| Katman | Dilim sayısı | Toplam efor | Kapı |
|---|---:|---:|---|
| P0 — Güven ve tutarlılık | 5 | ~8–10 kişi-gün | P0 bitmeden P1 yok |
| P1 — İçerik kapsamı | 6 | ~14–19 kişi-gün | P1 bitmeden P2 yok |
| P2 — Ürünleşme | 5 | ~10–16 kişi-gün + topluluk | Ayrı onay |

Sıra keyfî değil: önce kullanıcıya verilen yanlış sinyali (kırık örnek ders, eşit görünen 12 durak, dağınık shell) düzeltmeden içerik yazmak, yeni içeriği aynı tutarsız kabuğa koymak olur.

---

## 1. Baseline ve kapsam dışı

**Doğrulanmış mevcut durum (W1, 2026-12-04)**

- `client/src/App.tsx` 11 açık rota tanımlar (`/404` dahil) ve son fallback’i `NotFound`'a verir. `public/manus-routes.json` içinde 10 kullanıcı rotası yer alır; `/404` manifestte değildir. Manifest, route envanterinin dinamik girdisidir; kabul kriterlerinde sayı sabitlenmez.
- `/ogrenme` içindeki `A1StarterLesson` ve `A1UnitTaskLesson` şu an `LearningLibrary.tsx` içinde yerel renderer'lardır. A1 içeriğinin merkezi `a1Curriculum.ts` ve paralel materyal/check/criteria map'leridir; `client/src/data/a1/units` yapısı mevcut değildir.
- A1 `v0.1.0-a1` etiketiyle dondurulmuştur. P0-4'ün öngördüğü `a1Curriculum.ts` ve `LearningLibrary.tsx` değişiklikleri dondurma kapsamına/aktif sahipliğe dokunur; istisna veya yeni etiket kararı olmaksızın uygulanamaz.
- W0 planı ve koordinasyon belgelerini `a1b9626` ile yalnız doküman olarak teslim etti; güncel `main` ucu `ac8faca` plan durum temizliğidir.
- Önceki taslaktaki “kırık hero CTA”, “yinelenen CSS” ve belirli test sayısı ifadeleri güncel baseline sayılmamalıdır: bunlar ilgili eski gözlemlerin tarihsel kaydıdır, W1’de tekrar doğrulanmış bug iddiası değildir. CTA/CSS düzeltmeleri `9744805` ile kaydedilmiştir.
- **Tarihsel gözlemler:** aşağıdaki önceki taslak, `a1-1` CTA, yinelenen CSS seçicileri ve 7 dosya/24 test sayılarını o tarihteki inceleme notları olarak kaydetmişti. Bunlar bu planda mevcut durum/iş kalemi olarak kullanılmaz; tekrar keşfedilirse yeni kanıtla issue açılır.

**Kapsam dışı (bu planda kodlanmaz)**

- Ödeme sağlayıcısı, öğretmen pazaryeri, canlı ders, takvim, sertifika.
- Topluluk domaini, veri modeli, moderasyon (P2-5 yalnız onayla ve ayrı planla).
- A2–C1 tam içerik üretimi (yalnız "Yakında" etiketi ve taslak derslerin dürüst etiketlenmesi).
- Yeni marka/renk/font kararı; mevcut kimlik korunur.

**Yeni bağımlılık ihtiyacı (onay gerekir)**

| Bağımlılık | Neden | Alternatif |
|---|---|---|
| `@playwright/test` (devDependency) | Client-side SPA'da DOM, odak, mobil taşma ve reduced-motion yalnız tarayıcıda doğrulanabilir | Manuel kontrol listesi (kabul kriterleri zayıflar) |
| `axe-core` (Playwright ile) | Otomatik erişilebilirlik taraması | Manuel klavye/screen reader turu |

Playwright onaylanmazsa P0-1/P0-4/P0-5'teki DOM kriterleri "manuel kanıt (ekran görüntüsü + adım kaydı)" olarak işaretlenir; otomatik test sayısı düşer.

---

## 2. Dilim tablosu

| ID | Hedef | Ana dosyalar | Efor | Bağımlılık |
|---|---|---|---:|---|
| **P0-1** | Tek public/member/operations shell, tek navigasyon, mobil menü | `client/src/components/shell/*` (yeni), `client/src/navigation/siteNavigation.ts`, 8 sayfa, `index.css` | L (3–4 gün) | P0-2, P0-5 |
| **P0-2** | CSS tekrarını sil, kırılma noktalarını tek sete indir, reduced-motion'ı JS'e taşı | `client/src/index.css`, `Home.tsx`, `LevelTest.tsx` (scroll/parallax) | S (0,5 gün) | — |
| **P0-3** | "Üye olmadan dene" akışını onar; gerçek giriş kapıları | `Home.tsx`, `LearningLibrary.tsx`, `LevelTest.tsx`, `StudentDashboard.tsx`, `PublicShell` | M (1–1,5 gün) | P0-1 |
| **P0-4** | 12 durak çerçevesi, derinlik etiketleri, tek ilerleme paydası | `LearningLibrary.tsx`, `a1Curriculum.ts`, `learningNavigation.ts`, `StudentDashboard.tsx`, `Curriculum.tsx`, `index.css` | M (2 gün) | P0-1, P0-3 |
| **P0-5** | Türkçe 404, route matrisi, DOM doğrulayan smoke | `App.tsx`, `NotFound.tsx`, `siteNavigation.ts`, `public/manus-routes.json`, `scripts/route-smoke.mjs`, `scripts/link-audit.mjs` (yeni) | M (1,5 gün) | — |
| **P1-1** | İzole şema/fixture/test-contract tasarımı; entegrasyon ayrı kapıya bağlı | Tasarım: docs ve gerekiyorsa ayrık test fixture’ı; entegrasyon dosyaları ancak karar sonrası | M (1,5 gün, entegrasyon dahil olduğunda) | P0-4 + dondurma/yeni etiket kararı |
| **P1-2** | Ünite 4–5 tam ders | `client/src/data/a1/units/unit-04.ts`, `client/src/data/a1/units/unit-05.ts` (yeni), testler | L (3–4 gün) | P1-1 |
| **P1-3** | Ünite 6–7 tam ders | `client/src/data/a1/units/unit-06.ts`, `client/src/data/a1/units/unit-07.ts` (yeni), testler | L (3–4 gün) | P1-1 |
| **P1-4** | Ünite 8–9 tam ders (8'in senaryosu yenilenir) | `client/src/data/a1/units/unit-08.ts`, `client/src/data/a1/units/unit-09.ts` (yeni), testler | L (3–4 gün) | P1-1 |
| **P1-5** | Ünite 12 portfolyo görevi | `client/src/data/a1/units/unit-12.ts` (yeni), `a1Curriculum.ts`, testler | M (1,5–2 gün) | P1-2…P1-4 |
| **P1-6** | Seviye testi → rota önerisi sözleşmesi | `LevelTest.tsx`, `StudentDashboard.tsx`, `testBanks.ts`, `PublicShell` | M (1,5 gün) | P0-3, P0-4 |
| **P2-1** | Üye shell, minimal profil, guest merge | `App.tsx`, `drizzle/schema.ts`, `server/routers.ts`, `Profile.tsx` (yeni), `PublicShell` | L (3–5 gün) | P1-6 |
| **P2-2** | Beceri kanıtı kalıcılığı (rubrik, deneme, tekrar tarihi) | `schema.ts`, `routers.ts`, `learningCatalog.ts`, `A1UnitTaskLesson.tsx`, `StudentDashboard.tsx` | L (4–6 gün) | P2-1 |
| **P2-3** | Ticari yüzeyi dürüstleştir (ön kayıt, topluluk kapısı) | `Home.tsx`, `Courses.tsx`, `Notes.tsx`, `PublicShell` | M (1–2 gün) | P0-1 |
| **P2-4** | Sürümlü içerik manifesti + olay kaydı | `server/learningCatalog.ts`, `shared/` (yeni), `docs/a1-content-provenance.md` | M (2–3 gün) | P2-2 |
| **P2-5** | Topluluk pilotu | Yeni domain + shell | XL (10+ gün) | **Ayrı onay + 05-community kararları** |

---

## 3. Dilim kartları

Her kart: amaç, kapsam, adımlar, kabul kriterleri (ölçülebilir), testler, risk, efor.

### P0-1 — Ortak shell ve tek navigasyon

**Amaç:** Kullanıcı hangi sayfaya girerse girsin aynı siteyi gördüğünü anlasın; mobil menü her public sayfada aynı çalışsın.

**Kapsam (dosyalar)**

- Yeni: `client/src/components/shell/PublicShell.tsx`, `client/src/components/shell/SiteHeader.tsx`, `client/src/components/shell/MobileMenu.tsx`, `client/src/components/shell/SiteFooter.tsx`, `client/src/components/Modal.tsx` (LessonDialog desenini genelleştirir), `client/src/navigation/useActivePath.ts`.
- Değişir: `client/src/navigation/siteNavigation.ts` (nav görünürlüğü: yalnız route'u olan kayıtlar), `client/src/pages/Home.tsx`, `Courses.tsx`, `LevelTest.tsx`, `Notes.tsx`, `Curriculum.tsx`, `LearningLibrary.tsx`, `WritingPractice.tsx`, `SpeakingPractice.tsx`, `client/src/index.css`.
- Değişmez: `StudentDashboard.tsx` (MemberShell'e P2-1'de geçer), `AdminDashboard.tsx`.

**Adımlar**

1. `siteNavigation.ts`'e `isRouted(path)` yardımcısı ekle; route listesi tek yerde (`APP_ROUTES`) tutulsun ve `App.tsx` bunu kullansın.
2. `SiteHeader`: marka, `publicNavigation` (en fazla 5), auth durumu (`useAuth`), birincil CTA; `aria-current` `useActivePath`'ten.
3. `MobileMenu`: `aria-expanded`, `aria-controls`, Escape, dış tıklama, route değişiminde kapanma, odak tuzağı, `body` scroll kilidi; 44 px hedef.
4. `SiteFooter`: 4 sütun, yalnız var olan route'lar.
5. Sayfalardaki kopya header/footer'ı sil; `PublicShell` ile sar. `/seviye-testi` mevcut "navy header" görünümünü `variant="navy"` prop'u ile korur.
6. `Modal` bileşenini `LessonDialog` üzerine kur; Home'daki başvuru ve mini test modallarını buna geçir (Escape, focus trap, focus-return, `aria-labelledby`).
7. CSS: `.subpage-nav` ve mobil taşma kurallarını shell'e taşı; 390 px'te taşma olmadığını doğrula.

**Kabul kriterleri**

- [ ] Sekiz public route'un her birinde tam olarak bir `header[data-shell="public"]` ve bir `footer[data-shell="public"]` render edilir.
- [ ] Navigasyon hedef kümesi tüm public route'larda aynıdır ve `siteNavigation.publicNavigation` ile birebir eşleşir (test).
- [ ] Nav'daki her `path`, `APP_ROUTES` içinde vardır; olmayan path nav'a giremez (test).
- [ ] Test edilen her manifest route’unda tam olarak bir bağlantıda `aria-current="page"` vardır; elle `className="active"` kalmaz (`grep` testi).
- [ ] 390 px ve 320 px'te `document.documentElement.scrollWidth <= innerWidth + 1` (Playwright veya manuel kanıt).
- [ ] Mobil menü: Tab döngüsü menü içinde kalır, Escape kapatır ve odağı tetikleyiciye döndürür, route değişimi kapatır.
- [ ] Modallar: Escape kapatır, arka plan `inert`, odak tetikleyiciye döner, erişilebilir adı vardır.
- [ ] `href="/#login"` ve `href="#login"` sayısı 0.
- [ ] `pnpm check`, `pnpm test`, `pnpm build` yeşil; 1440/390 ekran görüntüleri önce/sonra karşılaştırılır.

**Testler**

- `siteNavigation.test.ts` (yeni): public nav ⊆ APP_ROUTES; planned kayıtlar nav dışı; sıra sabit.
- `PublicShell` render testi (Playwright): manifestten dinamik route listesi × 2 viewport; nav kümesi, aria-current, taşma.
- `MobileMenu` (Playwright): klavye senaryosu (Tab×6, Escape, focus return).
- `Modal` (Playwright): Escape, Tab döngüsü, focus-return.
- Manuel: ekran okuyucu ile header/footer turu.

**Risk:** Tüm sayfaları dokunduğu için görsel regresyon riski yüksek. **Azaltma:** sayfaları tek commit'te değil, route route taşı; her route sonrası görsel diff.

**Efor:** L (3–4 kişi-gün).

---

### P0-2 — CSS tekrarı, kırılma noktaları, reduced motion

**Amaç:** Aynı davranışın iki kopyası olmasın; hareket, kullanıcının tercihine uysun.

**Kapsam**

- `client/src/index.css`: 552–562 bloğunu sil (231–241 kalır); 700/760/780/800 kırılma noktalarını 640/800/1024/1280'e indir; `scroll-behavior` kuralı ekle.
- `client/src/pages/Home.tsx`: `--hero-shift` parallax'ını `matchMedia("(prefers-reduced-motion: reduce)")` ile kapat; scroll-reveal observer'ı aynı koşulda hemen görünür yap.
- `client/src/pages/LevelTest.tsx`: `scrollTo({behavior:"smooth"})` → reduced motion'da `"auto"`.

**Kabul kriterleri**

- [ ] `grep -c "^\\.scroll-reveal {"` = 1; `grep -c "prefers-reduced-motion"` tek bir medya bloğu (artı gerekliyse ikinci blok açıkça belgelenir).
- [ ] Kırılma noktaları yalnız 640/800/1024/1280.
- [ ] Reduced motion açıkken: hero transform'u sabit, reveal animasyonu yok, smooth scroll yok, ticker durur.
- [ ] Reduced motion kapalıyken mevcut hareket korunur (görsel karşılaştırma).

**Testler:** CSS lint-benzeri birim testi (dosya metni üzerinde `grep`), Playwright `emulateMedia({reducedMotion:'reduce'})` + `getComputedStyle` kontrolü, 1440/390 görsel diff.

**Risk:** Blok silinirken `.modal` stillerinin Home modallarına bağımlı olması. **Azaltma:** silmeden önce iki bloğun diff'ini boş olduğunu doğrula; silme sonrası modal görsel kontrolü.

**Efor:** S (0,5 gün).

---

### P0-3 — Örnek ders girişi ve giriş kapıları

**Amaç:** Ürünün ana vaadi ("üye olmadan dene") gerçekten çalışsın; üye olmak görünür ve erişilebilir olsun.

**Kapsam**

- `Home.tsx`: hero CTA'sı `/ogrenme?level=A1&unit=a1-1&lesson=a1-tanisma&sample=1`.
- `LearningLibrary.tsx`: `sample=1` + `lesson=a1-tanisma` kombinasyonunda ders modalını aç; geçersiz `lesson` parametresinde sessiz düşüş yerine görünür bilgi bandı ("Bu ders bulunamadı; rotanın başına döndün").
- `LearningLibrary.tsx`: alt banttaki "Giriş yap" `startLogin("/ogrenme")` düğmesi.
- `StudentDashboard.tsx`, `AdminDashboard.tsx`: oturumsuz durumda "Giriş yap" (`startLogin(currentPath)`).
- `PublicShell`: header auth düğmesi (P0-1'de altyapı, burada davranış).
- `learningUrl.ts`: `sample` parametresinin tüketim sözleşmesi (yalnız `a1-tanisma` + misafir).

**Adımlar**

1. `syncLearningUrl`: `lesson` bulunamazsa `replaceState` + `learningNotice` state ("Ders bulunamadı…").
2. Misafir + `sample=1` + `a1-tanisma` → `activeLesson` açılır; tamamlanınca localStorage bayrağı (mevcut davranış korunur).
3. Giriş sonrası guest merge: `a1-tanisma` bir kez kaydedilir (mevcut `useEffect` idempotent; testle sabitle).
4. Tüm "Giriş yap" girişleri `startLogin(returnPath)` çağırır; `/#login` kaldırılır.

**Kabul kriterleri**

- [ ] Hero CTA'sına tıklama, `aria-label`'ında "örnek ders" geçen dersi açar; URL `level=A1&unit=a1-1&lesson=a1-tanisma&sample=1`.
- [ ] Misafir dersi tamamlar; sayfa yenilenince "tamamlandı" durumu görünür (localStorage).
- [ ] Giriş sonrası `lesson_progress`'te `a1-tanisma` tam olarak bir kez bulunur.
- [ ] Geçersiz `lesson` parametresi görünür uyarı üretir, sessiz yönlendirme yapmaz.
- [ ] Oturumsuz `/ogrenci-paneli` ve `/yonetim` "Giriş yap" düğmesi gösterir ve OAuth'u başlatır; yalnız "Ana sayfaya dön" kalmaz.
- [ ] `/#login` sayısı 0.

**Testler:** `learningUrl.test.ts` (sample parse/serialize), Playwright (hero → modal → tamamla → yenile), OAuth başlatma birim testi (`startLogin` mock'lanır, `returnPath` doğrulanır), manuel: gerçek OAuth turu.

**Risk:** OAuth `returnPath` yanlış olursa kullanıcı boş sayfaya döner. **Azaltma:** `returnPath` her zaman mevcut path; testte doğrula.

**Efor:** M (1–1,5 gün).

---

### P0-4 — 12 durak çerçevesi ve tek ilerleme paydası

**Amaç:** "12 durak" sözü içerik gerçeğiyle uyumlu görünsün; kullanıcı neden bir üniteyi açamadığını ve içeriğin ne kadar olgun olduğunu görsün.

**Kapsam**

- `client/src/data/a1Curriculum.ts`: her üniteye `contentDepth: "full" | "mini" | "skeleton"` ve `contentNote` alanı (tip + 12 kayıt).
- `client/src/features/learning/unitStatus.ts` (yeni): erişim durumu ve etiket metinleri tek yerde.
- `LearningLibrary.tsx`: 12 kart; görünür kilit nedeni; "Üniteyi incele" (salt okunur panel); derinlik rozeti; sayaç "12 durak"; "Diğer seviyeler" katlanır bölümü; ders modalı üstünde önizleme bandı.
- `StudentDashboard.tsx`: ilerleme paydası 12 ünite; `lessons.length` (13) kaldırılır.
- `Curriculum.tsx`: derinlik rozetleri; "Bu üniteye başla" yalnız açık ünitede düğme, diğerlerinde "Üniteyi incele".
- `index.css`: rozet ve kilit satırı stilleri.

**Kabul kriterleri**

- [ ] `/ogrenme` tam 12 ünite kartı gösterir; sayaç metni "12 durak" ve "X/12"dir; 20/21 gibi kütüphane kart sayıları görünmez.
- [ ] Her kartta derinlik rozeti vardır: `a1-1` "Tam ders", `a1-2/a1-10/a1-11` "Mini ders", `a1-3…a1-9/a1-12` "Önizleme · görev taslağı".
- [ ] Kilitli kartta görünür neden metni vardır ("Ünite N tamamlanınca açılır"); tıklama salt okunur panel açar; görev düğmesi `disabled`.
- [ ] "4 beceri" ifadesi yalnız `contentDepth !== "mini"` kartlarda görünür; mini derslerde "Tek pratik" yazar.
- [ ] A2–C1 dersleri "Diğer seviyeler" bölümünde, "Çok yakında" etiketli ve sayaç dışıdır.
- [ ] Öğrenci paneli ile `/ogrenme` aynı yüzdeyi gösterir (aynı 12 ünite verisinden).
- [ ] `/mufredat`'ta kilitli ünitede "Bu üniteye başla" düğmesi yok; sessiz yönlendirme yok.

**Testler:** `unitStatus.test.ts` (12 ünite × durum matrisi), `a1Curriculum.test.ts` (her ünite `contentDepth` + `contentNote`), Playwright (kart sayısı, rozet metinleri, kilit nedeni, salt okunur panel), manuel: 390 px zaman çizelgesi.

**Risk:** "Önizleme" etiketi dönüşümü düşürebilir; ürün kararı gerektirir (bkz. §7). **Azaltma:** etiket metni kullanıcı onayıyla dondurulur; A/B yok.

**Efor:** M (2 gün).

---

### P0-5 — Türkçe 404, route matrisi ve DOM doğrulayan smoke

**Amaç:** Kaybolan kullanıcı marka içinde kalsın; testler "200 döndü" ile yetinmesin.

**Kapsam**

- `client/src/pages/NotFound.tsx`: Türkçe, markalı, `PublicShell` içinde; "Ana sayfaya dön" + "Öğrenme alanı"; `window.location.replace` kaldırılır, URL korunur, `data-not-found="true"` işareti.
- `client/src/App.tsx`: `APP_ROUTES` tek kaynak; `/404` route'u korunur ama yönlendirme yapmaz.
- `client/src/pages/Planned.tsx` (yeni): `/profil`, `/topluluk` için "Yakında" sayfası (P2'ye kadar) **veya** bu iki path `NotFound`'a düşer — karar §7'de; her iki durumda nav'da görünmez.
- `public/manus-routes.json`: gerçek route listesiyle eşitlenir.
- `scripts/route-smoke.mjs`: her route için beklenen DOM işareti (`data-route`) kontrolü; `data-not-found` görürse FAIL.
- `scripts/link-audit.mjs` (yeni): `client/src` içindeki tüm `href`/`to` hedeflerini toplar; route/anchor/`startLogin` dışı hedefleri raporlar; `#login`, `a1-1` gibi bilinen hataları yakalar.

**Kabul kriterleri**

- [ ] Bilinmeyen yol Türkçe 404 gösterir; sayfada İngilizce metin yok; URL değişmez.
- [ ] Smoke/DOM: manifestteki her route beklenen `data-route` marker’ını taşır; `/404` ve bilinmeyen yol marker davranışı App/T2 sözleşmesine göre ayrıca doğrulanır.
- [ ] `link-audit`: 0 bilinmeyen iç bağlantı, 0 ölü anchor.
- [ ] `manus-routes.json` ile `APP_ROUTES` birebir aynı (test).
- [ ] `/profil` ve `/topluluk` kararı uygulanmış; nav'da yok; doğrudan erişimde "Yakında" veya 404 (tutarlı).

**Testler:** `routeContract.test.ts` (APP_ROUTES ↔ manifest), smoke (DOM), link-audit (CI'da `pnpm smoke:links`), manuel 404 turu.

**Güncel sözleşme:** mevcut route-smoke yalnız HTTP durum/içerik türünü denetler. T4 DOM testleri `data-route` işaret sözleşmesini tüketir; uygulama marker’ı T2 sahipliğindedir. Bilinmeyen yolun gerçek davranışı/404 bileşeni App/T2 sahipliğidir. SPA fallback’in HTTP 200 sonucu DOM `data-not-found` doğrulamasıyla karıştırılmaz.

**Efor:** M (1,5 gün).

---

### P1-1 — İçerik şablonu ve kalite kapısı (W1 tasarım / sonraki entegrasyon)

**Amaç:** Ünite 4–9 ve 12 için veri şemasını, fixture biçimini ve kalite-test sözleşmesini tasarla. W1’de yalnız izole tasarım yapılır; üretim renderer’ı veya dondurulmuş A1 dosyaları değiştirilmez.

**Kapsam**

- W1 tasarım çıktısı: şema, fixture örneği, test-contract kapsamı ve kabul kriterleri; plan/inceleme belgelerinde tutulur. Üretim entegrasyon dosyaları bu görevde açılmaz.
- Ayrık test-only fixture’lar, plan commit’i tamamlandıktan ve şema/test sözleşmesi gözden geçirildikten sonra, `docs/plan-v2.md` ve `docs/faz1-koordinasyon-plani.md` dışında kalan üretim dosyalarına dokunmadan eklenebilir. Fixture’lar gerçek uygulama verisi/renderer bağlantısı kuramaz; dondurulmuş A1 içerik dosyalarını değiştiremez. Test dosyası/fixture değişikliği plan commit’ine dahil edilmez.

**Adımlar**

1. W1’de mevcut mimariyi değiştirmeden şema/fixture/test-contract tasarla; veri tipleri ve hizalama kurallarını örnek fixture üzerinde belirt.
2. `checks: Array<{question, options, answerIndex, sourceQuote}>` aday sözleşmesini değerlendir; `sourceQuote` ilgili kaynak metinden birebir olmalı.
3. Hiza testi kapsamını (quote üyeliği, benzersiz seçenek, tek doğru cevap) fixture seviyesinde tanımla.
4. Ünite 5–6 içeriğine müdahale etme; içerik düzeltmesi üretim entegrasyon ve freeze kararı sonrasıdır.
5. Renderer çıkarımı, `a1Curriculum.ts` veri taşıma/bağlantısı ve mevcut map’leri değiştirme işleri P0-4 tamamlandıktan, freeze exception veya sonraki tag kararı verildikten sonraki ayrı uygulama görevidir.

**Kabul kriterleri**

- [ ] W1’de şema/fixture/test-contract kapsamı bu içerik alanlarını ve kontrollerini tanımlar; üretim içeriği taşınmaz.
- [ ] Sonraki uygulama aşamasında her sorunun `sourceQuote`u ilgili metinde birebir, seçenekler benzersiz ve doğru cevap tektir.
- [ ] Ünite 5–6 metin hizası ve ünite 6–8 tekrar kontrolü, üretim entegrasyon/freeze kapısı sonrasında ayrı test ve içerik işi olarak yapılır.
- [ ] W1 tasarım aşamasında üretim renderer’ı ve `LearningLibrary.tsx` değiştirilmez; sonraki entegrasyon için renderer kabul ölçütleri kayda alınır.

**Testler:** W1’de test sözleşmesi/fixture tasarımı; gerçek fixture testi ancak plan commit’inden sonra ayrı, test-only değişiklik olarak. Sabit mevcut test sayısı veya Playwright varsayılmaz. DOM işaretleri sonraki T4/T2 sözleşmesinden tüketilir.

**Risk:** Mevcut yerel renderer ve paralel map yapısıyla varsayılan yeni veri dizini uyumsuz; freeze ihlali. **Azaltma:** önce izole sözleşme/fixture tasarımı; P0-4 ve freeze/etiket kapısı geçmeden entegrasyon yok.

**Efor:** M (1,5 gün).

---

### P1-2 / P1-3 / P1-4 — Ünite 4–9 tam ders paketleri

**Amaç:** Şu an "görev taslağı" olan altı üniteyi aynı standarda taşı: her ünite gerçek bir dinleme metni, iki okuma kontrolü, etkileşim, yazma rubriği ve can-do ile tam ders olsun.

**Kapsam (her dilim kendi iki dosyasını açar)**

- `client/src/data/a1/units/unit-04.ts`, `unit-05.ts` (P1-2); `unit-06.ts`, `unit-07.ts` (P1-3); `unit-08.ts`, `unit-09.ts` (P1-4).
- `client/src/data/a1/units/index.ts`: yalnız ilgili import satırı (küçük, mekanik çakışma).
- `client/src/data/a1/__tests__/unit-04.test.ts` vb. (veya tek `contentAlignment.test.ts` içinde veri odaklı).
- İçerik kaynağı notu: `docs/a1-content-provenance.md` (her metin/ses için kaynak, tarih, lisans).

**Her ünite için zorunlu yapı**

1. Bağlam cümlesi (neden bu senaryo).
2. Dinleme metni (6–10 cümle, A1) + TTS etiketi + transkript.
3. Okuma metni (5–8 cümle) + kültür notu.
4. İki okuma kontrolü (`sourceQuote` zorunlu) + bir dinleme kontrolü.
5. Kontrollü pratik (boşluk/diyalog) — en az 3 madde.
6. Yazma görevi + 3 alanlı rubrik + minimum cümle/kelime.
7. Can-do cümlesi ("… yapabilirim").

**Kabul kriterleri (her dilim için)**

- [ ] İki ünitenin her biri yukarıdaki 7 bölümü içerir (şema testi).
- [ ] Tüm `sourceQuote`'lar metinde birebir; tüm cevaplar tek (hiza testi).
- [ ] Metinler A1: ortalama cümle ≤ 9 kelime, bilinmeyen kelime oranı ≤ %10 (elle kontrol + liste).
- [ ] Ünite 6 ve 8 senaryoları farklı (benzerlik testi yeşil).
- [ ] Her metin için `a1-content-provenance.md`'de kayıt var; ses yoksa "TTS" olarak işaretli.
- [ ] İçerik uzmanı onayı (dil doğruluğu, doğallık, kapsayıcılık) — imzalı kontrol listesi commit notunda.

**Testler:** şema + hiza + benzerlik testleri; Playwright: ünite görevini uçtan uca tamamlama (dinleme → okuma → pratik → yazma → can-do); manuel: uzman okuması.

**Bağımlılık:** P1-1. **Risk:** Pedagojik kalite otomatik testle kanıtlanamaz; uzman kapısı zorunlu. **Efor:** her biri L (3–4 gün).

**Paralellik:** P1-2, P1-3, P1-4 ayrı dosyalarda çalıştığı için **üç ajanla paralel** yürütülebilir; tek ortak nokta `units.ts` import satırıdır. Aynı `contentAlignment.test.ts` dosyasına yazılacaksa testler veri odaklı olmalı (yeni ünite eklemek test dosyasını değiştirmemeli).

---

### P1-5 — Ünite 12 portfolyo görevi

**Amaç:** Rota, "A1 final projesi" adını taşıdığı işi gerçekten yapsın: dört bölümlü, kanıt toplayan bir kapanış görevi.

**Kapsam**

- `client/src/data/a1/unit-12.ts` (yeni): dört bölüm (dinleme, okuma, yazma, konuşma), her bölüm için rubrik ve kanıt tanımı; `a1Curriculum.ts`'teki mevcut `task`/`assessment` metinleriyle uyum.
- `A1UnitTaskLesson.tsx`: portfolyo modu (bölüm sonu kanıt özeti; "kanıt paketini indir" yok, yalnız ekranda özet).

**Kabul kriterleri**

- [ ] Dört bölüm de tamamlanmadan "Üniteyi tamamla" etkinleşmez.
- [ ] Her bölümün rubriği en az 3 ölçüt içerir ve öz değerlendirme ile işaretlenir.
- [ ] Tamamlanınca ekranda "A1 kanıt özeti" (beceri → tarih → öz değerlendirme) görünür.
- [ ] "Sertifika" veya "CEFR onayı" ifadesi yok; "öz değerlendirme" dili kullanılır.
- [ ] Mevcut `a1-12` testleri ("20 dakikada dört bölümlü", "dinleme ve okuma") korunur veya gerekçeli güncellenir.

**Testler:** şema + akış testi (Playwright), metin testi (yasaklı ifadeler).

**Bağımlılık:** P1-1 (şablon). P1-2…P1-4 ile aynı yapıyı kullanır. **Efor:** M (1,5–2 gün).

---

### P1-6 — Seviye testi → rota önerisi sözleşmesi

**Amaç:** Test sonucu, kullanıcıyı gerçekten açılabilen bir sonraki adıma götürsün; öneri ile erişim çelişmesin.

**Kapsam**

- `client/src/data/testBanks.ts`: her test için `recommendedNext` tanımı (`/ogrenme?lesson=a1-tanisma&sample=1`, `/yazma`, `/konusma`).
- `LevelTest.tsx`: sonuç ekranı tek birincil CTA ("A1 örnek dersini dene") + "Sonucu kaydet"; B1/B2 sonucunda "A1 rotasını bitirince B1 içeriği açılacak" dürüst kapı metni; `/ogrenme?level=B1` bağlantısı kaldırılır.
- `StudentDashboard.tsx`: öneri bağlantısı her zaman açılabilir hedef (`/ogrenme`), seviye metni bilgilendirici kalır.
- `Home.tsx` mini test: sonuç CTA'sı gerçek hedefe gider veya "Bu bir ön izleme; tam test 20 soru" der.

**Kabul kriterleri**

- [ ] Her test sonucunda tam bir dolu düğme var; hedefi `APP_ROUTES` içinde, kilitsiz ve içerik açan bir route.
- [ ] B1/B2 önerisinde "B1 derslerine git" bağlantısı yok; yerine açıklayıcı kapı metni var.
- [ ] Panel önerisi ile `/ogrenme` erişimi çelişmiyor (test: öneri hedefi `isRoutable` ve `isUnlocked`).
- [ ] Mini test sonucu "Ders seçeneklerini gör" gerçek bir sayfaya gider.
- [ ] `recommendedLevel` metinleri `phase-0-tracker.md`'deki açık maddeyi kapatır (doküman güncellenir).

**Testler:** `recommendation.test.ts` (her seviye için hedef var + açık), Playwright sonuç akışı, metin testi.

**Bağımlılık:** P0-3, P0-4. **Efor:** M (1,5 gün).

---

### P2-1 — Üye shell, minimal profil, guest merge

**Amaç:** Üyelik, yolculukta görünür bir değer üretsin: ilerleme, test geçmişi ve tekrar kararı hesapta kalsın.

**Kapsam**

- `drizzle/schema.ts`: `users` üzerine `uiLocale`, `goal`, `targetLevel` (nullable); `profiles` ayrı tablo gerekiyorsa ayrı migration.
- `server/routers.ts`: `profile.get`, `profile.update` (protected, zod, min alan).
- `client/src/pages/Profile.tsx` (yeni), `App.tsx`, `siteNavigation.ts` (`/profil` "planned" → "live"), `PublicShell`/`MemberShell`.
- Guest merge: localStorage bayrağı + giriş sonrası tek seferlik aktarım (P0-3'teki `a1-tanisma` akışının genellemesi).

**Kabul kriterleri**

- [ ] Oturumsuz `/profil` "Giriş yap" gösterir; OAuth dönüşünde profile gelir.
- [ ] Profil yalnız takma ad, hedef, hedef seviye, arayüz dili tutar; gerçek ad/telefon/milliyet istemez.
- [ ] `profile.update` yalnız kendi kaydını günceller (IDOR testi).
- [ ] Guest merge bir kez çalışır; ikinci girişte tekrar yazmaz.
- [ ] Export/delete akışı yoksa "Yakında" etiketi vardır; çalışıyor gibi gösterilmez.

**Testler:** router testleri (yetki, IDOR, idempotency), Playwright profil akışı, migration testi.

**Risk:** Şema değişikliği geri alınabilir olmalı. **Efor:** L (3–5 gün).

---

### P2-2 — Beceri kanıtı kalıcılığı

**Amaç:** "Beceri kanıtı" adımı gerçek olsun: her ünite için deneme, rubrik, öz değerlendirme ve tekrar tarihi saklansın.

**Kapsam**

- `drizzle/schema.ts`: `skill_evidence` (userId, unitId, skill, attemptId, rubricVersion, contentVersion, selfScore, createdAt), `attempts` (userId, unitId, answers JSON, score, createdAt).
- `server/routers.ts`: `evidence.create`, `evidence.mine`; `lessonProgress.complete` ile aynı ön koşul.
- `learningCatalog.ts`: içerik sürümü alanı.
- `A1UnitTaskLesson.tsx`: tamamlanınca kanıt kaydı; `StudentDashboard.tsx`: beceri özeti gerçek veriden.

**Kabul kriterleri**

- [ ] Her tamamlanan ünite için 4 beceri kanıtı (veya görev kapsamına göre tanımlı alt küme) kaydedilir.
- [ ] Aynı ünite ikinci kez tamamlanınca yeni `attempt` açılır, eski kanıt korunur.
- [ ] Panel beceri özeti 12 ünite üzerinden hesaplanır; uydurma yüzde yok.
- [ ] Kanıt yoksa "Henüz kanıt yok" boş durumu görünür.
- [ ] `lesson_progress` ile `skill_evidence` çelişmez (aynı tamamlanma iki kez sayılmaz).

**Testler:** router + idempotency, migration geri alma, Playwright (ünite tamamla → panelde kanıt), veri tutarlılığı testi.

**Efor:** L (4–6 gün).

---

### P2-3 — Ticari yüzeyi dürüstleştirme

**Amaç:** "Başvuru" bir vaat değil, kayıt olsun; kullanıcı neyin ne zaman açılacağını bilsin.

**Kapsam**

- `Home.tsx`: duyuru çubuğu "Ön kayıt · öğretmenli dersler pilot aşamada"; kapanış CTA'sı "Ön kayıt"; "4.9/5", sahte avatar, "12 ülkeden öğrenciler" kaldırılır (onay §7).
- `Courses.tsx`: "En çok tercih edilen" kaldırılır; her modelde "Pilot" / "Yakında".
- `Notes.tsx`: bülten formu "Yakında"ya çevrilir veya kaldırılır.
- `Home.tsx` topluluk bölümü: "İlgimi kaydet" → başvuru formu (`goal: "Topluluk"`) veya yalnız bilgi (onay §7).
- Başvuru başarı ekranı: "En kısa sürede ders önerisiyle döneceğim" → "Ön kaydın alındı; pilot açıldığında e-posta ile haber vereceğim" (tek kişilik ekip gerçeği).

**Kabul kriterleri**

- [ ] Yasaklı ifade listesi (§kurgu 3.2) kaynakta 0 kez geçer (metin testi).
- [ ] Her ticari CTA'nın yanında "Ön kayıt" etiketi var.
- [ ] Başvuru formu gönderimi DB'ye yazar; başarı mesajı taahhüt içermez.
- [ ] Bülten ya kaldırılmış ya "Yakında" ve etkileşimsiz.

**Testler:** metin testi (yasaklı ifadeler), form gönderim testi, manuel akış.

**Bağımlılık:** P0-1. **Efor:** M (1–2 gün).

---

### P2-4 — Sürümlü içerik manifesti ve olay kaydı

**Amaç:** İçerik ve ilerleme sürümleri birbirine karışmasın; hangi içeriğin ne zaman yayınlandığı izlenebilsin.

**Kapsam**

- `shared/contentManifest.ts` (yeni): ünite/ders kimlikleri, `version`, `publishedAt`, `skills`, `rubricVersion`.
- `server/learningCatalog.ts`: manifestten türetilir (client kopyası kalkar).
- Olay kaydı: `learning_events` (userId, event, unitId, at) — minimal, PII'siz.
- `docs/a1-content-provenance.md`: her içerik sürümü kaydı.

**Kabul kriterleri**

- [ ] Client ve server kimlik listesi tek kaynaktan gelir; drift testi yeşil.
- [ ] Yayınlanmamış ünite `canCompleteLesson` tarafından reddedilir.
- [ ] Her tamamlanma tek bir olay üretir; olayda PII yok.
- [ ] Manifest sürümü değişmeden içerik değişikliği CI'da uyarı verir.

**Testler:** drift, yetki, olay şeması; migration.

**Efor:** M (2–3 gün).

---

### P2-5 — Topluluk pilotu (bloklu)

**Amaç:** Davetli, metin tabanlı, moderasyonlu pilot — yalnız `docs/agent-reviews/05-community.md` §4 kararları yazılı onaylandıktan sonra.

**Kapsam:** Ayrı plan; bu dokümanda yalnız kapı tanımı vardır.

**Kapı koşulları**

- [ ] Membership/davet yaşam döngüsü, rol matrisi, görünürlük, rapor/block/mute, audit sözleşmeleri onaylı.
- [ ] Tablolar, router'lar, server-side yetki ve audit testleri yazılı.
- [ ] `/topluluk` route'u gerçek sayfa; "Yakında" etiketi kalkar.
- [ ] Public post, DM, dosya/ses/video yok.

**Efor:** XL (10+ gün) — ayrı plan.

---

## 4. Uygulama sırası ve paralellik

### 4.1 Dalgalar

| Dalga | Dilimler | Not |
|---|---|---|
| 1 | **P0-2** ∥ **P0-5** | Farklı dosyalar (CSS / route+404). P0-5'in `siteNavigation` dokunuşu küçük; P0-1'den önce bitmeli |
| 2 | **P0-1** | Tek başına; tüm public sayfaları dokunur |
| 3 | **P0-3** → **P0-4** | İkisi de `LearningLibrary.tsx`; sıralı |
| 4 | **P1-1 tasarım** | İzole şema/fixture/test-contract; üretim kodu yok. P0-4 + freeze/etiket kararı öncesi entegrasyon yok |
| 5 | **P1-2** ∥ **P1-3** ∥ **P1-4** | Yalnız P1-1 entegrasyon kapısı açıldıktan sonra; üç ajan, ayrı dosyalar |
| 6 | **P1-5** ∥ **P1-6** | Farklı dosyalar (unit-12 / test+panel) |
| 7 | **P2-1** → **P2-2** → **P2-4** | Şema sırası |
| 8 | **P2-3** ∥ **P2-1** | P2-3 yalnız Home/Courses/Notes; P2-1 App/schema/Profile/PublicShell |

### 4.2 Dosya çakışma matrisi

| Dosya | P0-1 | P0-2 | P0-3 | P0-4 | P0-5 | P1-1 | P1-2…4 | P1-6 | P2-3 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `client/src/index.css` | ✕ | ✕ | | ✕ | | | | | |
| `Home.tsx` | ✕ | ✕ | ✕ | | | | | ✕ | ✕ |
| `LearningLibrary.tsx` | ✕ | | ✕ | ✕ | | ✕ | | | |
| `LevelTest.tsx` | ✕ | ✕ | ✕ | | | | | ✕ | |
| `StudentDashboard.tsx` | | | ✕ | ✕ | | | | ✕ | |
| `Curriculum.tsx` | ✕ | | | ✕ | | | | | |
| `siteNavigation.ts` | ✕ | | | | ✕ | | | | |
| `App.tsx` | ✕ | | | | ✕ | | | | |
| `NotFound.tsx` | ✕ | | | | ✕ | | | | |
| `a1Curriculum.ts` | | | | ✕ | | ✕ | ✕ | | |
| `client/src/data/a1/unit-*.ts` | | | | | | | ✕ | | |
| `client/src/data/a1/units/index.ts` | | | | | | ✕ | ✕ | | |
| `scripts/*.mjs` | | | | | ✕ | | | | |

**Kural:** Aynı dalgada ✕ işaretli iki dilim aynı dosyaya dokunuyorsa paralel çalıştırılmaz. P1-2/3/4’teki veri taşıma/manifest çakışmaları P1-1 tasarımında çözülecek; entegrasyon P0-4 + freeze exception veya sonraki tag kararı gelene kadar kapalıdır. Mevcut durumda `units.ts` ve `data/a1/units` yoktur; bunlar mevcut mimariymiş gibi varsayılmaz.

### 4.3 Commit ve kapı

- Her dilim tek commit; commit notunda: kapsam, kabul kriteri sonucu, test sayısı, bilinen sınırlama, sonraki dilim.
- Kapı sırası: `pnpm check` → `pnpm test` → `pnpm build` → `pnpm smoke:routes` → `pnpm smoke:links` → manuel mobil/klavye → ekran görüntüsü.
- Kapı geçmezse sonraki dilime geçilmez; düzeltme aynı dilimde yapılır.

---

## 5. Risk kaydı

| # | Risk | Olasılık | Etki | Azaltma |
|---|---|---|---|---|
| R1 | Shell refactor görsel regresyon üretir | Yüksek | Yüksek | Route route taşıma + her adımda görsel diff |
| R2 | "Önizleme" etiketleri dönüşümü düşürür | Orta | Orta | Metin kullanıcı onayıyla dondurulur; ürün gerçeği cümlesi eklenir |
| R3 | İçerik kalitesi (A1 doğruluğu) otomatik testle kanıtlanamaz | Yüksek | Yüksek | Uzman kapısı + rubrik + `contentAlignment` testleri |
| R4 | Ünite 4–9 üretimi tek yazara bağlı, takvim kayar | Yüksek | Orta | Üç paralel dilim; her ünite bağımsız dosya; yarım kalan ünite "taslak" etiketiyle kalır |
| R5 | OAuth `returnPath` hatası kullanıcıyı boş sayfaya düşürür | Orta | Yüksek | Tek `startLogin(currentPath)` kuralı + test |
| R6 | Smoke yanlış pozitif (HTTP 200) | Yüksek | Orta | DOM işareti + link-audit; gerçek 404 P2'de |
| R7 | Playwright onaylanmaz | Orta | Orta | Manuel kanıt protokolü; otomatik kapsam daralır |
| R8 | CSS temizliği gizli bağımlılığı bozar (`.modal`) | Orta | Orta | Diff doğrulaması + modal görsel testi |
| R9 | Kapsam topluluk/ödemeye kayar | Orta | Yüksek | P2-5 ve ödeme "ayrı onay" kapısında; plan dışı iş reddedilir |
| R10 | `a1Quality.test.ts` metin assertion'ları içerik düzeltmelerinde kırılır | Yüksek | Düşük | Testler semantik alanlara taşınır; kırılma gerekçelenir |
| R11 | Ünite 8 yeniden yazımı mevcut testleri ("etkinliği öner") etkiler | Orta | Düşük | Test birlikte güncellenir; kabul kriteri korunur |

---

## 6. Tanım gereği bitti (DoD)

Bir dilim "bitti" sayılmaz, aşağıdakilerin **hepsi** sağlanmadan:

**Kod ve test**

- [ ] Kapsam dışına çıkılmadı; dilim kartındaki dosya listesi dışında değişiklik yok (gerekçeli istisna commit notunda).
- [ ] `pnpm check` 0 hata.
- [ ] `pnpm test` yeşil; yeni davranış için en az bir yeni test var.
- [ ] `pnpm build` 0 hata; bundle boyutu regresyonu not edildi.
- [ ] `pnpm smoke:routes` ve (varsa) `pnpm smoke:links` yeşil.

**Kullanıcı deneyimi**

- [ ] 1440 px ve 390 px'te manuel akış tamamlandı; yatay taşma yok.
- [ ] Klavye ile tüm akış (Tab, Enter, Escape, focus-return) tamamlandı.
- [ ] `prefers-reduced-motion: reduce` ile akış tamamlandı.
- [ ] Ekran okuyucu ile header, ana CTA ve modal okundu.

**Dürüstlük**

- [ ] Yeni/değişen her metin etiket sözlüğüne uyuyor (Çalışıyor/Önizleme/Yakında/Ön kayıt).
- [ ] Kanıtsız sosyal kanıt, sertifika iması veya çalışmayan ticari vaat eklenmedi.
- [ ] Her yeni bağlantı gerçek bir route veya gerçek bir eyleme gidiyor (`link-audit`).

**Doküman**

- [ ] İlgili bölüm [kurgu-v2](./kurgu-v2.md) veya [Faz 0 takip kaydı](./phase-0-tracker.md) içinde güncellendi.
- [ ] `docs/a1-content-provenance.md` yeni içerik/ses için güncellendi (içerik dilimlerinde).
- [ ] Bilinen sınırlama açıkça yazıldı; "yapıldı" denilen şey gerçekten çalışıyor.

---

## 7. Açık kararlar (kullanıcı onayı gerekir)

| # | Karar | Öneri | Etki |
|---|---|---|---|
| K1 | Header'ın birincil CTA'sı ne olsun? | "Örnek dersi dene" (çalışan tek uçtan uca akış) | Tüm shell |
| K2 | 4.9/5, sahte avatar, "12 ülkeden öğrenciler" | Kaldır; gerçek veri gelince ekle | Home hero |
| K3 | "Birebir dersler / Yerini ayırt" | "Ön kayıt" diline çevir | Home, /dersler |
| K4 | Topluluk ilgi kaydı | Başvuru formuna `goal: "Topluluk"` olarak yaz | Home bölüm 7, /notlar |
| K5 | Bülten | "Yakında" etiketi, form kaldırılır | /notlar |
| K6 | Kilitli ünite önizlemesi | Salt okunur "Üniteyi incele" | /ogrenme, /mufredat |
| K7 | "12 durak" ve derinlik etiketleri | "12 durak" kalır; rozet "Tam ders / Mini ders / Önizleme · görev taslağı" | /ogrenme |
| K8 | Ünite 8 teması (6 ile çakışıyor) | "Etkinlikler ve boş zaman" olarak yeniden yaz, yeni senaryo | P1-4 |
| K9 | `/yazma` ve `/konusma` erişimi | Public kalır; "Bu tarayıcıda saklanır" etiketi | Shell |
| K10 | `/profil` ve `/topluluk` | P2'ye kadar "Yakında" sayfası; nav'da yok | P0-5 |
| K11 | Tarayıcı otomasyonu / axe bağımlılığı | Bu planda yeni bağımlılık kararı verilmemiştir; W1 yalnız mevcut test altyapısına göre test-contract tasarlar | QA kapıları |
| K12 | Ünite 4–9 içerik üretimi | 1 içerik yazarı + 1 Türkçe uzman onayı; üç paralel dilim | P1-2…P1-4 |
| K13 | Footer "Kurum" sütunu | Küçük `/hakkinda` sayfası ekle veya sütunu kaldır | P0-1 |
