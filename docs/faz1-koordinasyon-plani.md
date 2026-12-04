# Faz 1 Koordinasyon Planı

**Hazırlayan:** Akademi görevi ajan ekibi (kurgu/planlama hattı)
**Tarih:** 4 Aralık 2026
**Referans sürüm:** `origin/main` = `de9e704` · A1 dondurma etiketi `v0.1.0-a1`
**Kural:** Bu belge hazırlanırken repoya yazılmadı; kod, branch ve `main` değiştirilmedi.

---

## 0. Özet

A1 sürümü donduruldu (`v0.1.0-a1`). Bu noktadan sonra doğru hamle, dondurulmuş A1 dosyalarına dokunmadan **üç paralel hat** yürütmek: (1) yeni sürüm hattında A1 içerik derinliği (Ünite 4–9 ve 12), (2) yalnız "kabuk" katmanında platform/IA güvenilirliği, (3) ölçme ve kalite kapılarının sözleşmeye bağlanması. Ortak shell dilimi hâlâ gerekli ama **dondurma sonrası yeniden tabanlanmadan uygulanmamalı**; aksi hâlde `9744805`'teki modal/CTA ve CSS düzeltmeleriyle çakışır.

---

## 1. Ekip durumu ve sahiplik

| Ajan / hat | Durum | Sahiplik | Repo izi |
|---|---|---|---|
| Planlama ajanı (kurgu + plan v2) | **Tamamlandı** | `docs/kurgu-v2.md`, `docs/plan-v2.md`, `plan.md` | W0 docs-only commit `a1b9626`; `main`'e pushlandı |
| CSS hijyen hattı (P0-2) | **Tamamlandı, geçersizleşti** | `client/src/index.css` tekrar temizliği + `cssContract.test.ts` | Yerel `ad8cb34`; paralel ekibin `9744805`'i aynı işi farklı biçimde yaptı |
| P0-1 shell ajanı | **Durduruldu (kill)** | `components/shell/*`, `SiteHeader`, `MobileMenu`, `SiteFooter`, `Modal.tsx`, `useActivePath.ts`, `App.tsx`, `siteNavigation.ts`, 8 sayfa | Yarım iş `git stash@{0}` + `/home/ubuntu/review/p0-1-shell-wip.patch`; **uygulanmadı** |
| Paralel görev (GitHub/A1 hattı) | **W0 tamamlandı** | A1 QA/freeze, CI, modal/CTA düzeltmeleri ve doküman aktarımı | `9744805`, `bbd2e4b`, `a7f56b9`, `de9e704`, `a1b9626` |

**Şu anda çalışan alt ajan yok.** Yeni bir dalga başlatılmadan önce aşağıdaki dosya sahipliği tablosu bağlayıcıdır.

---

## 2. Tamamlanan / yarım kalan çıktılar

### 2.1 Tamamlanan
- **Kurgu v2** (`docs/kurgu-v2.md`): Keşfet → Seviyeni ölç → Örnek dersi dene → Rotaya başla → Beceri kanıtı → Tekrar/Devam yolculuğu; ana sayfa 9 bölüme indirildi; 12 durak çerçevesi derinlik etiketleriyle tanımlandı; dürüstlük sözlüğü (Çalışıyor / Önizleme / Yakında / Ön kayıt) sabitlendi.
- **Plan v2** (`docs/plan-v2.md`): 15 dilim, kabul kriterleri, dosya kapsamı, bağımlılık ve efor; dalga planı (P0-2 ∥ P0-5 → P0-1 → P0-3 → P0-4; P1 üniteleri paralel).
- **CSS tekrarı**: 683 → 358 satır; kırılma noktaları yalnız 800 px; `cssContract.test.ts` ile 4 kural testi. Sayfa yükseklikleri birebir korundu (önce/sonra piksel diff: 0).

### 2.2 Yarım kalan
- **Ortak public shell (P0-1)**: `SiteHeader`, `MobileMenu`, `SiteFooter`, `Modal`, `useActivePath`, `APP_ROUTES` üretimi ve 7 sayfanın sarılması yarım kaldı. Kod `p0-1-shell-wip.patch` içinde; `de9e704` üzerine rebase edilmeden uygulanmayacak.
- **Dokümanların repoya girmesi**: `kurgu-v2`, `plan-v2`, bu koordinasyon planı ve `plan.md` W0 kapsamında `a1b9626` commit'iyle `main`'e taşındı; diff yalnızca bu dört dokümandan oluşuyor.

### 2.3 Çakışma kaydı
| Konu | Benim hattım | Paralel hat | Karar |
|---|---|---|---|
| CSS tekrarı | `ad8cb34` | `9744805` | Paralel çözüm geçerli; benim CSS commit'i taşınmayacak |
| Örnek ders CTA'sı | P0-3 planı | `9744805` (`SAMPLE_LESSON_ROUTE`) | Paralel çözüm geçerli; P0-3'ten düşürüldü |
| A1 içerik dosyaları | P0-4 (12 durak) | `v0.1.0-a1` dondurma | P0-4, yeni sürüm etiketi ve dondurma istisna raporu olmadan uygulanmayacak |
| `Home.tsx`, `LevelTest.tsx` | P0-1 shell | Dondurma kapsamında | Yalnız kabuk değişikliği; içerik/CTA değişmeyecek, istisna raporlanacak |

---

## 3. Faz 1 kararı

**Hedef:** A1'i bozmadan ürünü "güvenilir öğrenme omurgası"ndan "genişleyen içerik + ölçme" aşamasına taşımak.

**Kapsam dışı:** Ödeme, öğretmen pazaryeri, canlı ders, herkese açık topluluk, A2–C1 içerik üretimi. Bunlar çalışan özellik gibi gösterilmeyecek.

### 3.1 Hatlar

| Hat | Amaç | Ana çıktı | Sahip |
|---|---|---|---|
| **T0 Koordinasyon** | Çakışmasız birleştirme, etiketleme, karar kaydı | Merge sırası, `v0.2.0-a1` etiketi, değişiklik günlüğü | Koordinatör (ben + paralel görev) |
| **T1 İçerik** | Ünite 4–9 ve 12'yi tam ders standardına çıkarmak | `client/src/data/a1/units/unit-04.ts` … `unit-12.ts`, şablon, içerik kalite kapısı | 3 içerik ajanı + 1 şablon/entegrasyon ajanı |
| **T2 Platform/IA** | Ortak shell, route sözleşmesi, Türkçe 404, link denetimi | `components/shell/*`, `APP_ROUTES`, `NotFound`, `scripts/link-audit.mjs` | 1 platform ajanı (chrome-only) |
| **T3 Ölçme** | Seviye testi → rota önerisi sözleşmesi; madde kalitesi | `LevelTest` sonuç sözleşmesi, `testBanks` incelemesi, kanıt modeli taslağı | 1 ölçme ajanı |
| **T4 QA/CI** | Kapıların otomasyonu ve kanıtı | CI adımları, DOM smoke, erişilebilirlik/taşma kontrolü, içerik lint | 1 QA ajanı (yalnız test/script) |

### 3.2 Dosya sahipliği (çakışma önleyici)

| Dosya / dizin | Tek sahip | Not |
|---|---|---|
| `client/src/data/a1/units/*.ts` | T1 (ünite başına tek ajan) | Yeni dosyalar; ortak dosya yok |
| `client/src/data/a1Curriculum.ts` | T1 entegrasyon ajanı | Yalnız yeni ünite kayıtları; dondurulmuş metinlere dokunulmaz |
| `client/src/pages/LearningLibrary.tsx` | T2 | Dondurma istisnası + rapor; içerik metni değişmez |
| `client/src/pages/Home.tsx`, `LevelTest.tsx` | T2 / T3 | İkisi aynı anda değil; T2 önce |
| `client/src/App.tsx`, `siteNavigation.ts`, `components/shell/*`, `index.css` | T2 | Tek platform ajanı |
| `server/**`, `drizzle/**`, `server/learningCatalog.ts` | T3 | Manifest/veri sözleşmesi |
| `scripts/**`, `.github/**`, `**/*.test.ts` | T4 | Üretim kodu değiştirmez |

**Kural:** Aynı dosyada iki ajan çalışmaz. Ortak dosya gerekiyorsa iş, dosya sahibine devredilir; paralel ajan yalnız öneri/rapor üretir.

### 3.3 Dalga planı

| Dalga | Paralel işler | Kapı |
|---|---|---|
| **W0 (tamamlandı)** | Docs-only: `kurgu-v2`, `plan-v2`, koordinasyon planı ve `plan.md` `main`'e taşındı (`a1b9626`); shell patch uygulanmadı | Docs-only diff; kod değişmedi |
| **W1** | T1-şablon (P1-1) ∥ T2-shell (chrome-only) ∥ T4-kapılar | G0 + G1 |
| **W2** | Ünite 4–5 ∥ 6–7 ∥ 8–9 (üç ayrı dosya) ∥ T3-seviye testi | G0–G3 |
| **W3** | Ünite 12 portfolyo + entegrasyon + `v0.2.0-a1` | G0–G5 |

### 3.4 Branch ve birleştirme modeli

- `main` korumalı: yalnız CI yeşil PR ile birleşir; doğrudan push yalnız acil docs düzeltmesi.
- Her hat kendi dalı: `faz1/t1-icerik`, `faz1/t2-platform`, `faz1/t3-olcme`, `faz1/t4-qa`.
- Ünite ajanları aynı T1 dalında **ayrı dosyalar**; çakışma olursa rebase değil, dosya sahibi çözer.
- Birleştirme sırası: T4 → T2 → T1 → T3 (test altyapısı önce, görünüm sonra, içerik en sonda).

---

## 4. Araştırma kapsamı (Faz 1)

| Alan | Soru | Çıktı | Sınır |
|---|---|---|---|
| CEFR | A1 "can-do" tanımlayıcıları ünite hedefleriyle nasıl hizalanır? | Ünite hedef–görev–değerlendirme matrisi | Resmî sertifika/akreditasyon iddiası yok |
| Sözcük | A1 için hangi sıklık/tema çekirdeği savunulabilir? | Tematik çekirdek liste + lemma sayım kuralı | Sabit "A1 kelime sayısı" iddiası yok |
| OER/telif | Hangi açık lisanslı kaynaklar kullanılabilir? | Kaynak, URL, erişim tarihi, lisans, kullanılan fikir, kopyalanmayan içerik | Telifli sayfa/alıştırma/cevap anahtarı/ses depoya girmez |
| Ölçme | 20 maddelik seviye testi hangi kanıtı üretir? | Madde güçlüğü/ayırt edicilik planı, `recommendedLevel` sözleşmesi | Otomatik yeterlilik kararı yok |
| UX | Kilitli ünite ve önizleme dili dönüşümü nasıl etkiler? | Etiket sözlüğü + 5 kullanıcılı okuma testi planı | A/B yok; nitel geri bildirim |

**Kayıt yeri:** `docs/a1-content-provenance.md` (mevcut şablon korunur). Her yeni metin/alıştırma/ses için kaynak ve lisans satırı zorunlu.

---

## 5. QA kriterleri (kapılar)

| Kapı | Kapsam | Geçme koşulu |
|---|---|---|
| **G0 Derleme** | Tüm hatlar | `pnpm check`, `pnpm test`, `pnpm build` yeşil; CI aynı üç adımı koşar |
| **G1 Route** | T2/T4 | 11 bilinen route HTTP 200 + `data-route` işareti; bilinmeyen yol `data-not-found`; `manus-routes.json` = `APP_ROUTES` |
| **G2 İçerik** | T1 | Her ünite: hedef, süre, bağlam, kelime, dil yapısı, fark etme, kontrollü pratik, okuma, dinleme, konuşma, yazma, yansıtma; tek doğru cevap anahtarı; 4 beceri dengesi; A1 uygunluğu; özgünlük/lisans kaydı |
| **G3 UX/Erişim** | T2/T3 | 1440/768/390/320 px yatay taşma yok; klavye ile tüm akış; Escape/focus-return; reduced-motion; kontrast |
| **G4 Dürüstlük** | Tümü | Çalışmayan özellik "Çalışıyor" etiketi alamaz; kanıtsız sosyal kanıt (4.9/5, sahte avatar, "12 ülke") yok |
| **G5 Sürüm** | T0 | Dondurma dokümanı güncel; değişiklik günlüğü; `v0.2.0-a1` etiketi; geri alma yolu yazılı |

**Dondurma istisnası:** `v0.1.0-a1` kapsamındaki bir dosya değişecekse PR açıklamasında gerekçe + doğrulama kanıtı + `docs/a1-surum-dondurma.md` güncellemesi zorunlu. Aksi hâlde değişiklik yeni sürüm hattına taşınır.

---

## 6. `de9e704` sonrası önerilen sıra

1. **Docs-only birleştirme (W0, tamamlandı):** `kurgu-v2.md`, `plan-v2.md`, koordinasyon planı ve `plan.md`, yalnız dokümanları içeren `a1b9626` commit'iyle `main`'e alındı. Eski `ad8cb34` topluca birleştirilmedi; CSS değişikliği taşınmadı.
2. **Shell kararı (W1):** Ortak shell hâlâ gerekli. Ancak yalnız kabuk katmanı: `SiteHeader`, `MobileMenu`, `SiteFooter`, `Modal`, `APP_ROUTES`, sayfa sarmalama. `Home`/`LevelTest` içerik ve CTA'ları değişmez; dondurma istisnası raporlanır. `p0-1-shell-wip.patch` güncel `main` üzerine rebase edilip gözden geçirilmeden uygulanmaz.
3. **İçerik şablonu (W1):** Ünite 4–9 için tek dosya şablonu + renderer + kalite testi; mevcut dondurulmuş derslere dokunulmaz.
4. **Üniteler (W2):** 4–5, 6–7, 8–9 üç ayrı ajanda; her ünite kendi dosyasında; ortak `a1Curriculum.ts` yalnız entegrasyon ajanında.
5. **Ölçme (W2):** Seviye testi sonucu `recommendedLevel` + rota önerisi sözleşmesi; madde incelemesi raporu.
6. **Kapanış (W3):** Ünite 12, uçtan uca senaryo, dört genişlik, klavye, `v0.2.0-a1`.

---

## 7. Açık kararlar (koordinatör onayı)

| # | Karar | Öneri |
|---|---|---|
| K1 | Header birincil CTA | "Örnek dersi dene" (mevcut `SAMPLE_LESSON_ROUTE`) |
| K2 | Kanıtsız sosyal kanıt | Kaldır: 4.9/5, sahte avatar, "12 ülkeden öğrenciler" |
| K3 | Ticari dil | "Birebir dersler / Yerini ayırt" → "Ön kayıt" |
| K4 | Topluluk ilgi kaydı | Başvuru formuna ayrı, isteğe bağlı alan |
| K5 | Bülten | "Yakında" etiketi veya kaldır |
| K6 | 12 durak derinlik etiketleri | "Tam ders / Mini ders / Önizleme · görev taslağı" dondurulsun |
| K7 | Ünite 8 teması | 6 ile çakışıyor; "Etkinlikler ve boş zaman" olarak yeniden yazılsın |
| K8 | `/profil`, `/topluluk` | P2'ye kadar "Yakında" sayfası; nav'da görünmez |
| K9 | Yeni bağımlılık | Hayır; mevcut Playwright/Python ile manuel kanıt |
| K10 | Footer "Kurum" sütunu | Route'suz sütun kaldırılsın |
| K11 | HTTP 404 | SPA fallback 200 kalır; DOM işareti + `noindex`; gerçek 404 P2 |
