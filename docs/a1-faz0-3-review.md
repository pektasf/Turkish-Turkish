# Türkçe Akademi — A1 Faz 0–3 Preview incelemesi

Tarih: 2026-12-03
Kapsam: Yalnızca A1 ilk dilimi. A2–C1, topluluk, profil, canlı ders ve ticari alan bu incelemenin kapsamı dışındadır.

## Durum özeti

| Faz | Durum | Kanıt / not |
|---|---|---|
| Faz 0 — envanter ve temel kararlar | Büyük ölçüde tamamlandı | Rotalar, manifest, 12 ünite verisi, kilit mantığı, içerik kaynak izi ve Preview/API kontrolleri doğrulandı. |
| Faz 1 — dört öncelikli kullanıcı kategorisi | Tamamlandı | Aşağıdaki deneyim matrisi ve Preview akışlarıyla eşleştirildi. |
| Faz 2 — Ünite 1 referans dersi | Kısmen tamamlandı | Ders akışı çalışıyor; 2–3 turlu rol görevi ve ayrı gerçek ses varlığı henüz yok. |
| Faz 3 — uçtan uca kullanıcı testi ve UX düzeltmeleri | Tamamlandı, ertesi gün senaryosu simülasyon düzeyinde | Girişsiz örnek, ses/transkript, yanlış cevap, yeniden deneme, yazılı üretim, tamamlanma ve kaydetme/giriş dönüşü çalıştırıldı. |

## Faz 0 — mevcut Preview envanteri

### Ekran ve rota envanteri

- `/`: A1’den başlama mesajı ve birincil **Üye olmadan dene** CTA’sı.
- `/ogrenme?lesson=a1-1&sample=1`: girişsiz A1 Seviye 1 örnek dersi; ders modalı otomatik açılıyor.
- `/ogrenme`: 12 üniteli A1 rota, ilerleme özeti, mevcut/sıradaki/kilitli durumlar ve ders kütüphanesi.
- `/mufredat`: A1 ünitelerinin hedef, beceri, tema, kelime ve dil bilgisi bilgileri.
- `/dersler`: ders modeli/katalog yüzeyi ve A1 kilitleri.
- `/seviye-testi`: 20 soruluk genel seviye tespiti ve beceri testleri.
- `/manus-routes.json`: Preview rota manifesti.
- `/api/health`: sağlık kontrolü.

### 12 ünite ve başarı kanıtı

A1 rota verisinde 12 ünite ekranda görünür: Türkçeye başlangıç; Ben ve çevrem; Günlük hayat; Ev ve şehir; Zaman ve plan; Yemek ve alışveriş; Aile ve insanlar; Hobiler ve boş zaman; Ulaşım ve yol tarifi; Sağlık ve ihtiyaçlar; Geçmiş deneyimler; A1 final projesi. Her ünite için ekranda hedef/iletişim amacı, beceri etiketleri, ders sayısı/süre, durum ve kilit mesajı bulunur. Seçili ünitede kelime alanı ve dil bilgisi odağı da görünür; ayrıntı bağlantısı `/mufredat#<unit-id>` ile verilir.

A1 kilitleri yalnızca UI rengiyle anlatılmıyor: kilitli ünite butonları `disabled` ve `aria-disabled` kullanıyor; doğrudan kilitli ders sorgusu `/ogrenme?lesson=a1-2` ile açılmaya çalışıldığında `/ogrenme?level=A1` adresine geri alınıyor ve ders modalı açılmıyor. A2–C1 sekmeleri görünür fakat A1 tamamlanmadan pasif/kilitli.

### İçerik, ses ve veri kararları

- A1 örnek metinleri, diyalogları, seçenekleri ve geri bildirimleri özgün olarak yazıldı; YEE metinleri aynen kopyalanmadı.
- Pedagojik çapraz kontrol ve lisans kararı `docs/a1-content-provenance.md` içinde tutuluyor.
- Ders sesinde tarayıcı Web Speech API kullanılıyor; sunucuya gerçek kullanıcı sesi veya mikrofon kaydı gönderilmiyor.
- Ses desteklenmezse görünür yazılı alternatif ve transkript kullanılabiliyor.
- Girişsiz tamamlanma geçici `localStorage` kaydıyla tutuluyor; giriş akışında dönüş yolu `/seviye-testi` olarak güvenli same-origin state içine alınıyor.

## Faz 1 — dört öncelikli kullanıcı deneyim matrisi

| Kategori | İlk hedef | İlk yüzey ve ders | Zorlanma | Destek ve başarı kanıtı |
|---|---|---|---|---|
| Hiç Türkçe bilmeyen mobil başlangıç öğrencisi | İlk selamlaşmayı anlayıp kullanmak | Ana sayfa → Üye olmadan dene → Ünite 1 / Seviye 1 | Yeni alfabe, kısa yönerge ve yoğun ekran | A1 açıklaması, hedef kartları, 4 kelimelik ses/kelime kartları, örnek diyalog, doğru/yanlış feedback ve ders tamamlandı durumu |
| Biraz Türkçe bilen / tekrar ihtiyacı olan öğrenci | Bildiğini hızlıca yoklayıp hedefli tekrar yapmak | `/seviye-testi` veya `/ogrenme` → A1 rotası | Doğrudan ileri içeriğe atlama veya eksik temeli fark etmeme | Genel/ beceri testleri, beceri etiketi, sonuç ekranındaki A1 patikasına geçiş ve yeniden çözme CTA’sı |
| Türkçe karakter/alfabe desteğine ihtiyaç duyan öğrenci | `ş, ç, ğ, ı, ö, ü` ses ve harflerini fark etmek | Ünite 1 kısa anlatım ve ses farkındalığı bölümü | Latin alfabesiyle benzer görünen karakterler | Karakter kartları, Türkçe karakterlerin build içinde korunması, kısa örnekler, transkript ve görsel geri bildirim |
| Sesli pratik istemeyen / yazılı alternatif kullanan öğrenci | Konuşma kaydetmeden dersi bitirmek | Ünite 1 diyalog + transkript + yazma alanı | Mikrofon izni veya ses üretme baskısı | Diyaloğu dinleme zorunlu değil; açılır transkript, `textarea` yazma görevi, yazılı geri bildirim ve konuşma kaydı olmadan tamamlanma |

## Faz 2 — Ünite 1 referans ders kontrolü

### Çalışan akış

1. Hedefler ve “Bu derste yapabileceklerin” görünür.
2. Türkçe özel sesleri için kısa anlatım ve kartlar görünür.
3. Özgün ilk karşılaşma diyaloğu bulunur.
4. “Diyaloğu dinle”, duraklat/sürdür/durdur ve “Tekrar ettim” kontrolleri mevcut.
5. Açılabilir görünür transkript mevcut.
6. Selamlaşma eşleştirme seçimi mevcut.
7. Boşluk doldurma, ipucu ve yazılı cevap alanı mevcut.
8. Üç kısa parçayla yazılı kendini tanıtma alanı mevcut.
9. Mini testte yanlış cevap açıklaması `role="alert"` ile görünür; seçenek değişince yeniden kontrol edilebilir.
10. Doğru cevap sonrası puan güncellenir; ders tamamlanabilir.
11. Girişsiz tamamlanma “Örnek ders tamamlandı” olarak görünür ve “İlerlemeni kaydet” CTA’sı çıkar.
12. Kaydetme CTA’sı OAuth akışını başlatır ve state içinde `/seviye-testi` dönüşünü taşır.
13. Seviye testi sonucu girişsiz gösterilir; artık e-posta kaydı isteğe bağlıdır ve sonuçtan A1 öğrenme patikasına doğrudan CTA vardır.

### Faz 2 açık eksikleri

- Planın istediği 2–3 turlu ayrı rol görevi, mevcut kısa diyalog ve yazma üretiminden ayrıştırılmış bir etkileşim olarak henüz eklenmedi.
- Planın 20–60 saniyelik ayrı ses varlığı yerine tarayıcı seslendirmesi kullanılıyor. Bu, gerçek kullanıcı kaydı toplamama kuralıyla uyumlu ve Preview QA için yeterli; ancak üretim içerik standardında ayrı, lisansı belgelenmiş bir ders ses varlığı gerekecek.
- İçerik nesnesi metadata’sının tamamı (`lesson_id`, sürüm, ipucu seviyeleri, hata kodları, analitik olayları gibi) şu an UI veri modelinde tek bir ortak sözleşme olarak tutulmuyor.

## Faz 3 — çalıştırılan uçtan uca Preview senaryosu

Çalıştırılan akış:

1. Ana sayfada A1 mesajı ve girişsiz CTA bulundu.
2. CTA ile `/ogrenme?lesson=a1-1&sample=1` açıldı.
3. Ses kontrolü başlatıldı; transkript görünür kaldı.
4. Mini testte yanlış **Hoşça kal** seçildi; açıklama “Tekrar düşün” mesajıyla gösterildi.
5. Seçenek değiştirildi; doğru **Merhaba** cevabı kontrol edildi ve puan `2/3` olarak güncellendi.
6. Yazılı üretim alanı ve karakter sayacı görüldü; mikrofon/gerçek ses kaydı istenmedi.
7. Ders tamamlandı; “Örnek ders tamamlandı” ve “İlerlemeni kaydet” göründü.
8. Kaydetme CTA’sı OAuth portalına gitti; URL state içinde güvenli `returnPath: /seviye-testi` bulundu.
9. Kilitli ders doğrudan URL ile denenerek modalın açılmadığı ve rotanın A1 görünümüne geri alındığı doğrulandı.

### QA kanıtları

- `pnpm check`: başarılı.
- `pnpm build`: başarılı. Vite’ın platform config scripti ve chunk boyutu için mevcut uyarılar sürüyor; build başarısız değil.
- `git diff --check`: başarılı.
- HTTP 200: `/`, `/ogrenme?lesson=a1-1&sample=1`, `/seviye-testi`, `/mufredat`, `/dersler`, `/manus-routes.json`, `/api/health`.
- 320 px ve 1280 px Preview screenshot kontrolleri alındı. Ders modalı mobilde dikey ve tek kolon; kilitli durumlar ve A1 rota başlığı görünür.
- Preview yapılandırması `auto_publish: false`; publish/domain/internete açma yapılmadı.
- Örnek ders DOM ölçümünde `documentWidth <= viewport`, yatay taşma `false`, 29 görünür odaklanabilir kontrol ve boş isimlendirilmiş kontrol sayısı `0` bulundu.
- Renk, durum ve erişilebilirlik işaretleri yalnızca renge bırakılmıyor; `aria-label`, `aria-disabled`, `role="alert"`, `role="status"`, düğme/bağlantı ayrımı kullanılıyor.

## Küçük düzeltmeler

- Ana CTA, başvuru formuna gitmek yerine girişsiz örnek derse bağlandı.
- Hero metni A1’den başlamayı açıkça anlatıyor.
- A1 dersine ses/transkript, yazılı alternatif ve kontrol düğmeleri eklendi.
- Yanlış mini test cevabından sonra yeniden seçim ve yeniden deneme sağlandı.
- Girişsiz ders tamamlanması geçici olarak tutuldu; kaydetme CTA’sı güvenli OAuth dönüşüyle bağlandı.
- Seviye testi sonucu e-posta zorunluluğundan çıkarıldı; sonuç girişsiz kullanılabiliyor ve A1 patikasına doğrudan yönleniyor.
- Sonuç kartı için izole, mobil uyumlu sonraki adım stili eklendi.

## Kalan engeller ve sonraki izinli iş

1. Referans dersin Faz 2 kapısını tamamen kapatmak için 2–3 turlu rol görevi eklenmeli.
2. Üretim standardına geçilecekse tarayıcı seslendirmesinden ayrı, lisansı belgeli kısa ses varlığı ve alt metin/transkript paketi hazırlanmalı; gerçek kullanıcı sesi kullanılmamalı.
3. “Ertesi gün devam” şu an localStorage ve kayıtlı ilerleme mimarisiyle tasarım olarak destekleniyor; gerçek zamanlı ertesi gün gözlemi bu Preview oturumunda zaman geçişi olmadan yalnızca yenileme/geri dönüş senaryosu olarak değerlendirildi.
4. Faz 4’e, yani 12 üniteyi referans ders standardıyla genişletmeye, bu üç açık madde kapatılmadan geçilmemeli.

Bu rapor A1 ilk dilimini sınırlar; A2–C1, topluluk, profil ve ticari alan geliştirmesi başlatılmamıştır.
