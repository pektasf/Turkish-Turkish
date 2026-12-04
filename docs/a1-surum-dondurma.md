# A1 sürümü dondurma kaydı

**Sürüm etiketi:** `v0.1.0-a1`
**Dondurma tarihi:** 4 Aralık 2026
**Dayanak:** `docs/a1-dondurma-ve-cta-duzeltme-raporu.md`

## Kapsam

Dondurulan sürüm A1 seviyesinin tamamını kapsar: 12 ünite müfredatı (`client/src/data/a1Curriculum.ts`), Ünite 1 referans dersi ve etkileşimli oynatıcı (`client/src/pages/LearningLibrary.tsx`), girişsiz örnek akış, ders kataloğu, `/ogrenme` URL sözleşmesi ve seviye testi. A2–C1 seviyeleri kilitli sekme olarak kalır; bu sürümde içerikleri yoktur.

## Dondurma kuralları

Etiketlenen commit'te A1 içerik dosyalarında yalnızca hata düzeltmesi yapılabilir. Yeni ders, yeni etkinlik türü, metin genişletmesi veya pedagojik akış değişikliği yeni bir sürüm etiketi gerektirir. Hata düzeltmeleri yine aynı kalite kapısından geçer: `pnpm check`, `pnpm test`, `pnpm build`, rota dumanı ve uçtan uca ders senaryosu.

A1 içerik dosyalarını etkileyen her düzeltme, düzeltmenin gerekçesini ve doğrulama kanıtını bu belgeye ya da ayrı bir rapora eklemelidir; böylece dondurulmuş sürüm ile mevcut kod arasındaki fark izlenebilir kalır.

## Kabuk-only istisnası: `/ogrenme` dış site chrome'u

Kullanıcı kararıyla Faz 1 T2 kapsamında `/ogrenme` sayfasına yalnız dış site kabuğu (header, mobil navigasyon ve footer) uygulanabilir. Bu, misafir örnek ders akışının site gezinmesiyle tutarlı olması içindir. Sayfanın `member` audience/auth sınıflandırması, URL sözleşmesi, ders/katalog içeriği, A1 kimlikleri ve metinleri, ilerleme davranışı, `LessonDialog` ve mevcut erişilebilirlik düzeltmeleri istisnanın dışındadır ve değiştirilmemelidir. Bu kabuk taşıması A1 içerik değişikliği değildir; dondurma etiketini veya ders davranışını değiştirmez.

İstisnanın kabul kanıtı: değişiklik yalnız dış chrome ve sayfa sarmalamasını etkilediğini gösteren sınırlı diff; `/ogrenme` örnek ders URL'si ve dialog akışı için duman/E2E doğrulaması; `pnpm check`, `pnpm test`, `pnpm build`; mobil yatay taşma (320/390 px), mobil menü klavye/odak davranışı ve desktop/mobile ekran görüntüleri. Bu kanıtlar uygulama commit'inin raporunda belirtilmelidir.

## Dondurma öncesi geçilen kontroller

| Kontrol | Sonuç |
|---|---|
| Tip denetimi (`pnpm check`) | Başarılı |
| Birim testleri (`pnpm test`) | 7 dosya, 26 test başarılı |
| Üretim derlemesi (`pnpm build`) | Başarılı |
| Rota dumanı (11 rota) | HTTP 200 |
| Uçtan uca ders akışı, dizüstü ve mobil | Başarılı |
| Klavye, odak ve `aria` kontrolleri | Başarılı |
| Dört genişlikte yatay taşma | Taşma yok |

## Bilinen sınırlamalar

Ses sentezi tarayıcının konuşma sentezi yeteneğine bağlıdır; desteklenmeyen tarayıcılarda metin alternatifi gösterilir. İlerleme kaydı girişsiz örnek akışta yalnızca `localStorage` üzerinde tutulur. Katalog ve ders kimlikleri henüz sunucu tarafındaki sürümlenmiş manifestten gelmiyor; bu Faz 1 işidir.

## Sürümü geri alma

Dondurulmuş sürüme dönmek için `git checkout v0.1.0-a1`. Düzeltmeler sonrası yeniden dondurma gerekiyorsa yeni etiket `v0.1.1-a1` olarak verilir; mevcut etiket taşınmaz.
