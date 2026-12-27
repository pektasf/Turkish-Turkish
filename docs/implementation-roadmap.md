# Uygulanabilir geliştirme yol haritası
> **Durum notu (2026-12-27):** Bu belge önceki kapsam kararlarını içerir ve güncel ürün yönünün yerine geçmez. Güncel ürün/abonelik/kurs/topluluk/tasarım kapsamı için [docs/PROJECT_EXECUTION_PLAN.md](PROJECT_EXECUTION_PLAN.md) ve [PRODUCT_STRATEGY.md](../PRODUCT_STRATEGY.md) esas alınmalıdır.


**Durum:** Onay bekleyen uygulama planı

**Bu sürümün kapsam dışı kararları:** Supabase/backend, gerçek hesap ve kalıcı kullanıcı verisi, gerçek ödeme, öğretmen profilleri, öğretmen takvimi, rezervasyon, seans paketi ve canlı öğretmen hizmeti. Bu alanlar ileride ayrı bir faz olarak backlog'da tutulur; mevcut prototip bunlar çalışıyormuş gibi davranmaz.

## 1. Uygulama ilkeleri

Her dilim önce kabul kriteri ve test senaryoları ile tanımlanır. Kodlama sonrasında otomatik test, production build, manuel akış, mobil görünüm, klavye erişimi ve demo dürüstlüğü kontrol edilir. Başarılı dilim ayrı bir commit ile kaydedilir ve GitHub'a pushlanır. Başarısız test varsa sonraki dilime geçilmez.

A1 içeriği CEFR referanslı bir öğrenme hedefidir; resmî sınav, akreditasyon veya sertifika değildir. CEFR, seviyeleri “öğrenen ne yapabilir?” tanımlayıcılarıyla tarif eder ve belirli bir dil için sabit kelime listesi veya zorunlu kelime sayısı dikte etmez. Bu nedenle aşağıdaki kelime sayıları başlangıç ürün hedefleridir; seviye şartı olarak pazarlanmaz ve pilot verisine göre ayarlanır. [1] [2]

## 2. Fazlar ve teslimatlar

### Faz 0 — Mevcut prototip için kalite kapısı

- Mevcut React/Vite uygulamasının production build ve test komutlarını sabitle.
- GitHub Actions içinde test ve build çalıştır.
- Demo, yakında ve gerçek çalışan işlev etiketlerini bütün ana akışlarda tutarlılaştır.
- Mobil dar ekran, klavye odağı, form etiketleri, kontrast ve azaltılmış hareket davranışlarını kontrol et.
- Kabul: testler ve build geçer; mevcut A1 ve çalışma alanı rotaları regresyona uğramaz.

### Faz 1 — A1 araştırma, içerik standardı ve telif kayıt sistemi

- A1 Türkçe öğretiminde kullanılan açıkça erişilebilir ve güvenilir kaynakları konu, hedef, dilbilgisi, beceri ve kelime alanı bakımından karşılaştır.
- Telifli kitapların tamamını depoya kopyalama, taranmış sayfa, alıştırma, cevap anahtarı, görsel, kayıt veya uzun özgün metin aktarma.
- Telifli kaynaklardan yalnızca yüksek seviyeli pedagojik gözlem çıkar: konu sırası, beceri dengesi, görev türü, dilbilgisi kapsamı ve seviye ilerleme mantığı.
- Her araştırma kaynağı için kaynak adı, URL, erişim tarihi, lisans/telif durumu, hangi fikirden yararlanıldığı ve depoya neyin alınmadığı kaydını tut.
- Açık eğitim kaynağı kullanılacaksa lisans koşulunu doğrula. UNESCO açık eğitim kaynaklarını kamu malı veya açık lisanslı ve yeniden kullanım/uyarlama/dağıtıma izin veren materyaller olarak tanımlar. CC lisanslarında atıf, türev çalışma, ticari kullanım ve paylaşım koşulları tek tek kontrol edilir. [3] [4]
- Kabul: her yeni metin, alıştırma ve ses için özgünlük/lisans kaydı vardır; belirsiz lisanslı hiçbir medya ürüne alınmaz.

### Faz 2 — A1 Ünite 5 ve 6 içeriklerinin tamamlanması

- Ünite 5: yemek, alışveriş, miktar, fiyat, istemek/sevmek ve sipariş.
- Ünite 6: hobiler, tercihler, davetler, genel tekrar ve bütünleşik A1 görevleri.
- Her ders için hedef, tahmini süre, bağlam, kelime, dil yapısı, fark etme, kontrollü pratik, okuma, dinleme, konuşma, yazma ve yansıtma bölümleri oluştur.
- Açık uçlu yazma/konuşma görevlerinde kesin otomatik yeterlilik sonucu verme; yalnızca yönerge, öz değerlendirme ve ileride öğretmen geri bildirimi için alan sağla.
- Kabul: altı ünite ve 24 dersin her biri aynı ders standardına uyar; tüm rotalar erişilebilir; cevap anahtarları tek doğru cevaplı etkinliklerde doğrulanır.

### Faz 3 — Telif güvenli dinleme ve medya paketi

- Öncelik sırası: özgün ekip kaydı, izinli/uygun lisanslı konuşmacı kaydı, CC0 veya uygun CC lisanslı ses; lisans belirsizse kullanılmaz.
- YouTube veya başka bir siteden ses indirme, kitap ses kaydını kopyalama, telifli metni seslendirme veya lisansı belirsiz TTS çıktısını dağıtma.
- Her ses için konuşma metni, konuşmacı/üretici, kayıt tarihi, lisans, atıf, kullanım kapsamı, hız, seviye, ses kalitesi ve dosya formatını kaydet.
- Kayıtlar ders hedefini destekleyen kısa ve özgün metinlerden oluşur; kitap metinleri veya mevcut yayınların yakın taklidi kullanılmaz.
- Ses yoksa arayüz bunu açıkça belirtir ve erişilebilir metin/cihaz metin okuma seçeneği sunar.
- Kabul: A1 derslerinin dinleme bölümlerinde gerçek ses veya dürüst bir alternatif vardır; her medya dosyası kaynak ve lisans kaydıyla birlikte test edilir.

### Faz 4 — Seviyeli kelime hedefi ve kelime defteri MVP'si

İlk varsayılan günlük hedefler aşağıdaki gibi uygulanır; bunlar CEFR'in resmî sayıları değil, ürünün başlangıç ayarlarıdır:

- A1: günde 5–8 yeni kelime/kalıp, 10–15 tekrar; haftada yaklaşık 25–40 yeni öğe.
- A2: günde 6–10 yeni kelime/kalıp, 12–18 tekrar.
- B1: günde 8–12 yeni kelime/kalıp, 15–20 tekrar.
- B2: günde 10–15 yeni kelime/kalıp, 15–25 tekrar.
- C1: günde 10–15 yeni kelime/kalıp, 20–30 tekrar.

Öğrenci hedefi azaltabilir veya artırabilir. Sistem “öğrenilmesi gereken kesin sayı” demek yerine günlük öneri, tamamlanan öğe ve tekrar bekleyen öğe dilini kullanır. A1 başlangıçta yaklaşık 600–900 yüksek öncelikli kelime/kalıp için tematik bir çekirdek hedefi test edebilir; bu da CEFR belgesi veya evrensel A1 kelime sınırı olarak sunulmaz.

Her kelime kartı şu alanları destekler:

- temel biçim ve gerekiyorsa kök/lemma,
- sözcük türü,
- kısa ve doğal Türkçe açıklama,
- öğrenenin arayüz dilindeki anlam,
- özgün örnek cümle,
- yaygın eşdizim veya kalıp,
- çoğul/çekim ve ünlü uyumu gibi gerekli biçim notu,
- telaffuz yazımı ve lisanslı/özgün ses,
- hedef seviye ve tema,
- yeni, öğreniliyor, tekrar zamanı geldi ve sağlamlaştı durumları.

Kelime sayımı tek tek yüzey biçimleri yerine pedagojik olarak seçilmiş lemma ve kalıplarla yapılır. “gelmek”, “geliyorum” ve “geldi” gerektiğinde ayrı görevlerde görünür; ancak öğrenciye anlamsız bir kelime enflasyonu oluşturacak şekilde üç bağımsız hedef sayılmaz.

Aralıklı tekrar kısa günlük oturum olarak tasarlanır. Araştırmalar, destekleyici aralıklı tekrarın kelime kazanımını artırabildiğini gösterse de önerilen günlük süre ve hedefler bağlama göre doğrulanmalıdır; bu nedenle A1 pilotunda tamamlanma, hatırlama ve bırakma verileri ölçülür. [5]

Kabul: öğrenci seviyeye göre günlük hedef seçebilir, kelimeyi kaydedebilir, örnek bağlamda çalışabilir, tekrar listesini görebilir ve hedefin resmî yeterlilik iddiası olmadığını anlayabilir.

### Faz 5 — Public site ve prototip akışlarının tamamlanması

- Programlar, ücretsiz kaynaklar, seviye belirleme, SSS, iletişim, gizlilik ve kullanım koşulları sayfalarını tamamla.
- Ziyaretçi, ücretsiz üye ve ücretli kendi kendine öğrenme programı arasındaki farkı açıklaştır.
- Gerçek kayıt/backend olmadığı sürece butonları demo veya yakında olarak etiketle.
- Öğretmen hizmeti ve öğretmen profili yerine şimdilik yalnızca gelecekteki hizmeti açıklayan statik keşif alanı kullan.
- Kabul: kullanıcı çalışan ve çalışmayan işlevleri ayırt eder; öğretmen hizmeti zorunlu öğrenme adımı gibi görünmez.

### Faz 6 — Topluluk ve çalışma alanı prototipi, backend olmadan

- Genel topluluk, seviye grubu, gönderi, yorum, günlük soru ve raporlama akışlarını statik/demo etkileşim olarak göster.
- Gerçek kullanıcı verisi, kalıcı gönderi, güvenlik, hesap veya moderasyon varmış gibi davranma.
- Topluluk kuralları, kişisel bilgi uyarıları ve moderasyonun henüz demo olduğu açıkça gösterilsin.
- Kabul: bilgi mimarisi ve boş/hata/erişim yok durumları incelenebilir; kullanıcı gerçek veri kaydedildiğini sanmaz.

### Faz 7 — QA, içerik incelemesi ve yayın

- Her A1 dersi için Türkçe dil doğruluğu, doğallık, seviye uygunluğu, yönerge açıklığı, tek doğru cevap, dört beceri dengesi ve telif/lisans kontrol listesi uygula.
- Tam regresyon testi, production build, mobil/masaüstü manuel deneme, klavye ve erişilebilirlik denetimi yap.
- GitHub Actions sonucunu ve GitHub Pages canlı sayfasını temel smoke test ile doğrula.
- Her teslimat commit notunda değişen dosyaları, testleri, bilinen sınırlamaları ve sonraki adımı yaz.
- Kabul: yayın engelleyici test veya telif belirsizliği kalmaz; açık kalan noktalar kullanıcıya görünür biçimde belgelenir.

## 3. Ertelenen backlog

Aşağıdaki işler bu planın sonraki sürümlerine bırakılır: Supabase/Auth, kalıcı kullanıcı hesabı, RLS, gerçek topluluk verisi, gerçek ilerleme kaydı, ödeme, öğretmen profili, öğretmen takvimi, rezervasyon, seans paketi ve canlı ders entegrasyonu. Bu maddeler mevcut prototipte çalışan özellik gibi gösterilmeyecektir.

## 4. Kaynaklar

[1]: https://www.coe.int/en/web/common-european-framework-reference-languages/level-descriptions "Council of Europe CEFR levels"
[2]: https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4 "CEFR Companion Volume and illustrative descriptors"
[3]: https://www.unesco.org/en/open-educational-resources "UNESCO Open Educational Resources"
[4]: https://creativecommons.org/cc-licenses/ "Creative Commons license conditions"
[5]: https://files.eric.ed.gov/fulltext/EJ1143520.pdf "Spaced repetition in L2 vocabulary instruction"
[6]: https://www.jlls.org/index.php/jlls/article/download/2054/691 "A corpus-based research on A1 Turkish textbook vocabulary"
[7]: https://coerll.utexas.edu/coerll/materials/language/turkish/ "COERLL open Turkish materials"
