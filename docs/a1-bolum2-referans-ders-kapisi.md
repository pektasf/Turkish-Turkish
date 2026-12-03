# Türkçe Akademi — Bölüm 2 Ünite 1 Referans Ders Kapısı

Tarih: 2026-12-03
Kapsam: A1 Ünite 1 referans dersi; yalnızca mevcut Preview. Publish, domain ve internet açılmadı.

## Uygulanan referans ders standardı

- Hedef ve “Bunu yapabilirim” öz değerlendirmesi görünür.
- Türkçe özel sesleri için `ç, ş, ğ, ı, ö, ü` kartları bulunur.
- Özgün dört replikli diyalog, `tr-TR` Web Speech ve görünür transkript birlikte sunulur.
- Ses desteklenmezse transkript yazılı alternatif olarak açıklanır; mikrofon veya gerçek kullanıcı kaydı istenmez.
- Selamlaşma seçimi, boşluk doldurma, üç turlu kontrollü diyalog ve yazılı üretim bulunur.
- Üç turlu rol görevi: ilk karşılaşma, “Ben de memnun oldum.” karşılığı ve Lina’nın ayrıldığı açık vedalaşma bağlamı.
- Yanlış rol yanıtında tur özelinde ipucu; doğru yanıtta ilerleme ve son turda tamamlanma mesajı bulunur.
- “Üç turlu tanışma görevini tekrar et” düğmesi, bekleyen zamanlayıcıyı iptal ederek görevi deterministik biçimde ilk tura döndürür.
- Can-do ifadesi birinci kişiyle yazılır; hedefli tekrar davranışı düğme metniyle uyumludur.
- Mini testte yanlış cevap tamamlanmayı açmaz; doğru cevap, geçerli üç satırlı yazılı üretimle birlikte tamamlanmayı açar.
- Tamamlama sonrası girişsiz ilerleme saklanır; giriş yapmış kullanıcı için sonraki ders, girişsiz kullanıcı için ilerlemeyi kaydetme akışı bulunur.

## Testler

- İçerik kalite turu: yeni rol/can-do metinleri önce başarısız bulgularla düzeltildi, ikinci turda **GEÇER**.
- Teknik: `pnpm check`, `pnpm build`, `git diff --check` başarılı.
- Statik etkileşim testi: üç rol turu, tur özel ipuçları, can-do, hedefli tekrar, `tr-TR` ses, görünür transkript, yazılı tamamlanma ve sonraki ders kontrolleri başarılı.
- Preview rotaları: `/ogrenme?lesson=a1-1&sample=1`, `/ogrenme`, `/mufredat`, `/dersler`, `/api/health` HTTP 200.

## Kalan riskler

- Tarayıcı Web Speech, ayrı lisanslı ses dosyasının yerine Preview erişilebilirlik çözümüdür; A1 dinleme bankasındaki eksik `/audio/*.wav` dosyaları ayrı ses/transkript kalite turunda ele alınacaktır.
- Ders metadata sözleşmesi ve analitik olayları henüz ortak veri modeline taşınmadı.

## Karar

Ünite 1 öğretim akışı, içerik kalite kapısı, etkileşim davranışı ve erişilebilir yazılı alternatif birlikte doğrulandı. **Bölüm 2 GEÇTİ.** Otomatik sonraki adım: **Bölüm 3 — uçtan uca mobil kullanıcı deneyimi ve UX düzeltmeleri**.
