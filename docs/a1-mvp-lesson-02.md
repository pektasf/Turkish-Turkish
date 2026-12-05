# A1-2 MVP dersi: Ben ve çevrem

## Amaç ve kapsam

Bu ders, `a1Curriculum.ts` içindeki A1-2 “Ben ve çevrem” ünitesini uygulanabilir bir ders akışına çevirir. Öğrenci, basit kişisel bilgi sorularını anlar ve yanıtlar; hedef dil örnekleri şehirde yaşama ve bilinen bir dili söylemeye odaklanır. İsim isteğe bağlıdır. Köken/ülke bilgisi ancak öğrenci isterse eklenir. Gerçek adres, tam ad, iletişim bilgisi, doğum tarihi, kimlik numarası veya başka hassas bilgi istenmez.

A1/CEFR burada içerik tasarımına yardımcı olan bir düzey tanımıdır; sertifika, resmî müfredat onayı veya resmî CEFR değerlendirmesi iddiası değildir.

## Öğrenme hedefleri

Ders sonunda öğrenci:
- “Nerede yaşıyorsun?”, “Hangi dili biliyorsun?” ve isteğe bağlı “Adın ne?” sorularını tanır.
- “Ankara’da yaşıyorum.” ve “İngilizce biliyorum.” gibi kısa cevapları kurar; isim vermek istemezse “Bana Ada diyebilirsin” veya “Adımı paylaşmak istemiyorum” seçeneğini kullanır.
- Basit profil metninde şehir ve dil bilgisini bulur.
- `-im/-sin`, `-lı/-li`, `değil` ve temel soru sözcüklerini örneklerde fark eder; bu ekleri kapsamlı biçimde öğretme iddiasında bulunmaz.

## Akış ve yaklaşık süre (20 dakika)

1. **Hedefi seç (1 dk):** Kullanıcıya “Bu derste gerçek kişisel bilgi paylaşman gerekmez” uyarısı; hayali profil kartı seçeneği.
2. **Dinle ve fark et (3 dk):** `a1UnitMaterials["a1-2"].listeningText` üzerinden Ece’nin şehir ve dilini dinleme/yazılı transkript. Şehir ve dil sözcüklerini fark et.
3. **Kelime ve kalıp (4 dk):** Ülke, şehir, dil, milliyet ve form alanı sözcükleri; “Ben Ankara’da yaşıyorum / Sen nerede yaşıyorsun?” ve “Türkçe biliyorum / İngilizce biliyor musun?” örnekleri. Olumlu/olumsuz örnek: “Almanca bilmiyorum.” `-lı/-li` örneği yalnız tanıma düzeyinde (ör. “Berlinli”), üretimde zorunlu değil.
4. **Okuma (3 dk):** Mevcut okuma metni “Adı Ece. Ankara’da yaşıyor. Türkçe ve İngilizce biliyor.” Üç seçenekli anlama kontrolü `a1UnitReadingChecks["a1-2"]` verisini kullanır.
5. **Soru-cevap (4 dk):** Üç kısa soru: “Adın ne?” (pas geçilebilir), “Nerede yaşıyorsun?” ve “Hangi dili biliyorsun?” Her yanıttan sonra açıklayıcı, yargılamayan geri bildirim; tekrar deneme.
6. **Kısa üretim (3 dk):** Öğrenci gerçek bilgi yerine Ada/Ankara/İngilizce gibi hayali örneği seçebilir. Bir şehir ve bir dil cümlesi üretir; isim isteğe bağlıdır. Yazı yalnızca geçici tarayıcı belleğinde tutulur ve sayfadan çıkınca saklanmaz.
7. **Öz değerlendirme ve bitiriş (2 dk):** “Bir şehir ve bir dili söyleyebilirim” hedefini işaretle; başarı eşiği sağlanınca sunucuya yalnızca ders kimliği gönderilir.

## Güvenli örnekler ve veri minimizasyonu

Örnek profil: “Bana Ada diyebilirsin. Ankara’da yaşıyorum. İngilizce biliyorum.” “Ada” ve şehir/dil, öğretim amaçlı hayali örnektir. İsim alanı boş bırakılabilir. Üretim yanıtları, form değerleri ve konuşma tanıma çıktıları localStorage, sunucu, telemetri veya URL’ye yazılmaz. Kalıcı misafir ilerlemesi sadece son ders kimliği ve ziyaret edilmiş ders kimliklerinden oluşur; üye tamamlamasında sunucuya yalnız `lessonId` gönderilir.

## Kanıt ve değerlendirme

- Dinleme/okuma: doğru anlama sorusu (mevcut cevap Ece’nin bildiği diller).
- Kontrollü soru-cevap: üç istemden en az ikisine uygun kısa yanıt; isteğe bağlı ad sorusu atlanabilir.
- Üretim: şehirde yaşama ve bir dil bilgisi içeren en az iki kısa cümle (hazır hayali kartla tamamlanabilir).
- Can-do: öğrenci hedefi kendi değerlendirmesiyle işaretler.
- Tamamlanma eşiği: okuma kontrolü doğru + soru-cevapta 2/3 (ad sorusu pas geçilebilir) + şehir ve dil cümleleri mevcut + can-do onayı. Bu, biçimlendirici uygulama ölçümüdür; resmî yeterlik sınavı değildir.

Geri bildirim, yanlış cevapta doğru örneği ve yeniden deneme olanağını verir. Ders tekrar açılabilir; tekrar tamamlama kayıtları çoğaltılmaz.

## Mevcut veriye uyum ve teknik kabul

- Kimlik `a1-2`; rota, ders içeriği, okuma kontrolü ve yazma ölçütleri `a1Curriculum.ts` ve `lessonContent.ts` ile aynı kimlikte kalır.
- Başlık/amaç, A1-2 “Ben ve çevrem” hedefiyle örtüşür; süre 20 dk olarak rota görev şablonuyla uyumludur.
- A1 progress denominator’ı yalnız `a1Units.length` (12 ünite); üst seviye kilit/önizleme bu toplama katılmaz.
- Ders deep-link’i `/ogrenme?level=A1&unit=a1-2&lesson=a1-2`; geri/ileri ve refresh query state’i korur. Dersi açmak modal değildir.
- Local progress şeması yalnız `lastLessonId` ve `visitedLessonIds`; parse/write hataları güvenli biçimde ele alınır. Üye tamamlaması `lessonProgress.mine/complete` sözleşmesini değiştirmez. Server hata mesajı başarı gibi gösterilmez.
- Semantik ana içerik, görünür odak, başlık hiyerarşisi ve dar ekranda tam viewport kullanımına sahip olmalıdır.
