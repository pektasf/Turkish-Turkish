# A1 İçerik Kalite İncelemesi — İlk Tur

## Kapsam

Bu ilk turda 12 A1 ünitesinin hedef, beceri çıktısı, dinleme metni, okuma metni, okuma kontrolü, yazma ölçütü ve A1-1 referans ders bağlantısı incelendi. Otomatik kalite kapısı `client/src/data/a1Quality.test.ts` dosyasına eklendi.

## Tamamlanan kontroller

- A1 ünitesi sayısı 12 ve ünite numaraları 1–12 arasında kesintisiz.
- Her ünitede hedef, kelime alanı, dil bilgisi, dinleme, konuşma, okuma, yazma, görev ve değerlendirme alanları bulunuyor.
- Her ünitede dinleme/okuma metni, okuma sorusu, doğru cevap, çeldirici ve yazma ölçütü bulunuyor.
- Okuma kontrol soruları soru işaretiyle bitiyor; doğru cevap ve çeldirici birbirinden farklı.
- Yazma ölçütlerinde minimum eşleşme sayısı, anahtar kelime sayısını aşmıyor.
- A1-1 referans dersi `a1-tanisma` ile A1-1 rotasına bağlı.
- A1-1 içeriğinde “Memnun oldum” ve İspanya örneği; dinleme, okuma ve ölçme verileriyle uyumlu.
- A1-1 ders oynatıcısında yanlış cevap sonrası ipucu/tekrar, yazılı alternatif, konuşma görevi, can-do kontrolü ve tamamlanma koşulları bulunuyor.

## Kalan insan kontrolü

Bu rapor, yapısal ve metinler arası tutarlılık kontrolüdür; pedagojik uzman onayının yerine geçmez. Sonraki kalite turunda özellikle şu noktalar insan gözüyle okunmalıdır:

1. A1-1 yönergelerinin farklı ana dillere sahip başlangıç öğrencileri için açıklığı.
2. `speechSynthesis` seslerinin cihaz ve tarayıcıya göre değişebileceği; transkriptin her durumda görünür ve yeterli alternatif olması.
3. Her çeldiricinin A1 seviyesinde makul ama tek anlamlı biçimde yanlış olması.
4. Kültür notlarının genelleme yapmadan, kapsayıcı ve bağlama uygun kalması.
5. Yazma anahtar kelimelerinin eş anlamlı veya biçimsel olarak farklı ama doğru öğrenci cevaplarını gereksiz yere reddetmemesi.

## İkinci turda uygulanan düzeltme

İlk veri incelemesinde 5–12. ünitelerin yazma ölçütlerinin bazıları belirli örnek kelimelere fazla bağlıydı. Örneğin plan yazma görevinde yalnızca “pazartesi” veya “salı”, yol tarifinde yalnızca “sağ” veya “sol”, geçmiş anlatısında yalnızca “gittim” veya “okudum” aranması farklı ama doğru öğrenci cümlelerini gereksiz yere reddedebilirdi. Bu ölçütler, aynı öğrenme hedefini karşılayan gün, yer, yön, sağlık, geçmiş zaman ve gelecek planı varyantlarını kabul edecek biçimde genişletildi.

Bu değişiklik doğruluk standardını düşürmez; minimum eşleşme sayısı korunur, ancak değerlendirme artık tek bir örnek cümleye daha az bağımlıdır.

### Kullanıcı akışı smoke testi

Önizleme üzerinde ana sayfa, `/ogrenme` A1 rota görünümü ve mobil kütüphane düzeni kontrol edildi. A1-1 referans dersinin gerçek veri kimliği `a1-tanisma` olduğu doğrulandı. Oynatıcıda eski `a1-1` koşulu nedeniyle özel referans ders şablonu devreye girmiyordu; bu koşul ve misafir ilerleme kaydı `a1-tanisma` ile eşleştirildi. Doğru açılış akışı `/ogrenme?lesson=a1-tanisma` olarak doğrulandı; modalda dinleme/transkript, role-play, yazılı üretim, can-do ve mini test bölümleri görünür.

`/ogrenme/a1-tanisma` ise tanımlı bir sayfa rotası değildir ve 404 vermesi beklenen davranıştır; ders, kütüphane içinden veya sorgu parametresiyle açılır.

## Uzman incelemesi ve ilk revizyon paketi

12 ünite, aynı ölçüt setiyle uzman bakışıyla karşılaştırmalı olarak incelendi. Sentez kararı, içerik temalarının A1 için genel olarak kullanılabilir olduğunu; ancak görev-hedef-materyal-değerlendirme hizalaması, metne dayalı çeldiriciler ve yazma geçerliği düzeltilmeden A1’in “geçti” sayılmaması gerektiğini gösterdi.

İlk revizyon paketinde:

- Yazma kontrolü sabit anahtar kelime sayımından içerik alanı grupları, minimum cümle sayısı, minimum uzunluk ve doğal varyantları kabul eden bir değerlendirmeye dönüştürüldü.
- A1-1 yazma varyantları genişletildi; A1-2, A1-10 ve A1-11 için eksik yapılandırılmış ders kayıtları eklendi ve ünite bağlantıları kuruldu.
- A1-2’de alanlar ad/şehir/dil olarak netleştirildi ve anonim paylaşımın isteğe bağlı olduğu belirtildi.
- A1-3–A1-12 arasında önemli görev sayıları, sağlık/adres/zaman/alışveriş metinleri, aile ilişkisi bağlamı ve kültür notları daha açık ve kapsayıcı hale getirildi.
- Alışveriş toplamının hesaplanabilmesi için birim fiyatlar eklendi; aile, rutin, yol tarifi, sağlık ve geçmiş deneyim maddelerindeki belirgin çeldiriciler metne daha bağlı seçeneklerle değiştirildi.
- Eksik ders bağlantılarını koruyan regresyon testleri eklendi.

Bu paketten sonra `pnpm check`, 12 test ve production build başarılıdır. İlk paketten sonra açık kalan maddeler ikinci kalite turuna taşınmıştır.

## İkinci uzman revizyon paketi

İkinci turda kalan must-fix maddeleri kapatıldı:

- A1-3’te altı eylem; hedef, dinleme, konuşma, okuma, yazma, görev ve değerlendirmede aynı sayı ve sıra ölçütüyle hizalandı.
- A1-6’da belirtme hâli, ürün/miktar/birim fiyat/ara toplam ve bütçeyi aşmayan genel toplam tek görev zincirinde birleştirildi.
- A1-8’de iki hobi/tercih, neden ve kişiye/gruba etkinlik önerisi aynı açık görev ve rubrikte birleştirildi.
- A1-9’da ortak harita, Merkez durağı başlangıcı, Kurs hedefi ve üç yönlendirme adımı bütün materyallerde sabitlendi; yönlendirme kelime alanı genişletildi.
- A1-10’da belirti, vücut bölümü ve temel ihtiyaç üç ayrı cümle alanı olarak tanımlandı; yazma rubriği grupların ayrı cümlelerde bulunmasını zorunlu kılıyor.
- A1-11’de konuşma, yazma, görev ve değerlendirme tam dört geçmiş zaman cümlesiyle eşitlendi.
- A1-12’de 20 dakikalık final projesinin dört zorunlu bölümü, zaman kapsamı ve dinleme/okuma/konuşma/yazma kanıt rubriği açıklandı.
- Yazma eşleşmesi sözcük alt dizisi aramasından Türkçe sözcük/ifade sınırları ve gerektiğinde ayrı cümle kapsamı kontrolüne yükseltildi; yüzeysel kısa eşleşmeler azaltıldı.
- İkinci tur hizalamalarını koruyan regresyon testi eklendi.

İkinci tur sonunda `pnpm check`, `pnpm test` (3 dosya, 13 test) ve `pnpm build` başarılıdır. Build’de yalnızca mevcut bloklayıcı olmayan `type="module"` ve büyük JavaScript chunk uyarıları sürmektedir.

### Güncel geçiş kararı

Teknik, yapısal ve uzman içerik kapıları **GEÇER** durumundadır. A1-3, A1-6, A1-8, A1-9, A1-10, A1-11 ve A1-12 için açık must-fix maddeleri kapatılmış; yazma rubriği ve hizalama regresyonları test kapsamına alınmıştır. Bu karar içerik kalite kapısı içindir; proje yine de yayınlanmamış önizleme ortamında tutulmaktadır.
