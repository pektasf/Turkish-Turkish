# A1 Desktop / Laptop Gutter Regresyon Raporu

**Tarih:** 2026-12-04
**Kapsam:** A1 kapsamını genişletmeden, mevcut Preview’da masaüstü/laptop container ve yatay taşma kontrolü. Publish, domain ve internet açma yapılmadı.

## Bulgular ve uygulanan düzeltme

Preview’daki son responsive override içinde `.container` iki kez `min(1600px, calc(100% - 64px))` olarak tanımlanmıştı. Bu değer 1280 CSS viewportunda içeriği 1201px genişliğe çıkarıyor ve sol/sağ yatay nefes alanını 32px’e indiriyordu. Geniş laptop görünümünde içerik kenarlara gereğinden yakın görünüyordu.

Yalnızca `client/src/index.css` içinde iki yinelenen desktop override şu değere çekildi:

```css
.container { width: min(1180px, calc(100% - 64px)); }
```

Mobil override korunmuştur:

```css
@media (max-width: 800px) {
  .container { width: min(calc(100% - 32px), 600px); }
}
```

A1 içerik verisi, kilit/ilerleme mantığı, route davranışı ve ders içi etkileşim kodu değiştirilmedi.

## Önce / sonra DOM ölçümleri

Browser Preview DOM ölçümü 1280 CSS viewportunda (`document.documentElement.clientWidth = 1265`, scrollbar hariç) yapıldı.

| Yüzey | Önce | Sonra | Sonuç |
|---|---:|---:|---|
| `.container` / `.learning-main` sol kenar | 32px | 42.5px | Gutter arttı |
| `.container` / `.learning-main` genişliği | 1201px | 1180px | Max-width sınırlandı |
| `.container` sağ kenar | 1233px | 1222.5px | İçerik kenardan uzaklaştı |
| Sayfa `scrollWidth` / `clientWidth` | 1265 / 1265 | 1265 / 1265 | Yatay taşma yok |
| Açık A1 `.lesson-player` | 660px, merkezli | 660px, merkezli | Taşma yok |
| A1 ders içi `.lesson-practice` | 574px / 574px | 574px / 574px | İç grid taşmıyor |
| A1 `.practice-options` | 574px / 574px | 574px / 574px | İç grid taşmıyor |
| `/seviye-testi` `.test-choice-grid` | — | 1180px / 1180px | Taşma yok |
| `/seviye-testi` `.test-choice-card` | — | 383.3px | Grid içinde |
| `/mufredat` `.curriculum-row` | — | 1180px / 1180px | Taşma yok |
| `/mufredat` `.a1-detail-grid` | — | 1099px / 1099px | İç grid taşmıyor |
| `/mufredat` `.a1-skills-grid` | — | 1099px / 1099px | İç grid taşmıyor |

Önce ölçümde tüm kritik yüzeylerde yatay scroll gözlenmedi; gerçek regresyon, taşmadan çok desktop container’ın gereğinden geniş olmasıydı. Sonra ölçümde bu genişlik 1180px’e çekildi ve taşma durumu korunarak gutter iyileştirildi.

## Screenshot kanıtları

Desktop/laptop, 1440×900 istenen viewport ile tam sayfa screenshot seti:

- Önce: `/home/ubuntu/.addon-screenshots/wdp_7f76d47181744b7a4881bcdb/20261203-212237-R85Z0w/`
- Sonra: `/home/ubuntu/.addon-screenshots/wdp_7f76d47181744b7a4881bcdb/20261203-212600-cZVQ7Q/`

Sonraki desktop dosyaları:

- `/home/ubuntu/.addon-screenshots/wdp_7f76d47181744b7a4881bcdb/20261203-212600-cZVQ7Q/0-root.png`
- `/home/ubuntu/.addon-screenshots/wdp_7f76d47181744b7a4881bcdb/20261203-212600-cZVQ7Q/1-ogrenme.png`
- `/home/ubuntu/.addon-screenshots/wdp_7f76d47181744b7a4881bcdb/20261203-212600-cZVQ7Q/2-seviye-testi.png`
- `/home/ubuntu/.addon-screenshots/wdp_7f76d47181744b7a4881bcdb/20261203-212600-cZVQ7Q/3-mufredat.png`

Mobil regresyon screenshot setleri de tekrar alındı:

- 375×812 sonrası: `/home/ubuntu/.addon-screenshots/wdp_7f76d47181744b7a4881bcdb/20261203-212612--9aFCQ/`
- 320×800 sonrası: `/home/ubuntu/.addon-screenshots/wdp_7f76d47181744b7a4881bcdb/20261203-212625-hwbaqA/`

Screenshot setlerinde ana sayfa, `/ogrenme` ve girişsiz A1 örnek ders rotaları kontrol edildi; mobil override değiştirilmedi.

## Teknik doğrulamalar

- `pnpm check`: PASS
- `pnpm build`: PASS
- `git diff --check`: PASS
- TypeScript host diagnostics: registered, temiz sonuç
- `/`: HTTP 200
- `/ogrenme`: HTTP 200
- `/ogrenme?lesson=a1-1&sample=1`: HTTP 200
- `/ogrenme?level=A1`: HTTP 200
- `/seviye-testi`: HTTP 200
- `/mufredat`: HTTP 200
- `/dersler`: HTTP 200
- `/api/health`: HTTP 200, `{"status":"ok"}`
- `/manus-routes.json`: HTTP 200 ve geçerli route manifesti

Build sırasında görülen mevcut uyarılar hata değildir: platform config script’i için `type="module"` uyarısı ve büyük JS chunk uyarısı.

## Değişen dosya

- `client/src/index.css`: yalnızca desktop container max-width düzeltmesi; dosyada daha önce bulunan A1 touch-target/stabilizasyon blokları korunmuştur.

## Karar ve kalan riskler

**Karar: Geçti.** Laptop/desktop yatay gutter sorunu küçük ve izole bir CSS değişikliğiyle düzeltildi. 375px ve 320px mobil kuralları korunarak screenshot regresyonu tekrarlandı; kritik sayfalarda yatay taşma görülmedi.

Kalan düşük risk: Screenshot aracı mobil çıktıları tarayıcı içeriğini scrollbar/DPR farkıyla istenen viewporttan daha dar PNG genişliğiyle kaydedebiliyor; bu araç raporlama davranışıdır. Mobil CSS kuralı kaynakta korunmuş, mobil screenshot setleri ve mevcut A1 mobil/320 QA kanıtları tekrar alınmıştır.

Publish, custom domain veya internet erişimi açılmadı; proje yalnızca mevcut Preview ortamında bırakıldı.
