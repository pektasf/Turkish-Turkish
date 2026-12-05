# Etkileşimli Öğrenme Patikası — Ürün kurgusu ve uygulama planı v3

**Durum:** Ürün kurgusu ve uygulama planı; kod değişikliği değildir. Uygulamaya başlamadan önce envanter ve karar kapıları yeniden doğrulanmalıdır.
**İncelenen repo tabanı:** `origin/main` revizyonu `3446193` (2026-12-04). Bu doküman eski v2 belgelerindeki baseline commit/test sayısı veya içerik varsayımlarını güncel kabul etmez.
**İlgili mevcut dosyalar:** `docs/plan-v2.md`, `docs/kurgu-v2.md`, `client/src/pages/LearningLibrary.tsx`, `client/src/data/a1Curriculum.ts`, `client/src/pages/LevelTest.tsx`, `client/src/navigation/siteNavigation.ts`.

> **Uygulama sınırı:** Bu turda kod, commit, push veya merge yapılmaz. Bu planın kod işi olarak yorumlanması ve gerekli kullanıcı onayları alınmadan uygulanması yasaktır.

## 1. Yönetici özeti ve güncel gerçeklik

Ürün, CEFR etiketlerini bir dilbilgisi konu listesi ya da sertifika vaadi olarak değil, öğrencinin gerçek iletişim görevlerinde gösterebildiği kanıta dayalı öğrenme yönü olarak kullanmalıdır. A1’de çalışan bir patika ve örnek ders, ürünün doğrulanmış çekirdeğidir. A2–C2 ise bugün tamamlanmış öğrenme deneyimi değil; açıkça sınırlandırılmış ürün önizlemesi ve yayın kapılarıyla temsil edilmelidir.

| Konu | Bu planın başlangıç varsayımı |
|---|---|
| A1 | 12 duraklı rota; çalışan örnek ders ve A1 görevleri mevcut. Her durağın olgunluğunu güncel kod/veri üzerinden yeniden say ve doğrula. |
| Seviye testi | A1–B2 sonucu üretiyor; C1/C2 yok. Sonuçların tümü şu anda A1 öğrenme alanına yönleniyor. Bu, önerilen seviye ile açılan içerik arasındaki ürün sözleşmesinde giderilmesi gereken uyumsuzluktur. |
| Üst seviye envanteri | Sınırlı; tam A2–C2 patikası veya yayınlanabilir kapsam olduğu varsayılmaz. |
| Profil/topluluk | `/profil` route’u var; topluluk route’u yok. Profilin `planned` görünmesi, sayfanın tamamlanmış olduğu anlamına gelmez. |
| Navigation fazları | `live`, `preview`, `planned` kullanılıyor. Bunlar ürün olgunluğu/erişim metadata’sıdır; CEFR düzeyi değildir. |
| Tarihsel v2 iddiaları | Commit ve test adetleri, kart adetleri, önceki route envanteri ve bug iddiaları güncel gerçek olarak taşınmaz; uygulama öncesi yeniden envanterlenir. |

### Karar özeti

1. Çalışan içerik ve tamamlanabilir ilerleme yalnız yayın kapısından geçmiş patikada gösterilir.
2. Testin ölçtüğü/önerdiği seviye ile şu an açılabilen içerik ayrı alanlardır; kullanıcıya her ikisi ve aralarındaki fark birlikte söylenir.
3. Tek toplam quiz puanı, çok becerili yeterliğin kanıtı olarak sunulmaz. Alımlama, üretim, etkileşim ve uygun görevlerde aracılık kanıtı ayrı izlenir.
4. Üst seviye ekranları, tamamlanmış ders izlenimi vermeyen önizlemelerdir; önizleme ilerleme paydasına ve başarı sayacına girmez.
5. A1 içerik/veri dosyaları dondurulmuşsa, A1 freeze istisnası veya yeni etiket/revizyon onayı gelmeden bu dosyalara uygulama yapılmaz.

## 2. Ürün ilkeleri ve öğrenci yolculuğu

### 2.1 Ürün ilkeleri

- **Görev önce:** Düğüm bir dilbilgisi başlığı değil, öğrencinin gerçekçi bağlamda yapacağı iletişim eylemidir. Tema/sıralama ürün önerisidir; CEFR’nin resmî müfredat sırası değildir.
- **Kanıtı görünür kıl:** Öğrenci neyi anladığını, ne ürettiğini, karşılıklı etkileşimde ne yaptığını ve varsa kısa aracılık çıktısını ayrı görür.
- **Nazik düzeltme:** Anlamı bozan hata olduğunda kısa, eyleme dönük ipucu ve yeniden deneme verilir. Anlam başarıyla iletildiğinde ve görev tamamlandığında görünür olumlu geri bildirim sağlanır.
- **Tek puana indirgeme yok:** Görev kayıtları, tekrar denemeleri ve öz değerlendirme birlikte yorumlanır. CEFR öz değerlendirme ızgarası yönlendirici profilleme aracıdır; tek başına yeterlik belgesi değildir.
- **Destekli basamak:** Eksik önkoşulda kapalı kapı yerine hedefli tekrar, kısa girdi, örnek ifade veya alternatif üretim biçimi sunulur.
- **Dürüst erişim:** Test sonucu seviye önerir; içerik kataloğu ise gerçekten açılabilen materyali bildirir. Öneri, kendiliğinden erişim vaadi değildir.
- **Mahremiyet ve seçim:** Kişisel görevlerde hayali örnek, anonim yanıt veya paylaşmama seçeneği; hassas kişisel bilgi zorunlu değildir.
- **Yerelleştirilebilir ve erişilebilir:** Dil-özel örnekler açıkça işaretlenir; klavye, ekran okuyucu, mobil, düşük ses/cihaz yeteneği ve reduced-motion ile kullanılabilir alternatifler tasarıma dahildir.

### 2.2 Yolculuk

1. **Keşfet:** Ana sayfada çalışan örnek A1 dersinin kapsamı ve sınırları görünür.
2. **Tanıla:** Yerleştirme, becerilere göre profil ve belirsizlik notuyla sonuçlanır; çoktan seçmeli kanıtın sınırlılığı açıklanır.
3. **Öneriyi anla:** Önerilen seviye, beceri profili, mevcut açılabilir seviye ve önerinin dayanağı ayrı gösterilir.
4. **Başla veya önizle:** A1’e yönlendirilen öğrenci çalışan patikaya girer. Üst seviyeye yönlendirilen kişi, üst düzey hedef ve örnek görevi önizler; ancak içerik yayınlanmamışsa tamamlayamaz.
5. **Görev yap:** Düğüm kısa örnek → kontrollü deneme → iletişim çıktısı (gerekirse karşılıklı etkileşim) → öz değerlendirme/geri bildirim döngüsünü izler.
6. **İlerle veya tekrar et:** Kanıt yeterliyse sonraki açılabilir düğüm önerilir; değilse hedefli tekrar ve yeniden deneme sunulur. İlerleme yalnız tamamlanabilir ve yayınlanmış içerik paydasında hesaplanır.
7. **Yansıt ve sürdür:** Öğrenci beceri bazlı kanıt, deneme tarihi, içerik sürümü ve kendi değerlendirmesini görür; sistem sertifika/CEFR onayı ima etmez.

## 3. Altı düzey için ayrı hedefler ve etkileşim örnekleri

Aşağıdaki profiller CEFR’nin genel can-do kapsamının ürün görevlerine uyarlanmasıdır. Etkileşim örnekleri ve patika temaları ürün önerisidir; resmî ders sırası, sınav formatı veya Avrupa Konseyi onaylı rubrik değildir. CEFR altı ortak düzeyi A1–C2 ve Basic/Independent/Proficient kümelerini can-do yaklaşımıyla açıklar; dil-özel ayrıntılar yerel uyarlama gerektirir.[1][2]

| Düzey | Öğrenci hedefi (alımlama / üretim / etkileşim / uygun aracılık) | Patika etkileşim örneği | Önerilen kanıt |
|---|---|---|---|
| **A1 — Başlangıç / temel kullanıcı** | Kısa ve tanıdık girdiden temel anlamı bulur; kendisi/yakını hakkında kısa anlaşılır bilgi verir; basit soru-cevap ve sıra alışverişi yapar; destekli, çok basit bilgiyi paylaşabilir. | İkonlu seçenek kartlarıyla eşli hafta sonu planı: selam ver, kendini/yaşadığı yeri söyle, seçenek hakkında soru sorup yanıtla, yanıt doğrultusunda ortak tercih yap. | Temel bilgi seçimi; kısa kişisel ifade; anlamlı soru/yanıt turu; hedef görev ve öz değerlendirme. Uzun metin özeti beklenmez. |
| **A2 — Temel kullanıcı** | Yakın ve sık karşılaşılan konularda kısa girdiden gerekli bilgiyi seçer; kişisel geçmiş/yakın çevreyi basitçe betimler; rutin doğrudan bilgi alışverişi yapar; kısa duyuru bilgisini uygun olduğunda aktarır. | Ulaşım duyurusundan kalkış saatini bul, arkadaşına bildir; sohbet içinde buluşma yeri ve saatini netleştir. | Hedef bilgiyi doğru bulma; basit betimleme; en az bir karşılıklı tur ve ortak somut sonuç; gerekiyorsa kısa aktarım. |
| **B1 — Bağımsız kullanıcı / eşik** | Tanıdık bağlamda açık standart girdinin ana noktalarını anlar; deneyim, hedef ve planları bağlantılı biçimde anlatır/yazar ve kısa gerekçe verir; yaygın etkileşimi sürdürür; kısa kaynak bilgisini aktarır. | Etkinlik ilanından saat/yer bul, kısa davet yaz, mesajlaşarak ayrıntıyı netleştir, son kararı gruba not et. | Birden çok bağlamda alımlama, bağlantılı kısa üretim, etkileşimi sürdürme ve uygun aracılık. Tek performans tüm B1 profili sayılmaz. |
| **B2 — Bağımsız kullanıcı** | Karmaşık ama ilgi/tanıdık alandaki argümanı izler; görüşü ayrıntılandırıp gerekçelendirir; tartışmaya etkin katılır ve karşı görüşe yanıt verir; kaynakları başkaları için seçip açık aktarır. | Uzaktan çalışma konusunda haber, görüş yazısı ve grafik incele; forumda gerekçeli seçenek savun, karşı görüşe yanıt ver/açıklama iste ve ekip için karar notu hazırla. | Kaynak anlama, kanıta dayalı argüman, akran katkısına cevap, ortak sonuç ve kaynak sadakatli kısa sentez. |
| **C1 — Yetkin kullanıcı** | Uzun/karmaşık söylem ve metinde argüman, tutum ve örtük anlamı izler; karmaşık konuyu açık, ayrıntılı ve örgütlü sunar; akıcı/esnek tartışır; metin, kavram veya iletişime uygun şekilde aracılık eder. | İki kaynakta iddia/kanıtı/tutumu karşılaştır; sentez yayımla; akran yorumlarına yanıt verip görüşünü revize et; ekip kararını kısa sunumla aktar. | Çıkarım ve kaynak sentezi; tutarlı, hedef kitleye uygun üretim; karşılıklı müzakere/onarım; gerekiyorsa aracılık. 250–350 kelime gibi uzunluk ürünün görev parametresidir, CEFR eşiği değildir. |
| **C2 — Ustalık / yetkin kullanıcı** | Soyut/karmaşık metni nüansıyla anlar; doğal hızlı dili izler; karmaşık fikri akıcı, iyi yapılandırılmış ve muhataba uygun aktarır; çevrim içi etkileşimi yönetir ve gerektiğinde anlamı başkalarına erişilebilir kılar. Kusursuzluk veya ana dili konuşuru eşdeğerliği iddia edilmez. | İki-üç uzun kaynağı eleştirel değerlendir; forumdaki itiraza yanıt ver; ekip katkısını kaynak sadakatli karar notu veya sesli brifinge dönüştür; farklı kitle için kaydı uyarlayabil. | Nüans/örtük anlam, sentez ve argüman bütünlüğü, kayıt/muhatap uyumu, tartışmayı ilerletme ve aracılıkta kaynak sadakati. |

CEFR, alımlama, üretim, etkileşim ve aracılık ölçeklerini kapsar; çevrim içi etkileşim ve aracılık descriptor’ları Companion Volume’da genişletilmiştir.[2][3] Aracılık, uygun amaçlarda anlam kurma ve iletişimi kolaylaştırma işleviyle kullanılır; her düğüme zorunlu bir aracı görev eklenmez.[4] A2/B1/B2/C1/C2 hedef özetleri CEFR genel ölçekleri ve descriptor kapsamına dayalı kısa ürünleştirmelerdir.[1][2][5]

## 4. Ortak patika veri ve etkileşim sözleşmesi

### 4.1 Önerilen ortak veri modeli

Yeni şema kodu değildir; tasarım sözleşmesidir. Önce mevcut A1 ve test verileriyle uyumluluk analizi yapılmalıdır.

```ts
type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
type SkillMode = "reception" | "production" | "interaction" | "mediation";
type Maturity = "working" | "preview" | "planned";
type Access = "available" | "locked" | "preview-only" | "unavailable";

type Pathway = {
  id: string; level: Level; title: string; locale: string;
  maturity: Maturity; contentVersion: string; publishedAt?: string;
  nodes: PathwayNode[];
};
type PathwayNode = {
  id: string; order: number; title: string; canDo: string;
  context: string; modes: SkillMode[]; maturity: Maturity;
  prerequisites: string[]; activityIds: string[];
  completionEvidence: EvidenceRequirement[];
  estimatedMinutes?: number; contentNote?: string;
};
type Attempt = {
  nodeId: string; contentVersion: string; attemptId: string;
  startedAt: string; completedAt?: string; outcome: "complete" | "retry" | "abandoned";
  evidence: SkillEvidence[]; selfAssessment?: SelfAssessment;
};
```

- **Kimlik/sürüm:** Kararlı `pathwayId`, `nodeId`, aktivite kimliği; içerik, rubrik ve locale sürümleri denetlenebilir.
- **Can-do:** Kısa, gözlenebilir ve görev bağlamlı hedef. Descriptor kaynak bağlantısı/kategorisi editoryal metadata olabilir; uzun resmî descriptor alıntısı ürüne gömülmez.
- **Mod:** Bir düğüm birden fazla beceri modu içerebilir. Aracılık yalnız görev amacına uyduğunda eklenir.
- **Önkoşul:** İçerik erişim koşulu ile yeterlik önerisi ayrı alanlardır; önkoşulun nedeni kullanıcıya açıklanır.
- **Etkinlik:** Örnek, kontrollü pratik, iletişim görevi, geri bildirim, öz değerlendirme bileşenleri ayrı ve test edilebilir olmalıdır.
- **Olgunluk:** `maturity` katalog/içerik durumudur; öğrenci başarısı değildir. Eski/yan yana veri map’leri varsa önce eşleştirme ve migrasyon planı yapılır.
- **Kanıt:** Ham kişisel metin varsayılan olarak saklanmaz; saklama ve dış servis politikası ayrıca onaylanır. Başlangıçta yalnız gereken rubrik/sonuç metadata’sı tutulabilir.

### 4.2 Düğüm durumları ve ilerleme

İki eksen bağımsız gösterilir:

1. **Olgunluk/erişim:** Çalışıyor ve erişilebilir; Önizleme ve yalnız inceleme; Yakında ve henüz erişilemez.
2. **Öğrenci ilerlemesi:** Başlanmadı → açık → denendi/tekrar önerildi → tamamlandı. Tamamlanan görev, güncel içerik sürümündeki ölçütlere göre kaydedilir. Yeniden deneme eski attempt’i silmez.

Önizleme ve Yakında düğümler tamamlandı/başarısız görünmez; ilerleme yüzdesinin paydasına girmez. Kilitli fakat çalışan düğümde inceleme paneli varsa salt okunur olur ve görev başlatmaz. İlerleme paydası yalnız yayınlanmış, tamamlanabilir birimlerden türetilir; kütüphane kart adediyle veya planlanan düğümlerle karıştırılmaz.

### 4.3 Geri bildirim ve kanıt

- Doğru yanıt, yalnız yanıt anahtarını değil metindeki/görevdeki dayanağı kısa açıklar.
- Yanlış yanıt için anlamı bozan hatayı nazikçe belirtir; bir ipucu, tekrar deneme ve gerekirse örnek verir. Gereksiz cezalandırıcı dil/tek denemelik kilit yoktur.
- Üretimde otomatik biçim kontrolü, gerçek iletişimsel yeterlik veya dil uzmanı değerlendirmesi diye sunulmaz. Rubrik ölçütü ve otomatik kontrol sınırı görünürdür.
- Başarı, yalnız gramer hatasızlığı değil; anlaşılabilirlik, hedef bilgiyi aktarma, görevi tamamlama ve etkileşimde karşılıklı katkıyı içerir.
- Bir üst düğüm önerisi, yalnız tek quiz puanına değil hedef görev kanıtına dayanır. Birden çok görev/tekrar ve öz değerlendirme birlikte değerlendirilir.
- Öz değerlendirme öğrencinin yansıtmasıdır; sistemin nesnel yeterlik kararı veya resmî CEFR düzeyi değildir.

### 4.4 Erişilebilirlik ve i18n

- Tüm görevler klavye ile tamamlanabilir; seçim alanları, odak sırası ve hata/başarı duyuruları ekran okuyucuda anlamlıdır.
- Görsel/ikon bilgisi metinle; ses girdisi transkriptle; konuşma üretimi yazılı/alternatif üretim biçimiyle desteklenir. Cihaz TTS’i “kayıt” diye adlandırılmaz.
- Zaman baskısı, renk tek başına durum, sürükle-bırak zorunluluğu veya reduced-motion tercihini ihlal eden animasyon yoktur.
- Türkçe karakterler, tr-TR yerel karşılaştırma ve tarih/sayı biçimleri doğru işlenir. Metinler sabit UI cümlelerinden ayrıştırılabilir anahtarlarla tutulur; gerçek dil içeriği otomatik çeviriyle yayınlanmaz.
- `locale` arayüz dili ile öğrenilen dil/medya dili ayrıdır. Eksik çeviri halinde sessizce farklı dilde içerik gösterilmez; yedek dil açıkça bildirilir.
- Erişilebilirlik ve i18n testleri yalnız otomatik tarama değildir; klavye, ekran okuyucu, mobil ve içerik uzmanı kontrolü yayın kapısının parçasıdır.

## 5. Test sonucu → önerilen seviye → açılabilir içerik sözleşmesi

### 5.1 Ayrı kavramlar

Her sonuç nesnesi/UI şu alanları mantıksal olarak ayırır:

- **Ölçüm kapsamı:** Test türü, soru sayısı, ölçtüğü beceriler, ölçmediği üretim/etkileşim alanları, tamamlanma durumu.
- **Önerilen seviye:** `A1`–`C2` içinden tahmini yönelim veya `insufficient-evidence`; güven/kanıt açıklaması ve beceri kırılımı.
- **Açılabilir içerik:** Katalogdan gerçek erişim durumu: örneğin `A1 available`, `A2 preview-only`, `B1 planned`. İçerik yayına alınmadan “derslerine başla” linki üretilmez.
- **Sonraki eylem:** `available` ise gerçek, açılabilir düğüme gider; `preview-only` ise “önizlemeyi gör” ve tamamlanabilir olmadığı açıkça yazılır; `unavailable` ise mevcut açık A1 patikasına isteğe bağlı geçiş sunulur ve bunun testte önerilen düzeyle aynı olmadığı belirtilir.
- **Kayıt:** Sonuç, test/ölçek sürümüyle kaydedilir. Beceri kanıtı yoksa “kanıtlanmadı” denir; sıfır veya başarısızlık uydurulmaz.

### 5.2 C1/C2 ve yanlış kesinlik

Mevcut yerleştirme testi yalnız A1–B2 sonuçlar. Bu testten C1/C2 sonucu üretilemez. C1/C2 öğrenme patikası tasarlamak, mevcut testin C1/C2’yi ölçtüğü anlamına gelmez. Üst uç için doğrulanmış soru/performans görevi ve uzmanlık/kalibrasyon kapısı olmadan C1/C2 yerleştirmesi eklenmez. B2 üstü performans varsayımı da yalnız test sınırına göre temkinli açıklanır; otomatik C1/C2 etiketi verilmez.

### 5.3 Mevcut tutarsızlığın hedef davranışı

Bugünkü tüm sonuçların A1 alanına yönlenmesi, testin önerdiği seviye ile içerik erişiminin ayrılmadığını gösterir. Hedefte A2/B1/B2 önerisi alan öğrenciye sonuç ekranında örneğin:

> “Test yanıtların B1 yönünde bir başlangıç öneriyor. Şu anda tamamlanabilir patika A1’dir; B1 görevleri henüz yayınlanmış değildir. İstersen B1 hedeflerini önizleyebilir veya açık A1 görevleriyle başlayabilirsin. Bu ön değerlendirme sertifika değildir.”

ifadesinin karşılığı gösterilir. Kullanıcının izni olmadan sessizce A1’e düşürülmez; A1 seçeneği önerilen düzey gibi yeniden etiketlenmez. Her CTA hedefi route, erişim ve olgunluk testinden geçmelidir.

## 6. MVP kapsamı ve seviye yayın kapıları

### MVP: A1 çalışan patika + üst seviyelerde dürüst önizleme

- A1’in 12 durağı görünür; ancak her düğümün içerik olgunluğu envanter doğrulamasından sonra gösterilir. Görev tamamlanabilirliği yalnız gerçekten çalışan düğümlerde açıktır.
- Çalışan örnek ders ve A1 görevleri, aynı ortak kanıt/geri bildirim sözleşmesine kademeli yaklaştırılır; A1 freeze kapısı geçilmeden içerik dosyaları değiştirilmez.
- Üst seviye envanterindeki mevcut materyal yeniden sayılır, türü/çalışabilirliği belirlenir. Tam patika olarak sunulmaz; güvenli kapsamda inceleme amaçlı önizleme ya da Yakında kartı kullanılır.
- `/profil` mevcut route’u güncel davranışıyla incelenir; yalnız route bulunması profil özelliğinin işlevsel olduğuna kanıt değildir. Topluluk route’u yoktur; topluluk CTA’sı navigasyon hedefi gibi sunulmaz.
- Seviye testi A1–B2 kapsamını açıklar; C1/C2 için sonuç iddiası yoktur. Test→öneri→erişim sözleşmesi A1’e otomatik düşüşü görünür ve seçilebilir hale getirir.

### A2–C2 yayın kapıları

Her seviye kendi kapısını geçer; bir seviyenin başarısı diğerinin otomatik yayını değildir.

1. **Envanter kapısı:** Güncel içerik, route, renderer, soru bankası, medya/lisans ve ilerleme kimlikleri kaynak koddan sayılıp dokümante edilir.
2. **Can-do ve kapsam kapısı:** Her düğümde bağlam, hedef, mod(lar), çıktı ve ölçüt var; sıra resmî CEFR dizisi gibi sunulmaz.
3. **İçerik/uzman kapısı:** Örnek yanıt, cevap dayanağı, doğal dil, kültürel kapsayıcılık ve seviye uygunluğu yetkin içerik incelemesinden geçer.
4. **Görev/etkileşim kapısı:** Görev adı altında gerçek bilgi boşluğu/karşılıklı yanıt/ortak sonuç vardır; tek başına alıştırma etkileşim diye etiketlenmez.
5. **Ölçme kapısı:** Alımlama, üretim, etkileşim ve uygun aracılık ayrı kanıtlanır; tekrar deneme/öz değerlendirme ve başarısızlık yolları çalışır.
6. **Erişilebilirlik/i18n kapısı:** Klavye, ekran okuyucu, mobil görünüm, ses/transkript alternatifi, reduced-motion ve locale kontrolleri tamamlanır.
7. **Yayın/erişim kapısı:** İlgili route ve gerçek içerik açılır; yönlendirme, kilit, ilerleme paydası ve test önerisi tutarlıdır. Gizli/dead link yoktur.
8. **Olgunluk geçişi:** `planned → preview → live` değişimi açık kabul listesi ve sorumlu onayıyla; `live` iddiası uçtan uca doğrulamaya bağlıdır.

## 7. Olgunluk metadata’sı ve dürüst etiketler

Mevcut `siteNavigation.ts` `live | preview | planned` değerlerini tanımlar; `/profil` route’u mevcutken `planned`, topluluk kayıtları ise route yokken `preview` durumundadır. Yeni plan, fazı sayfa varlığı veya kullanıcı başarısıyla eşitlemez; her kaydın route ve gerçek eylem kontrolünü zorunlu kılar.

| Kullanıcı etiketi | Anlamı | Kullanım şartı |
|---|---|---|
| **Çalışıyor** | Yayınlanmış, temel etkileşimi ve erişim/geri bildirim kuralı sınanmış içerik veya özellik. | Route ve eylem mevcut; görev tamamlanabilir; boş/hata/klavye/mobil akış denetlenmiş. “CEFR onaylı” anlamına gelmez. |
| **Önizleme** | Görüntülenebilir, fakat görev, geri bildirim, içerik kapsamı veya cihaz/erişilebilirlik kontrollerinden biri eksik. | Eksik olan unsur tek cümlede açıklanır; tamamlanmış adım, puan veya ilerleme sayılmaz. Erişim yalnız güvenli salt-okunur kapsamla sınırlıdır. |
| **Yakında** | Planlanmış ancak kullanıcı için henüz erişilebilir olmayan içerik/özellik. | Tamamlanabilir ders/başarı göstergesine dahil edilmez; ölü tıklanabilir CTA olmaz. Başvuru/ilgi toplama varsa ayrı onay ve gerçek çalışan uç gerektirir. |

`Çalışıyor/Önizleme/Yakında` CEFR terimleri değildir; ürün olgunluğu için önerilen etiketlerdir. Navigation fazı ile katalog olgunluğu eşleşmesi için geçiş sözleşmesi ve doğrulama testi yapılmalıdır. Örneğin route yoksa `live` nav hedefi olamaz; `planned` kayıt kullanıcıya tamamlanmış özellik izlenimi vermez. `preview` kullanımı gerçek, sınırlı önizleme yüzeyi ve açıklama gerektirir.

## 8. Uygulama planı: dilimler, sıra ve sahiplik

**Sahiplik kuralı:** Her dilimde birincil dosya sahibi tek iş akışıdır. Aynı anda çalışan işler ortak dosyaya yazmaz. Listede yer alan yeni dosyalar öneridir; uygulama başlamadan repo’da bulunup bulunmadığı kontrol edilir. Eforlar başlangıç tahminidir; ön inceleme sonrası revize edilir.

### Aşama 0 — Güncel envanter ve bloklayıcı kararlar (yalnız inceleme/dokümantasyon)

**Sahiplik:** Plan sahibi; kaynak dosyalara dokunmaz. Çıktı: `docs/interactive-pathway-inventory-v3.md` (yeni, uygulama öncesi doğrulama kaydı).

**Envanterlenecek:** `origin/main` revizyonu; 12 A1 düğüm ve tamamlanabilirlik; A1 renderer/data ve tüm ilerleme kimlikleri; test soru bankası ile sonuç mapping’i; gerçek route/manifest/navigation `phase`; `/profil` davranışı; topluluk route yokluğu; üst seviye ders/veri/medya; test komutları ve bağımlılıklar. Eski baseline/test sayılarını kopyalama yok.

**Bloklayıcı kapılar:** (a) A1 freeze durumu, aktif dosya sahipleri ve `a1Curriculum.ts`/`LearningLibrary.tsx` değişikliğine izin; (b) gerekiyorsa yeni A1 etiketi/revizyon kararı; (c) bu ürün kurgusu ve uygulama planına kullanıcı onayı. Bu kapılar geçmeden A1 veri/renderer entegrasyonu başlamaz.

**Kabul:** Envanter her bulguya dosya/route kanıtı ve tarih ekler; belirsizler “doğrulanmadı” kalır; test sayısı ve commit bilgisi yalnız komut çıktısı/`git` ile elde edilirse yazılır.

### Aşama 1 — Test sonucu ve katalog sözleşmesi (izole tasarım)

**Amaç:** Erişim ve öneri modelini, A1 freeze’e dokunmadan sabitlemek.

**Önerilen sahiplik/dosyalar:**
- `docs/interactive-pathway-plan-v3.md`: ürün ve karar sözleşmesi (bu dosya).
- `client/src/data/testBanks.ts`: soru kapsamı ve test düzeyi sahipliği; yalnız sonraki kod işinde.
- `client/src/pages/LevelTest.tsx`: sonuç ekranı ve açık öneri/erişim ayrımı.
- `client/src/features/learning/pathwayCatalog.ts` (yeni): seviye, olgunluk, düğüm erişimi için tek katalog; önce mimari uygunluk incelenir.
- `client/src/features/learning/recommendation.ts` (yeni): saf öneri fonksiyonu; testi kolaylaştırır.
- `client/src/features/learning/__tests__/recommendation.test.ts` (yeni): sonuç→öneri→erişim matrisi.

**Bağımlılık/kapı:** Aşama 0 envanteri ve ürün onayı. Katalog mevcut sunucu/istemci erişim mantığıyla çelişirse yeni veri modeli kurmadan önce mimari karar.

**Kabul/test:** A1–B2 test kapsamı beyan edilir; C1/C2 üretilemez; öneri ile açılabilir içerik ayrı; A2/B1/B2 sonucu A1’e yönlenirse bu açıkça “alternatif açık patika” olarak seçilir ve metinde fark belirtilir; her CTA gerçek route’a ve erişilebilir içeriğe gider; planlı/önizleme içeriği tamamlanmış sayılmaz. Birim + UI akış testi.

### Aşama 2 — A1 çalışan patika ve kanıt/geri bildirim uyumu

**Amaç:** Var olan A1 deneyimini tutarlı, görünür olgunluk ve deneme/kanıt sözleşmesine kademeli taşımak; içerik kapsamını varsayımla yeniden yazmamak.

**Dosya sahiplikleri:**
- `client/src/data/a1Curriculum.ts`: A1 düğüm hedefi, modlar, görev ve olgunluk metadata’sı (freeze onayı sonrası tek sahip).
- `client/src/pages/LearningLibrary.tsx`: A1 kartları, düğüm durumu, çalışan/önizleme etiketi ve görev erişimi (tek sahip; veri değişikliğinden sonra).
- `client/src/features/learning/pathwayTypes.ts` (yeni): ortak tipler; mevcut tiplerle uyumluluk kararı gerekir.
- `client/src/features/learning/nodeStatus.ts` (yeni): erişim ve durum kuralları; saf testli.
- `client/src/features/learning/feedback.ts` (yeni; yalnız gerçekten ayrıştırılabiliyorsa): geri bildirim ve tekrar durumu.
- `client/src/features/learning/__tests__/nodeStatus.test.ts` ve `a1Curriculum.test.ts` (yeni): durum matrisi/şema testleri.

**Sıra:** 1) içerik envanteri ve eşleme; 2) şema/type testi; 3) salt-okunur olgunluk/durum görünümü; 4) geri bildirim ve kanıtın çalışan görevle bağlanması; 5) ilerleme paydası. Bir dilimde bir dosyanın tek sahibi; mevcut paralel map’lere eşzamanlı refactor yok.

**Bağımlılık/kapı:** Aşama 0 A1 freeze/etiket onayı ve Aşama 1 erişim sözleşmesi. Onay yoksa yalnız ayrık fixture/test tasarımı; üretim dosyası değişikliği yok.

**Kabul/test:** Gerçek çalışan örnek ders açılır; A1 tamamlanabilir görevlerinin listesi envanterle eşleşir; her düğümün olgunluğu açık; önizleme/Yakında paydadan hariç; yanlış yanıtta nazik ipucu+yeniden deneme; doğru görev tamamlamada görünür geri bildirim; alımlama/üretim/etkileşim kanıtları ayrı; aracılık yalnız tasarlanmış görevde; mobil/klavye/screen reader manuel kontrol. `pnpm check`, `pnpm test`, `pnpm build` ve mevcut route/smoke komutları uygulama anında keşfedilip çalıştırılır; sonuçlar sayıyla uydurulmaz.

### Aşama 3 — Üst seviye dürüst önizleme

**Amaç:** A2–C2 hedeflerini ayrı sunmak; içerik envanterinin izin verdiği ölçüde plan/önizleme kartları göstermek.

**Dosya sahiplikleri:**
- `client/src/data/pathways/a2.ts` … `c2.ts` (yeni, yalnız şema/önizleme verisi onaylanınca): seviye hedefi ve düğüm taslakları; her dosya ayrı seviye sahibi.
- `client/src/pages/LearningLibrary.tsx`: üst seviye seçimi/önizleme UI’si; Aşama 2 sahibiyle sıralı entegrasyon.
- `client/src/navigation/siteNavigation.ts`: yalnız gerçek routable sayfanın phase metadata’sı; route eklemek gerekiyorsa `App.tsx` ve route manifesti ayrı sahip/iş kalemi.
- `docs/pathway-content-provenance.md` (yeni): kaynak, içerik yazarı/inceleme tarihi, medya lisansı ve sürüm kaydı.

**Kabul/test:** Altı CEFR düzeyi hedefi ayrı; önizleme tamamlanamaz ve sayaç dışıdır; Yakında CTA’sı ölü link değildir; route yoksa navigasyona alınmaz; C1/C2 test sonucu uydurulmaz; içerik kaynak notu ve uzman gözden geçirmesi vardır. UI/route kontratı ve içerik şema testleri.

**Bağımlılık/kapı:** Aşama 0 üst seviye envanteri; Aşama 2 ortak şema. Seviye bazlı gerçek içerik yayınlama yalnız §6 kapılarından sonra.

### Aşama 4 — Kalıcı beceri kanıtı, profil ve ileri ürünleşme (ayrı onaylı kapsam)

**Amaç:** Yalnız Aşama 1–3 doğrulandıktan sonra kalıcı deneme/kanıt, profil tercihi veya yeni servis entegrasyonlarını ele almak.

**Olası dosyalar (keşif sonrası):** `drizzle/schema.ts`, `server/routers.ts`, `client/src/pages/Profile.tsx` (dosyanın varlığı/doğru route sahipliği doğrulanmalı), `client/src/navigation/siteNavigation.ts`, `shared/learningManifest.ts` (yeni), migrasyon ve yetki testleri.

**Kabul:** Veri minimizasyonu, yetki/IDOR, sürüm ve tekrar denemesi, silme/retention kararı, misafir→üye idempotency, gerçek veri ile panel tutarlılığı. Profil route’u olması DB özelliklerini onaylamaz. Topluluk, mesajlaşma, moderasyon, ödeme, canlı ders ve sertifika bu planın dışında; her biri ayrı kullanıcı onayı ve ayrı plan gerektirir.

## 9. DoD, riskler ve karar/onay gerektiren kapsam

### 9.1 Her kod dilimi için DoD

- Scope ve tek dosya sahipliği kayda geçirilmiş; önce/sonra inventory farkı anlaşılır.
- Tip/şema ve işlev testleri; test sonucu→öneri→erişim ve olgunluk geçişi için regresyon testi.
- Uygulama anında keşfedilen repo standartlarıyla check/test/build/smoke; eski sayıların baseline kabulü yok.
- Mobil ekran, klavye, odak, ekran okuyucu, reduced-motion ve ses/transkript alternatifi kontrolü.
- İçerik görev hedefi, cevap dayanağı, dil doğallığı ve kapsayıcılık uzman kontrolü.
- Yeni metin ve CTA gerçek; tüm olgunluk/CEFR ifadeleri anlamına uygun; bilinen sınırlamalar görünür.
- `Çalışıyor` yalnız yayın kapısı tamamlanırsa; önizleme ve planlı içerik başarı sayılmaz.

### 9.2 Risk kaydı

| Risk | Etki | Azaltma |
|---|---|---|
| Eski v2 envanteri güncelmiş gibi uygulanır | Yanlış dosya/route/test kararı, regresyon | Kodlamadan önce Aşama 0 güncel envanter; bulgu ve tarih yaz. |
| A1 freeze ihlali | İçerik sürümü/aktif sahiplik bozulur | Freeze istisnası veya yeni etiket kararı bloklayıcı. |
| Test sonucu A1’e sessiz düşer | Güven ve öneri tutarlılığı kaybı | Önerilen seviye/açılabilir içerik ayrımı; açık seçim ve CTA kontrat testi. |
| Quiz puanı yeterlik gibi algılanır | Yanlış CEFR iddiası | Test kapsamı/ölçülmeyen beceriler ve belirsizlik göster; C1/C2 ekleme yok. |
| Önizleme çalışan ders sanılır | Sahte ilerleme/vaat | Tamamlanamaz, sayaç dışı, eksik kapsam cümlesi zorunlu. |
| Otomatik yazı kontrolü dil becerisi sanılır | Haksız geçme/kalma | Otomatik kontrol sınırı açıklanır; çoklu kanıt ve insan incelemesi kapısı. |
| Ortak model mevcut renderer ile uyuşmaz | Gereksiz kapsam ve kırılma | Önce izole tip/fixture; migration ve entegrasyon ayrı kapı. |
| Aracılık tüm seviyelerde mekanik zorunlu olur | A1’e aşırı beklenti, görev doğallığı kaybı | Yalnız uygun kısa/destekli göreve ekle. |
| Profil/topluluk/ödeme kapsamı kayar | Mahremiyet, moderasyon ve operasyon borcu | Ayrı onay, tehdit modeli ve bağımsız plan olmadan yok. |

### 9.3 Ayrı kullanıcı onayı gerektiren kapsam

- A1 freeze’in açılması, yeni A1 release tag’i veya mevcut A1 içeriğine değişiklik.
- Yeni bağımlılık (ör. Playwright/axe) ve test/telemetri altyapısı.
- Profil için yeni kişisel veri alanı, kalıcı kanıt/ham öğrenci yanıtı saklama, analitik/telemetri veya retention.
- A2–C2 içeriğinin “Çalışıyor” olarak yayımlanması; seviye testi kapsamını C1/C2’ye genişletme.
- Topluluk route’u, kullanıcı içerikleri, DM, moderasyon, kayıt/ilgi toplama veya bildirim.
- Ödeme, öğretmen rezervasyonu/canlı ders, sertifika/akreditasyon veya gerçek kullanıcı yorumları/sosyal kanıt.
- Marka/tasarım kimliği, ticari vaat ya da yönlendirme davranışında esaslı değişiklik.

## 10. Kaynaklandırma

Aşağıdaki kaynaklar yalnız araştırma çıktılarında verilen Avrupa Konseyi/Europass kaynaklarıdır. Ürün görevleri ve yayın kapıları kaynakların resmî gereği değil, bu plana ait ürün önerileridir.

[1]: https://www.coe.int/en/web/common-european-framework-reference-languages/level-descriptions "CEFR level descriptions"
[2]: https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors "CEFR descriptors"
[3]: https://rm.coe.int/cefr-companion-volume-with-new-descriptors-2018/1680787989 "Common European Framework of Reference for Languages: Companion Volume with New Descriptors"
[4]: https://www.coe.int/en/web/common-european-framework-reference-languages/mediation "Mediation"
[5]: https://europass.europa.eu/system/files/2020-05/CEFR%20self-assessment%20grid%20EN.pdf "CEFR self-assessment grid"
[6]: https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4 "Common European Framework of Reference for Languages: Learning, Teaching, Assessment — Companion Volume"
[7]: https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors-search "CEFR descriptors search"
