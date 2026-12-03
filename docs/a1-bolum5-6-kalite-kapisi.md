# A1 Bölüm 5–6 — Onboarding ve Final Kalite Kapısı

**Durum:** BÖLÜM 5 GEÇTİ · BÖLÜM 6 GEÇTİ
**Ortam:** Mevcut Türkçe Akademi Preview
**Yayın:** Publish, domain ve internet açma yapılmadı.

## Bölüm 5’te uygulananlar

- Ana sayfadaki `Üye olmadan dene` CTA’sı ile `/ogrenme?lesson=a1-1&sample=1` girişsiz örnek akışı doğrulandı.
- Örnek ders ilerlemesi localStorage’da geçici tutuluyor; giriş sonrasında `a1-1` ilerlemesi hesaba aktarılıyor.
- Örnek ders tamamlanması artık mini test, üç turlu role-play, üç satırlı yazma, üretim alternatifi ve can-do onayı birlikte sağlanmadan açılmıyor.
- Seviye testi sonucuna A1 başlangıç dersine geçiş ve giriş/kayıt sonrası dönüş CTA’sı eklendi.
- Seviye testi, kapsam yalnızca A1 patikası olduğu için sonucu ne olursa olsun kullanıcıya açıkça A1 başlangıç dersini deneme yolu gösteriyor; A2–C1 içerikleri A1 tamamlanmadan kilitli kalıyor.
- Dinleme sorularına yazılı alternatif/transkript eklendi. Ses kullanmayan kullanıcı test sorusunu metin üzerinden yanıtlayabiliyor.
- Dinleme açıklamaları transcript kanıtıyla hizalandı; ücret/ödeme çağrışımı yapan çeldiriciler kaldırıldı.
- Sonuç e-posta alanı isteğe bağlı bırakıldı; kullanım amacı ve hata dili netleştirildi.

## Dört kullanıcı senaryosu

| Senaryo | Sonuç |
|---|---|
| Girişsiz kullanıcı | Ana sayfa → girişsiz örnek → ses/transkript → role-play → yazma → tamamlanma başarılı |
| Yeni kayıt/giriş | Örnek sonrası kayıt CTA’sı `/seviye-testi` dönüşünü koruyor; giriş sonrası örnek ilerleme aktarımı kodda mevcut |
| Seviye tespitini atlayan kullanıcı | `/ogrenme?level=A1` doğrudan açılıyor; A1 rotası ve ilk görev erişilebilir |
| Ses kullanmayan kullanıcı | Örnek ders ve seviye testinde görünür yazılı alternatif/transkript mevcut |

## Bölüm 5 içerik kalite kapısı

İki aşamalı bağımsız kalite kontrolü yapıldı. İlk turda sonuç CTA’sı, ses alternatifi, örnek ders tamamlanma açıklaması, kayıt CTA hedefi, `İyi geceler` geri bildirimi ve transcript dışı açıklamalar bulundu. Düzeltmeler uygulandı. İkinci ve nihai turda transcript/soru/cevap uyumu, ücret/ödeme ifadeleri, Türkçe imla, A1 düzeyi ve erişilebilir dil kontrol edildi. Nihai karar **UYGUN** oldu.

## Bölüm 6 final A1 kalite kapısı

- 12 A1 ünitesi, 12 materyal, 12 okuma kontrolü ve 12 yazma kriteri: **12/12**.
- Ünite önkoşulları ve A2–C1 kilitleri: **başarılı**.
- Doğrudan kilitli ders URL’si engeli: **başarılı**.
- Girişsiz örnek akışı ve localStorage ilerlemesi: **başarılı**.
- Yanlış cevap geri bildirimi ve tekrar deneme: **başarılı**.
- Dinleme/transkript ve ses kullanmayan alternatif: **başarılı**.
- Tamamlanma, can-do ve sonraki adım: **başarılı**.
- Keyboard/aria/focus durumları: `role="dialog"`, `role="status"`, `role="alert"`, `aria-label`, `aria-disabled` kontrolleri mevcut.
- Mobil/320 px/responsive kuralları ve modal overflow: mevcut kurallarla doğrulandı.
- `pnpm check`: başarılı.
- `pnpm build`: başarılı.
- `git diff --check`: başarılı.
- Preview route’ları `/`, `/ogrenme`, örnek ders, A1 filtresi, `/seviye-testi`, `/mufredat`, `/dersler`, `/yazma`, `/konusma`, `/api/health`, `/manus-routes.json`: HTTP 200.

## Kalan somut riskler

- OAuth kayıt/girişinin gerçek sağlayıcı ekranı, Preview’daki oturum/çerez ortamına bağlıdır; CTA, güvenli dönüş yolu ve aktarım mantığı doğrulanmış, gerçek üçüncü taraf hesap oluşturma yapılmamıştır.
- Yazma ölçütleri A1’e uygun basit anahtar ölçüt ve öz değerlendirme düzeyindedir; öğretmen değerlendirmesi değildir.
- Web Speech API ve mevcut ses dosyaları cihaz/tarayıcı desteğine bağlıdır; yazılı alternatif korunmuştur.
- Build’de mevcut platform config scripti ve bundle boyutu uyarıları sürmektedir; build başarısız değildir.

## Nihai karar

Bölüm 5 ve Bölüm 6 kalite kapıları geçmiştir. A1 ilk dilimi, mevcut Preview ortamında girişsiz örnekten A1 rotasına ve seviye yönlendirmesine kadar doğrulanmış durumdadır. A2–C1, topluluk, profil ve ticari alanlar bu kapsamda geliştirilmemiştir.
