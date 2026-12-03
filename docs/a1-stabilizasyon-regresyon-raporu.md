# A1 Son Stabilizasyon ve Regresyon Raporu

**Durum:** GEÇTİ
**Kapsam:** A1 Bölüm 5–6 sonrası son regresyon turu
**Ortam:** Mevcut Preview; publish, domain ve internet açma yapılmadı.

## Akış doğrulaması

Ana sayfa → girişsiz örnek → Ünite 1 → yanlış cevap → ipucu/tekrar deneme → yazılı alternatif → üç turlu role-play → tamamlanma → kayıt ve ilerleme akışı statik akış kontrolleriyle yeniden doğrulandı. Ünite 1 örnek CTA’sı, localStorage geçici ilerlemesi, giriş sonrası aktarım, seviye testi dönüşü ve A1 patikası bağlantısı mevcut.

Ses kapalı veya desteklenmeyen cihaz senaryosunda Ünite 1 ve ortak A1 ünite oynatıcısı transkript/yazılı alternatif sunuyor. Seviye testindeki sekiz dinleme sorusunun tamamında da yazılı transcript bulunuyor.

## A1 kilit ve ilerleme doğrulaması

12 ünite kimliği ve A1 veri eşleşmeleri korunuyor. A1 içinde mevcut ünite açık, sonraki üniteler önceki ilerlemeye kadar kilitli. A2–C1 seviyesi A1 tamamlanmadan pasif/kilitli. Kilitli dersin doğrudan URL veya query ile açılması engelleniyor ve rota A1’e geri alınıyor.

## Mobil ve erişilebilirlik doğrulaması

320 px kuralı, 800 px mobil breakpoint’i, focus stilleri, yatay taşmayı sınırlayan `overflow-x: clip`, modal içi dikey kaydırma, `role="dialog"`, `role="status"`, `role="alert"`, `aria-label` ve `aria-disabled` kontrolleri başarılı.

Stabilizasyon sırasında A1 ders içi seçenek, final test, dinleme ve pratik düğmelerine izole `min-height: 44px` dokunma hedefi eklendi. Bu, mobil touch target gereksinimini açıkça güvenceye aldı.

## Teknik kanıtlar

- `pnpm check`: başarılı
- `pnpm build`: başarılı
- `git diff --check`: başarılı
- `/`: HTTP 200
- `/ogrenme`: HTTP 200
- `/ogrenme?lesson=a1-1&sample=1`: HTTP 200
- `/ogrenme?level=A1`: HTTP 200
- `/ogrenme?lesson=a1-2`: HTTP 200
- `/seviye-testi`: HTTP 200
- `/mufredat`: HTTP 200
- `/dersler`: HTTP 200
- `/api/health`: HTTP 200
- `/manus-routes.json`: HTTP 200

## İçerik kalite son kontrolü

Son stabilizasyon değişiklikleri bağımsız içerik kalite kontrolünden geçirildi. Girişsiz tamamlanma yönergeleri, role-play ipuçları, yanlış cevap geri bildirimleri, kayıt CTA’ları, A1 yönlendirmesi, dinleme transcriptleri ve açıklamalar **UYGUN** bulundu. Ücret/ödeme çağrışımı yapan metin yok; transcript-soru-cevap uyumu korundu.

## Kalan riskler

Gerçek OAuth hesap oluşturma ekranı Preview oturumu ve harici sağlayıcıya bağlıdır; CTA ve dönüş yolu kod seviyesinde doğrulanmıştır. Yazma kontrolü otomatik öğretmen değerlendirmesi değildir. Web Speech API ve ses dosyaları cihaz desteğine bağlıdır; yazılı alternatif mevcuttur. Build’de mevcut platform config ve bundle boyutu uyarıları devam eder, ancak build başarılıdır.

## Son karar

A1 son stabilizasyon/regresyon turu **GEÇTİ**. Yeni seviye, topluluk, profil veya A1 kapsam genişletmesi yapılmadı. Proje yalnızca mevcut Preview ortamında bırakıldı.
