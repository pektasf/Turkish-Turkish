# A1 Bölüm 4 — 12 Ünite Kalite Kapısı

**Durum:** GEÇTİ
**Kapsam:** Ünite 1–12 için referans ders standardının ortak veri ve oynatıcı ile uygulanması
**Preview:** Mevcut Türkçe Akademi Preview; publish, domain veya internet açma yapılmadı.

## Yapılanlar

- `a1Curriculum.ts` içine 12 ünitenin her biri için özgün `listeningText`, `readingText`, `speakingPrompt` ve `writingGuidance` materyalleri eklendi.
- Her ünite için gerçek kısa okuma metnine bağlı `a1UnitReadingChecks` soru, doğru cevap ve çeldirici verisi eklendi.
- Her ünite için `a1UnitWritingCriteria` ile anahtar ölçütler ve minimum eşleşme sayısı tanımlandı.
- Ortak `A1UnitTaskLesson` oynatıcısı hedef bildirimini değil, özgün dinleme metnini `tr-TR` seslendiriyor ve aynı metni transkriptte gösteriyor.
- Okuma yüzeyinde metin görünür hâle getirildi ve okuduğunu anlama kontrolü eklendi.
- Konuşma üretim istemi ve yazılı alternatif aynı veri kaynağından gösteriliyor; üretim onayı ve can-do onayı tamamlanma kapısına bağlandı.
- Yazma tamamlanması artık yalnızca 20 karaktere bağlı değil; karakter eşiği + üniteye özgü anahtar ölçütler birlikte kontrol ediliyor.
- Ders türü `Ünite görevi` olarak ayrıştırıldı; generic İngilizce görev açıklaması Türkçeleştirildi.
- Ünite 3, 11 ve 12 okuma metni/soru-cevap uyumsuzlukları düzeltildi; çeldiriciler kişi ve biçim bakımından paralel hâle getirildi.

## İçerik kalite kapıları

İlk içerik turunda şu bulgular sınıflandırıldı: hedef cümlesinin dinleme olarak kullanılması, gerçek okuma metni ve okuma sorusu eksikliği, yazma kriterinin yalnızca uzunluk kontrolü olması ve generic ders tipi. Bunlar düzeltildi.

Düzeltme sonrası bağımsız ikinci turda a1-3, a1-11 ve a1-12 okuma uyumu, 12 dinleme/transkript bağı, 12 okuma kontrolü, 12 yazma kriteri ve tamamlanma koşulu yeniden incelendi. Son nihai teyitte bütün kontrol maddeleri **UYGUN** olarak sınıflandırıldı. Türkçe karakter, temel imla, A1 düzeyi, yönerge açıklığı, çeldirici uyumu, kapsayıcılık ve özgünlük açısından kritik engel bulunmadı.

## Teknik test senaryoları ve sonuçlar

| Test | Sonuç |
|---|---|
| 12 ünite kimliği | Başarılı — 12/12 |
| Dinleme materyali | Başarılı — 12/12 |
| Okuma kontrolü | Başarılı — 12/12 |
| Yazma kriteri | Başarılı — 12/12 |
| `pnpm check` | Başarılı |
| `pnpm build` | Başarılı |
| `git diff --check` | Başarılı |
| Preview `/` | HTTP 200 |
| `/ogrenme` | HTTP 200 |
| `/ogrenme?lesson=a1-1&sample=1` | HTTP 200 |
| `/ogrenme?lesson=a1-2` | HTTP 200 |
| `/mufredat` | HTTP 200 |
| `/dersler` | HTTP 200 |
| `/seviye-testi` | HTTP 200 |
| `/manus-routes.json` | HTTP 200 |
| `/api/health` | HTTP 200 |

## Kalan riskler

- Tarayıcı Web Speech API desteği olmayan cihazlarda ses yerine yazılı transkript gösterilir; gerçek ses kaydı kullanılmadı ve konuşma kaydı zorunlu değil.
- Yazma rubriği A1 için veri güdümlü anahtar ölçüt kontrolü yapıyor; doğal dilin tüm dilbilgisi ve anlam doğruluğunu otomatik değerlendirmiyor.
- Build sırasında mevcut platform config scripti için `type="module"` uyarısı ve büyük bundle uyarısı sürüyor; build’i başarısız kılmıyor.

## Geçiş kararı

Bölüm 4 teknik ve içerik kalite kapılarını geçti. Sıralı plana göre sonraki adım **Bölüm 5: girişsiz örnek, kayıt, seviye tespit ve ücretsiz A1 patikası**dır. Bu raporun kapsamı içinde publish, domain veya internete açma yapılmamıştır.
