# A1 MVP Ders 01 — Tanış ve selamlaş

**İçerik kimliği:** `a1-tanisma` / `a1-1` devamı
**Belge türü:** Ürün/içerik taslağı; kod değişikliği veya CEFR resmî müfredatı değildir.

## Amaç ve kapsam

Bu belge, mevcut A1 başlangıç içeriğini esas alarak “Tanış ve selamlaş” adlı yaklaşık 20 dakikalık bir ilk ders için önerilen öğrenme hedeflerini, etkinlikleri, kanıtları ve tamamlanma ölçütlerini tanımlar. Mevcut modül, veri ve renderer davranışı aşağıda ayrı ayrı belirtilmiştir; öneri mevcut uygulamanın bugün yaptığı şey olarak okunmamalıdır.

CEFR, ortak referans düzeylerini dil-özel bir dilbilgisi listesi veya sabit ders sırası olarak tanımlamaz; A1 için bu belgede önerilen görev ve eşikler ürün tasarımıdır, resmî CEFR gereği değildir.[1][2] Ders; kısa ve tanıdık girdiyi anlama, anlaşılır kısa üretim ve basit sıra alışverişi üzerinden tasarlanır. Bu, CEFR’nin genel can-do kapsamını ürüne uyarlama yaklaşımıdır; sertifika, resmî değerlendirme veya Avrupa Konseyi onayı anlamına gelmez.[2][3]

## Öğrenme hedefleri

Ders sonunda öğrenci:

1. Kısa tanışma diyaloğunu dinleyerek selamlaşma, ad ve memnuniyet ifadesi bilgilerinden en az birini bulur.
2. Kısa tanışma kartından kişinin adını ve geldiği ülke/şehri doğru okur.
3. Selam, ad, nereden geldiği ve memnuniyet ifadesini içeren anlaşılır kısa bir öz tanıtım üretir. Kanıt sözlü olabilir; yazılı alternatif ayrı bir kanıt biçimi olarak açıkça adlandırılır.
4. Selamlaşma, ad sorma/yanıtlama ve uygun karşılık işlevlerini kullanarak en az iki anlamlı etkileşim sırasını tamamlar.

Hedefler bu dersin gözlenebilir ürün hedefleridir. CEFR’nin resmî gramer sırası veya sertifika eşiği değildir.[1][2]

## Önkoşul ve kapsam dışı

**Önkoşul:** Özel hazırlık gerekmiyor. Öğrenci Türkçe metni okuyabilmeli veya sunulan yazılı/sesli alternatiflerden birini seçebilmelidir. Ses kullanılamazsa metin üzerinden ilerleme sağlanır.

**Bu dersin kapsamı:** `Merhaba`, `günaydın`, `ben …` / `benim adım …`, `Senin adın ne?`, `Memnun oldum.` / `Ben de memnun oldum.`, `…’dan/…’den geliyorum.` Bağlamı tamamlamak için `Hoşça kal.` kullanılır.

**Kapsam dışı veya yalnız farkındalık düzeyi:** `sen` ve `siz` arasındaki kullanım farkı kısa bir nezaket notu olarak gösterilir; kişi zamirlerinin paradigması öğretilmez. Alfabe ve Türkçeye özgü sesler kısa farkındalık olarak kalır; alfabe dersi veya sesbilgisi hedefi bu modülün ana ölçümü değildir. Vedalaşma rol oyununun bağlamsal desteğidir, ana tanışma hedefi değildir. Ülke/şehir adlarının hâl ekleri için kapsamlı kural öğretimi yapılmaz.

## Mevcut uygulama ile önerilen MVP arasındaki fark

| Alan | Bugünkü uygulama — kaynak dosyalardan doğrulanan | Önerilen MVP — bu belgenin taslağı |
|---|---|---|
| Ders içeriği | `a1-1` başlığı “Türkçeye başlangıç”; hedef selamlaşma, ad ve ülke/şehir bilgisini paylaşma, memnuniyet ifadesini sözlü/yazılı kullanma. Dinleme metni Deniz–Lina diyaloğu; okuma metni Lina’nın İspanya’dan geldiğini belirten karttır (`client/src/data/a1Curriculum.ts`). | “Tanış ve selamlaş” odağı, aynı diyalog ve kart korunarak dört ayrı kanıt alanını görünür yapar: dinleme, okuma, üretim ve etkileşim. |
| Etkinlik akışı | `A1StarterLesson` içinde alfabe/ses anlatımı, TTS ile diyalog, açık transkript, üç seçenekli rol turları, selamlaşma eşleştirme sorusu, boşluk doldurma, üç satırlı yazı üretimi, öz değerlendirme kutuları ve mini test bulunur (`client/src/pages/LearningLibrary.tsx`). | Yaklaşık 20 dakikalık yedi adım; her birinde amaç, içerik, etkileşim, kanıt ve geri bildirim/yeniden deneme tanımlanır. |
| Dinleme ve okuma kanıtı | Diyalog dinletilir veya transkript okunabilir; ancak dinleme/okumadan hedef bilgiyi bulmaya yönelik ayrı, zorunlu kanıt tamamlanma kapısı değildir. Final mini testi “Merhaba” cevabını seçtirir; Lina’nın kartından ad ve ülke bilgisini ölçmez. | Dinlemede diyaloğa ait iki bilgiden en az biri; okumada ad ve geldiği yer bilgileri ayrı ayrı doğru gösterilir. Transkript destek olarak kalır, tek başına ses dinleme kanıtı sayılmaz. |
| Üretim kanıtı | Yazı alanı üç satır, 160 karakterle sınırlı; kod satır başı ad ifadesi, ikinci satırda belli köken/yaşama kalıpları ve üçüncü satırda memnuniyet ifadesini regex ile doğrular. Konuşma istemi de var, fakat konuşma kaydı/kanıtı alınmaz. | Dört iletişim bileşeni anlaşılır biçimde değerlendirilir. Yazılı alternatif “yazılı üretim kanıtı” diye adlandırılır; otomatik kontrol yalnız kapsam/biçim ön kontrolüdür, konuşma veya genel yeterlik kararı değildir. |
| Etkileşim | Üç rol turunun her birinde doğru çoktan seçmeli seçeneğe basılır. İki tur tanışmayı sürdürür; üçüncü tur vedalaşmadır. Bu seçim akışı gerçek bir muhatapla karşılıklı iletişim değildir. | En az iki anlamlı sıra: selam + ad/karşılık ve ad sorusu + yanıt/uygun karşılık. Canlı eş yoksa açık etiketli yazılı rol turu sunulur; MCQ tek başına “gerçek karşılıklı etkileşim” diye adlandırılmaz. |
| Tamamlanma ve puan | Tamamlamak için mini test doğru yanıtı, yazının regex’ten geçmesi, rol turun sonuna ulaşması ve iki öz beyan kutusunun işaretlenmesi gerekir. Üstteki ders içi puan üç “Merhaba” seçimine bağlıdır. Dinleme/okuma hedef kanıtları tamamlanma zorunluluğu değildir. | Dört alanın kanıtı, final görevi ve öz değerlendirme tamamlanır. Her alan ayrı durumla gösterilir; küçük biçim hatası anlamı bozmadıkça başarısızlık sayılmaz. Tek toplam quiz puanı yeterlik gibi sunulmaz. |
| Ses ve alternatifler | Tarayıcının `SpeechSynthesis` özelliği ile `tr-TR` etiketli seslendirme denenir; destek yoksa transkript alternatifi açıklanır. Kod bunu gerçek bir kayıt olarak tanımlamaz. | TTS “kayıt” diye etiketlenmez; ses seçeneği ve yazılı transkript/alternatif eşdeğer erişim desteği olarak açıklanır. TTS kalitesi cihaz ve tarayıcıya göre değişebileceği için metin her zaman sunulur. |

Bugünkü üç turlu seçimde son tur “Hoşça kal” olduğu için vedalaşma bağlamı mevcut akışta yer alır; önerilen başarı ölçütünde bu, ana tanışma etkileşiminin yerine geçmez. Mevcut yazı regex’i dar eşleşmeler nedeniyle geçerli varyantları reddedebilir; kutular ise öğrencinin öz beyanıdır, bağımsız kanıt değildir. Bunlar bugün görülen ürün sınırlarıdır; önerilen MVP’de açıkça ele alınır.

## İçerik ve kelime/kalıp haritası

| İletişim işlevi | Örnek kalıp | Kullanım / sınır |
|---|---|---|
| Selamlaşma | Merhaba. / Günaydın. | Genel ilk karşılaşma; “günaydın” sabah bağlamında. |
| Adını söyleme | Ben Lina. / Benim adım Lina. | Ad paylaşma; öğrencinin kendi adını kullanması zorunlu değildir. |
| Ad sorma | Senin adın ne? | Tanıdık, gayriresmî bağlam örneği. |
| Tanışma nezaketi | Memnun oldum. / Ben de memnun oldum. | İlk tanışmaya uygun karşılık. |
| Geldiği yeri söyleme | İspanya’dan geliyorum. / …’dan/…’den geliyorum. | Ülke veya şehir adıyla; karttaki model İspanya’dır. |
| Ayrılma | Hoşça kal. | Yalnız bağlam/karşılaşmanın sonlandırılması; ana hedef değildir. |
| Nezaket farkındalığı | sen / siz | Kısa bağlam notu: tanıdık/arkadaş ortamında `sen`, resmî veya tanımadığımız kişide `siz` kullanılabilir. Paradigma veya biçim alıştırması yok. |
| Ses/alfabe farkındalığı | Türkçe harflerden örnekler | Mevcut içerikte kısa başlangıç anlatımı; bu dersin başarı kanıtı değildir. |

**Mevcut kaynak örnekleri:** Dinleme: “Deniz: Merhaba! Lina: Merhaba, ben Lina. Senin adın ne? Deniz: Ben Deniz. Memnun oldum. Lina: Ben de memnun oldum.” Okuma kartı: “Merhaba, benim adım Lina. İspanya’dan geliyorum. Memnun oldum.” (Kaynak: `a1UnitMaterials["a1-1"]`.) Öneri, bu veriyi korur ve görev kanıtlarını onun etrafında düzenler.

## Yaklaşık süreli adım adım modül akışı

| Süre / adım | Amaç | İçerik | Etkileşim | Kanıt | Geri bildirim ve yeniden deneme |
|---|---|---|---|---|---|
| 1 dk — 1. Bağlam ve hedef | Öğrenciye kiminle, ne amaçla tanıştığını ve hedefleri açıklamak. | Kısa sahne: Deniz ve Lina karşılaşıyor. Dört hedef, yaklaşık süre ve ses/metin seçenekleri gösterilir. | Öğrenci “dinle” veya “transkriptle ilerle” tercihini seçebilir; ad/ülke paylaşımı zorunlu olmadığı açıklanır. | Başlangıçta beceri kanıtı yok; yalnız etkinliğe giriş. | Beklenti anlaşılır kısa açıklamayla sunulur; atlanabilir ses tercihi yüzünden engel oluşmaz. |
| 4 dk — 2. Dinleme ve transkript | Diyalogda selam, ad ve memnuniyet ifadelerini fark edip iki hedef bilgiden birini yakalamak. | Deniz–Lina diyaloğu. Önce TTS/seslendirme seçeneği; sonra transkript ve yeniden dinleme/okuma. Ses mevcut değilse transkriptle çalışma ayrıca belirtilir. | Dinleme sonrası iki kısa bilgi sorusu/işaretleme; ör. Lina’nın kullandığı selam, Deniz’in adı veya karşılıklı memnuniyet ifadesi. | İki bilgiden en az bir doğru yanıt; dinleme kanıtı ile transkriptle destekli erişim kaydı birbirinden ayrılır. | Her yanıt sonrası metinden ipucu verilir; yanlışta transkripte dönüp tekrar dinleme/okuma ve yeniden yanıt. |
| 2 dk — 3. Kalıp ve işlev fark etme | Kalıpları iletişim işlevleriyle eşleştirmek; gramer paradigması öğretmemek. | `Merhaba/günaydın`, `Ben…`, `Senin adın ne?`, `Memnun oldum/Ben de…`, `…’dan/…’den geliyorum`; kısa `sen/siz` farkındalığı. | Öğrenci kalıp kartını işleviyle eşleştirir veya örnek içinde vurgular. | İşlev eşleştirmesi; öğrenme kontrolü, tamamlanma için tek başına yeterli kanıt değil. | İşlev kısa açıklanır; tekrar denemesinde örnek cümle gösterilir. Renk tek başına doğru/yanlış göstergesi olmaz. |
| 4 dk — 4. Kontrollü pratik | Selamlaşma, ad sorma/yanıtlama ve uygun karşılığı kontrollü örneklerde denemek. | Kısa boşluklar ve sıralı mini konuşma; en az bir soru ve ona uygun yanıt. `Hoşça kal` yalnız doğru bağlamı seçtiren kısa bağlam kartı. | Seçme, eşleştirme veya klavyeyle kısa yanıt; sürükle-bırak zorunlu değil. | Üretim öncesi alıştırma yanıtları; etkileşim performansı olarak sayılmaz. | Anlamı açıklayan ipucu ve sınırsız yeniden deneme; cevabı göstermeden önce ipucu isteği sunulabilir. |
| 4 dk — 5. Kısa üretim | Dört iletişim bileşenini kısa ve anlaşılır biçimde ifade etmek. | Öğrenci kendi seçtiği ya da hayali kişiyle selam, ad, geldiği ülke/şehir ve memnuniyet ifadesi üretir. Sözlü üretim ana seçenek; yazılı alternatif ayrı türdür. | Sözlü kısa yanıt veya yazılı dört bileşenli metin. Kayıt alma yoksa sesli üretim yapıldı diye sistem iddia etmez. | Dört bileşenin anlaşılır olup olmadığına dair görev kontrol listesi; yazılı kanıtsa metin biçimi ve otomatik kontrol kapsamı açık. | Eksik bileşen için hedefli öneri; yazım/biçim düzeltmesi anlamı gölgelememeli. Yeniden yazma/tekrar olanağı. |
| 3 dk — 6. İki taraflı etkileşim / rol kartı | En az iki anlamlı sıra alışverişinde karşı tarafın katkısına uygun yanıt vermek. | Rol kartları: selamlaş ve adını söyle; eşinin adını sor/yanıtla; memnuniyet karşılığını ver. Vedalaşma isteğe bağlı kapanış. | Canlı eş varsa sırayla soru ve yanıt. Eş yoksa açıkça “yazılı rol turu / simülasyon” diye etiketlenmiş, karşı rol yanıtını gösteren mesaj alışverişi. | Öz tanıtım ve en az bir soru/yanıt karşılığı; öğrencinin yalnızca doğru seçeneğe basması gerçek iki taraflı etkileşim kanıtı değildir. | İlgili kalıp ipucu ve sırayı yeniden deneme. MCQ varsa kontrollü pratik olarak etiketlenir; etkileşim başarı kanıtı yerine geçmez. |
| 2 dk — 7. Bütünleştirici final ve öz değerlendirme | Hedefleri bir arada kullanmak, kanıtları gözden geçirmek ve bir sonraki tekrar ihtiyacını belirlemek. | Kısa final senaryosu; öğrenci tanışmayı tamamlar, ardından dört beceri kanıtı ve öz değerlendirmeyi görür. | Final görevi, öğrenci seçimine göre sözlü veya açıkça yazılı kanıt; kendi beceri değerlendirmesini işaretleme. | Final görevi + dinleme, okuma, üretim, etkileşim kanıtlarının görünür tamamlanması + öz değerlendirme. | Eksik alana dönme bağlantısı; nazik, beceriye özel geri bildirim ve yeniden deneme. Öz değerlendirme kanıtın yerini tutmaz. |

Toplam yaklaşık 20 dakika. Süreler yönlendiricidir; zaman sınırı, hız baskısı veya tek denemelik kilit önerilmez.

## Final görevi

**Görev:** “Yeni biriyle tanışıyorsun. Önce kısa diyaloğu veya kartı kullan; sonra kendini tanıt ve karşı tarafla en az iki anlamlı sıra alışverişi yap.” Öğrenci:

- bir selamlaşma ifadesi kullanır;
- adını veya seçtiği hayali kişinin adını söyler;
- geldiği ülke/şehri belirtir;
- `Memnun oldum.` der veya uygun karşılık verir;
- en az bir soru/yanıt karşılığıyla karşı tarafın katkısına cevap verir.

Canlı eş bulunmuyorsa arayüz bunu gerçek eşli konuşma gibi sunmaz: yazılı rol turu, simülasyon veya kontrollü alıştırma diye adlandırır ve kanıt türünü ayrıca kaydeder. Salt çoktan seçmeli soru, karşılıklı etkileşim kanıtı değildir.

## Ölçülebilir başarı ve tamamlama

| Alan | Önerilen ölçüt | Kanıt türü | Başarısız sayılmama ilkesi |
|---|---|---|---|
| Dinleme | Diyalogdan sunulan iki hedef bilgiden en az 1’i doğru bulunur. | Seçilen/yanıtlanan bilgi; ses kullanıldıysa dinleme, yalnız transkript kullanıldıysa metin destekli alımlama olarak ayrıştırılır. | Bir yanlış yanıtla kilitlenme yok; tekrar denenebilir. |
| Okuma | Lina’nın tanışma kartından ad ve geldiği yer olmak üzere iki bilgi doğru bulunur. | İki ayrı okuma yanıtı. | Ülke/şehir adının başka geçerli varyantı kabul edilecekse içerik anahtarı önceden tanımlanmalıdır. |
| Üretim | Selam + ad + nereden geldiği + memnuniyet olmak üzere dört bileşen anlaşılır biçimde bulunur. | Sözlü çıktı veya ayrı etiketli yazılı alternatif. Otomatik yazı kontrolü yalnız kapsam/biçim ön kontrolüdür. | Küçük yazım/biçim hatası anlamı bozmadıkça başarısızlık nedeni değildir. Otomatik kontrol gerçek yeterlik kararı değildir. |
| Etkileşim | Öğrenci öz tanıtımını yapar ve en az bir anlamlı soru/yanıt karşılığı verir. | Eşli tur varsa karşılıklı katkı; eş yoksa yazılı rol turu/simülasyon etiketiyle kayıt. | Tek MCQ veya yalnız “tamamladım” kutusu etkileşim kanıtı değildir. |
| Tamamlama | Dört alanın kanıtı, bütünleştirici final ve öz değerlendirme tamamlanır. | Her alan ayrı görünür; eksik alan hedefli tekrar için açılır. | Tek toplam puan veya öz beyan tek başına ders tamamlaması değildir. Ürün tamamlanma kuralıdır, CEFR eşiği değildir. |

Bu ölçütler MVP’nin ürün kabul ölçütleridir. CEFR geçme puanı, yeterlik eşiği, sertifika veya resmî seviye kararı olarak sunulamaz. CEFR öz değerlendirme de tek başına sertifikasyon hükmü değildir.[2]

## Geri bildirim ve tekrar

- Her alımlama yanıtında doğru cevapla birlikte kısa metin dayanağı veya ipucu verilir. Yanlış yanıtta öğrenciyi cezalandırmak yerine ilgili ifadeye geri götürür ve yeniden denetir.
- Üretimde geri bildirim “eksik içerik alanı” (ör. nereden geldiği) gibi görev odaklı olmalıdır; tek bir kalıbı tek doğru ifade gibi dayatmamalıdır.
- Yazı otomasyonu sözcük/biçim kapsamına bakabilir. Farklı ama anlaşılır yazım, transliterasyon veya ülke/şehir varyantında yanlış ret riski özellikle gözden geçirilir. Sistem “Türkçe yeterliğini onayladı” gibi bir ifade kullanmaz.
- Öz değerlendirme, öğrencinin kendi yansıtmasıdır. “Dört kanıtı tamamladım” ifadesi sistemin otomatik kanıtı yerine geçmemelidir.
- Aynı beceri için yeniden deneme serbest olmalı; öğrencinin hangi alanda tekrar yaptığı görünür olmalıdır. Tek quiz puanına indirgeme yapılmaz.

## Erişilebilirlik ve mahremiyet

- Tüm adımlar klavyeyle tamamlanabilmeli; odak sırası mantıklı, denetimler adlandırılmış, doğru/yanlış durumu ekran okuyucuya metinle duyurulmalıdır.
- Renk tek başına geri bildirim taşımaz. Reduced-motion tercihi gözetilir; süre baskısı, zorunlu sürükle-bırak ve animasyona bağlı başarı yoktur.
- Ses varsa eşdeğer transkript görünür ve kullanılabilir olmalıdır. Cihazın tarayıcı TTS’i gerçek insan kaydı veya kayıtlı ses olarak etiketlenmez; ses kalitesi cihaz/tarayıcıya göre değişebilir.
- Kişi adı, ülke veya şehir paylaşımı zorunlu değildir. Öğrenci hayali kişi, anonim örnek veya önceden verilen karakter kartı kullanabilir; gerçek kişisel bilgi saklanması varsayılmaz.
- Öğrencinin yazılı üretimini otomatik doğrulama sınırlılığı kullanıcıya açıklanır. Ham yanıtların saklanması veya analiz edilmesi bu taslağın kapsamı değildir.

## Mevcut renderer boşlukları ve teknik kabul ölçütleri

Bu bölüm uygulama talimatı değil, olası sonraki kodlama için kabul ölçütü taslağıdır. Bu görev kapsamında kod değişikliği yapılmaz.

**Bugünkü boşlukların doğrulaması (`LearningLibrary.tsx`):** `A1StarterLesson` ayrı dinleme anlama ve karttan okuma kanıtı üretmeden tamamlanabilir; tamamlama kapısı mini testin doğru seçimi, `writingIsValid`, rol turlarının sonuna ulaşma ve iki öz beyan kutusuna bağlıdır. Gösterilen ders puanı `answer`, `fill` ve final cevabında “Merhaba” seçimine dayanır. Rol etkileşimi üç turda seçenek seçmektir; canlı eş veya gerçek serbest yanıt yoktur. Yazı doğrulaması tam üç satır ve dar regex biçimlerine bağlıdır; örnek dışı geçerli biçimleri reddetme ihtimali bulunur. Mevcut transkript açıkça sunulur; TTS `SpeechSynthesisUtterance` ile üretilir, “kayıt” olarak adlandırılmamalıdır.

**Teknik kabul ölçütleri (ileride):**

1. Dinleme, okuma, üretim ve etkileşim kanıtı ayrı durum ve açıklamayla izlenir; her birinin tamamlanma şartı görünürdür.
2. Okuma kontrolü karttan ad ile ülke/şehir bilgisini ölçer; mevcut tek `Lina nereden geliyor?` sorusu tek başına iki bilgi şartını karşılamaz.
3. TTS yoksa/çalışmıyorsa metin alternatifiyle tüm modül tamamlanabilir; metinle devam etmek “ses dinledi” kanıtı diye kaydedilmez.
4. Canlı eşli etkileşim yoksa rol turu yazılı simülasyon veya kontrollü alıştırma diye etiketlenir; MCQ tamamlanması etkileşim başarısı sayılmaz.
5. Üretim kontrolü dar, sabit satır/regex eşleşmesine mahkûm etmez; anlaşılır içerik bileşenlerini ve otomasyonun sınırlarını ayırır. Otomatik kontrol dil uzmanı değerlendirmesi değildir.
6. Başarı/yanlışlık renk dışı metinle ve erişilebilir duyurularla iletilir; klavye, ekran okuyucu ve reduced-motion davranışı kontrol edilir.
7. Hayali/anonim kişiyle ilerleme mümkün olur; gerçek kişisel bilgi zorunlu tutulmaz.
8. Tamamlama kuralı dört beceri alanı kanıtı + final + öz değerlendirmedir; öz beyan kutusu tek başına kanıt değildir. Bu, ürün kuralıdır; CEFR eşiği değildir.

## Kalite riskleri ve açık kararlar

| Risk / açık karar | Etki | Önerilen ele alış |
|---|---|---|
| Ülke/şehir ve ek varyantları | Öğrenci doğru anlamı başka geçerli ad veya biçimle iletse bile regex/cevap anahtarı reddedebilir. | Ülke ve şehir örneklerini genişlet; kabul edilebilir varyantları içerik düzeyinde belirle, anlamı bozmayan biçim farkını başarısızlık yapma. |
| Vedalaşma ana hedefi gölgeleyebilir | Mevcut üçüncü rol turu “Hoşça kal” seçimini zorunlu gibi gösterebilir. | Vedalaşmayı yalnız bağlam kapanışı yap; ana etkileşim ölçütünü selam, ad ve soru/yanıt karşılığıyla sınırla. |
| TTS doğallığı ve kalitesi | Cihazlar arası telaffuz/ses farklı olabilir; öğrenci insan kaydı dinlediğini düşünebilir. | TTS etiketini dürüst tut; transkripti ve tekrar seçeneğini koru; cihaz bağımlılığını belirt. |
| Regex’in yalancı reddi | Doğru, anlaşılır ama beklenmeyen yazılı biçim başarısız gösterilebilir. | Otomatik kontrolü biçim/kapsam uyarısıyla sınırla; başarı ölçütünü dört iletişim bileşeni ve anlaşılabilirlik olarak tasarla; gerektiğinde insan/öğretmen değerlendirmesi ayrı tutulur. |
| Öz beyan kutularının kanıt sanılması | Checkbox işaretlemek öğrenme çıktısının gözlendiği izlenimi yaratabilir. | Öz değerlendirmeyi ayrı göster; objektif alan kanıtlarının yerine kullanma. |
| Gerçek iki taraflı etkileşim bulunmaması | Seçenek tıklama karşılıklı iletişim değildir. | Canlı eş yoksa yazılı rol turu/simülasyonu açıkça adlandır; MCQ’yu kontrollü pratikte tut. Gerçek eşli özellik kapsamı ayrı karardır. |
| Konuşma kanıtının biçimi | Mevcut arayüzde konuşma istemi var ama konuşma kaydı/evaluasyonu yok. | MVP’de yazılı alternatifin ayrı kanıt türü olduğunu belirt; ses kaydı toplama/işleme ve mahremiyet kapsamı ayrıca kararlaştırılmadan kayıt iddiası ekleme. |
| Kişisel bilgi mahremiyeti | Ad/ülke/şehir paylaşımı bazı öğrenciler için istenmeyebilir. | Hayali kişi/anonim kart seçeneği sun; gerçek bilgi zorunluluğu ve kalıcı saklama varsayma. |
| Önerinin CEFR gereği sanılması | Ürün eşikleri, sıra veya puan resmî standart gibi algılanabilir. | Her yerde “ürün önerisi” diye etiketle; CEFR onayı, sertifika veya resmî gramer/müfredat sırası iddia etme. |

Açık kararlar: Canlı eşli etkileşim bu MVP’nin dışında mı kalacak, yoksa gerçek bir eş/mesaj alışverişi sunulacak mı? Sesli üretim kanıtı yalnızca öğrenci beyanı mı, yoksa ayrı ve onaylı bir kayıt akışı mı gerektirir? Ülke/şehir varyantları için kabul listesi nasıl yönetilecek? Bu sorular yanıtlanmadan mevcut renderer’a göre başarı iddiası genişletilmemelidir.

## Kaynaklar

CEFR’ye ilişkin olgusal ifadeler için yalnızca araştırma ve önceki plan belgelerinde listelenmiş resmî Avrupa Konseyi/Europass kaynakları kullanılmıştır. Bu kaynaklar ürünün burada tanımlanan 20 dakikalık akışını veya eşiklerini resmî olarak zorunlu kılmaz.

[1]: https://www.coe.int/en/web/common-european-framework-reference-languages/level-descriptions "Council of Europe CEFR Levels"
[2]: https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors "Council of Europe CEFR Descriptors"
[3]: https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4 "CEFR Companion Volume 2020"
[4]: https://rm.coe.int/cefr-companion-volume-with-new-descriptors-2018/1680787989 "CEFR Companion Volume with New Descriptors"
[5]: https://europass.europa.eu/system/files/2020-05/CEFR%20self-assessment%20grid%20EN.pdf "CEFR self-assessment grid"
