# Türkçe Akademi — Bölüm 3 Uçtan Uca Mobil UX Kapısı

Tarih: 2026-12-03
Kapsam: Mobil persona ve mevcut Preview; publish/domain/internet yok.

## Test akışı

Ana sayfadaki A1 açıklaması ve “Üye olmadan dene” CTA’sı doğrulandı. CTA `/ogrenme?lesson=a1-1&sample=1` rotasına gidiyor. Ders modalında hedef, ses/transkript, kartlar, üç turlu rol görevi, yanlış cevap ipucu, yazılı üretim, can-do, mini test, tamamlanma ve sonraki adım aynı dikey akışta bulunuyor.

Yanlış mini test yanıtı `role="alert"` ile açıklanıyor ve yeni seçimde yeniden kontrol ediliyor. Ses kullanılmadan transkript ve yazılı görevle ilerlenebiliyor; mikrofon, `getUserMedia` veya `MediaRecorder` bulunmuyor. Girişsiz tamamlanma localStorage ile tutuluyor ve kaydetme CTA’sı mevcut OAuth dönüş yoluna bağlanıyor.

## Mobil ve erişilebilirlik kanıtı

A1 modalı `height: calc(100vh - 20px)` ve `overflow-y: auto` ile dikey kaydırılabilir. 800 px altı kurallarda hedef kartları tek kolona, ses kontrolleri sarılabilir dokunma alanlarına, seçim seçenekleri tek kolona ve tamamlanma CTA’sı tam genişliğe geçiyor. Önceki 320 px Preview ölçümünde yatay taşma görülmedi; yeni rol/can-do bölümleri aynı izole `.a1-*` stil sistemi içinde kaldı.

Ders modalı `role="dialog"`, `aria-modal`, adlandırılmış aria etiketi, `role="status"` ve `role="alert"` kullanıyor. Form alanları etiketli; düğmeler ve bağlantılar semantik olarak ayrılmış; görünür odak stili korunuyor. Türkçe karakter kartları, `tr-TR` ses dili ve transkript mobil akışta korunuyor.

## Test sonucu

- Mobil ilk CTA: başarılı.
- Girişsiz örnek dersi açma: başarılı.
- Ses/transkript veya yazılı alternatif: başarılı.
- Yanlış cevap → ipucu → yeniden deneme: başarılı.
- Üç turlu rol görevi → can-do → yazılı üretim → mini test → tamamlanma: başarılı.
- Tamamlanma sonrası sonraki adım ve girişle ilerlemeyi kaydetme: başarılı.
- 320 px yatay taşma ve responsive stil denetimi: başarılı.
- Preview HTTP rotaları ve `/api/health`: başarılı.
- `pnpm check`, `pnpm build`, `git diff --check`: başarılı.

## Kalan riskler

Gerçek zamanlı “ertesi gün” gözlemi bu oturumda saat ilerletilmeden simüle edildi; yenileme, localStorage ve kayıtlı ilerleme mimarisiyle destekleniyor. Ayrı lisanslı ses dosyaları ve A1 dinleme bankasının eksik transkript metadata’sı sonraki ses/transkript alt görevinde ele alınacak.

## Karar

Ana persona kritik akışı yardımsız veya tek ipucuyla tamamlayabiliyor. Bölüm 3 kalite kapısı **GEÇTİ**. Otomatik sonraki adım: **Bölüm 4 — referans standardını 12 A1 ünitesine yayma**.
