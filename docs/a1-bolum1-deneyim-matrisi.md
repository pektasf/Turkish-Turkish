# Türkçe Akademi — Bölüm 1 Kullanıcı Kategorileri ve Deneyim Matrisi

Tarih: 2026-12-03
Kapsam: A1 ilk dilimi; yalnızca mevcut Preview. Publish, domain ve internet açma yapılmadı.

## Deneyim matrisi

| Kategori | İlk ekran ve hedef | Önerilen ilk ders | Destek biçimi | Zorlanma noktası | Başarı kanıtı | Test senaryosu |
|---|---|---|---|---|---|---|
| Hiç Türkçe bilmeyen mobil başlangıç öğrencisi | Ana sayfa → “Üye olmadan dene” → A1 Seviye 1; ilk selamlaşmayı anlamak | Ünite 1 / Türkçeye başlangıç | Kısa hedefler, Türkçe özel ses kartları, özgün diyalog, transkript, tek adımlı geri bildirim | Yeni alfabe, kısa yönergeler, küçük ekranda bilgi yoğunluğu | Yanlış/ doğru mini test, yazılı tanışma üretimi ve örnek ders tamamlanması | 320 px ekranda CTA’yı bul; örnek dersi aç; yanlış cevap ver; ipucunu gör; yazılı alternatifle tamamla |
| Biraz Türkçe bilen / tekrar ihtiyacı olan öğrenci | `/seviye-testi` veya `/ogrenme`; bildiği konuyu hızlı yoklamak | Seviye sonucuna göre A1 rotası veya Ünite 1 tekrar açma | Genel ve beceri testleri, can-do sonucu, yeniden çözme ve A1 patikasına dönüş | Eksik temeli fark etmeden ileri gitme | Sonuç kartı, beceri kırılımı, “A1 öğrenme patikasına geç” ve “Yeniden çöz” yolları | Testi tamamla; sonucu incele; A1 patikasına geç; başka test seç veya yeniden çöz |
| Türkçe alfabe/karakter desteğine ihtiyaç duyan öğrenci | A1 Ünite 1 kısa anlatım ve ses farkındalığı | Ünite 1 / özel ses kartları | `ç, ş, ğ, ı, ö, ü` kartları, Türkçe karakterli örnekler, görünür transkript ve yazılı görev | Latin alfabesine benzeyen ses/harf ayrımları | Karakter kartlarını okuyabilme, Türkçe karakterleri yazabilme, transkriptte anlamı takip edebilme | Kartları ve `tr-TR` seslendirmeyi incele; transkripti aç; Türkçe karakterli metni yaz; taşma olmadan ilerle |
| Sesli pratik istemeyen / yazılı alternatif kullanan öğrenci | Ünite 1 diyalog bölümünde transkript ve yazma alanı | Ünite 1 / Selamlaşma ve Tanışma | Ses zorunlu değil; görünür transkript, desteklenmeyen tarayıcı mesajı, üç satırlı yazılı üretim ve yazılı feedback | Mikrofon izni veya kayıt baskısı | Mikrofon/MediaRecorder olmadan; doğru final yanıtı ve geçerli üç satırlı metinle tamamlanma | “Diyaloğu dinle”yi kullanmadan transkripti oku; üç satırlı yazılı üretim yap; yanlış final yanıtını düzelt; tamamla |

## Bölüm 1 test sonuçları

1. **İlk ders önerisi anlaşılır:** Ana sayfadaki birincil CTA doğrudan `/ogrenme?lesson=a1-1&sample=1` rotasına gider; ders modalı A1 Seviye 1 başlığını ve hedefleri gösterir. Seviye testi sonucu da A1 öğrenme patikasına açık CTA sunar.
2. **Yanlış kategoriye dönüş yolu var:** Seviye testi içinde “Tüm testlere dön” ve “Başka bir test seç” eylemleri `resetToCenter` ile test merkezine döner; öğrenme alanı ve müfredat bağlantıları görünürdür. A1 ders modalı kapatılabilir ve öğrenme rotasına geri dönülebilir.
3. **Ses kullanmadan tamamlama mümkün:** `speechSynthesis` yalnızca isteğe bağlıdır. Görünür transkript kalıcıdır; desteklenmeyen tarayıcıda yazılı alternatif mesajı gösterilir. Gerçek mikrofon kaydı veya MediaRecorder kullanılmaz. Yazılı üretim üç fiziksel satır ve 160 karakterle sınırlandırılır; ad, yer/uyrukluk ve “Memnun oldum” sırası doğrulanır.
4. **Türkçe karakter desteği var:** Ünite 1’de `ç, ş, ğ, ı, ö, ü` kartları ve Türkçe karakterli özgün örnekler görünür; Speech Synthesis `tr-TR` kullanır; transkript ve yazılı alan Türkçe karakterleri korur.
5. **Mobil ilk CTA kontrolü:** Ana sayfanın hero alanında “Üye olmadan dene” birincil CTA’dır; `/ogrenme` ve ders modalında izole mobil stiller ve tek kolon akışı vardır. Önceki 320 px ölçümünde yatay taşma bulunmadı.

## Statik ve teknik kanıt

- `pnpm check`: başarılı.
- `pnpm build`: başarılı; yalnızca mevcut platform config scripti ve chunk boyutu uyarıları sürüyor.
- `git diff --check`: başarılı.
- A1 referans dersi içerik kalite kapısı: **GEÇER**.
- Ünite 1 ses/transkript kalite kapısı: **GEÇER**.
- Kapsam dışı: gerçek kullanıcı verisi/ses kaydı, publish/domain/internet, A2–C1 içerik üretimi, topluluk ve profil.

## Kalan riskler

- Referans ders planındaki 2–3 turlu ayrı rol görevi henüz ayrı bir etkileşim olarak modellenmedi; bu Bölüm 2’de kapatılacak.
- A1 dinleme testlerindeki eksik gerçek ses dosyaları ve transkript alanları ayrı ses/transkript kalite turunda ele alınacak.
- `/seviye-testi` sonucu beceri profili mevcut olsa da onboarding’in kayıt sonrası otomatik başlangıç akışı Bölüm 5 kapsamındadır.

## Bölüm 1 geçiş kararı

Dört kategori için ilk ekran, önerilen ders, destek, zorlanma, başarı kanıtı ve başarılı görev senaryosu tanımlandı ve mevcut Preview yüzeyleriyle doğrulandı. Bölüm 1 kalite kapısı **GEÇTİ**. Otomatik sonraki adım: **Bölüm 2 — Ünite 1 referans dersinin tam öğretim standardı kontrolü**.
