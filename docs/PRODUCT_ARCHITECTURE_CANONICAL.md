# TÜRKÇE AKADEMİ — ANA ÜRÜN MİMARİSİ VE MODEL GÖREVLERİ

**Sürüm:** 2.0 — ürün ve uygulama mimarisi önerisi  
**Tarih:** 27 Aralık 2026  
**Depo:** [pektasf/Turkish-Turkish](https://github.com/pektasf/Turkish-Turkish)  
**Durum:** Uygulamaya esas alınacak tasarım; bu belge bir tamamlanmış satış veya canlı hizmet beyanı değildir.

Bu belge, önceki araştırmayı ve yol haritasını yeni ürün kararıyla birleştirir. Önceki planın öğretmenli küçük grup kohortunu ana gelir olarak görmesi yerine, bu tasarım ana ürünü öğretmenden bağımsız akademi aboneliği olarak kurar. Öğretmen hizmeti, aynı hesabın üzerinde çalışan ek bir üründür. Yeni varsayımlar ve yayın kapıları aşağıda açıkça tanımlanır.

## 1. Ürün kararı

**Türkçe Akademi, yabancıların kendi başına Türkçe öğrendiği, akranlarıyla düzenli olarak kullandığı ve dilerlerse bir öğretmenden bireysel destek alabildiği dijital bir akademidir.**

Öğrenci tek hesap açar. Akademi, öğrenme geçmişi, topluluk, konuşma kulüpleri ve özel dersler aynı sistemde çalışır. Öğrenci öğretmen desteği almadığında da dersleri tamamlayabilmeli, ilerleyebilmeli ve neden bir sonraki çalışmayı yaptığını anlayabilmelidir. Kurucunun her öğrenciyle bizzat ilgilenmesi aboneliğin sürdürülebilirlik koşulu değildir.

İlk hedef kullanıcılar Türk partneri/aile çevresi bulunan, Türkiye'de yaşayan veya günlük yaşamda Türkçeye ihtiyaç duyan yetişkinlerdir. İngilizce rehberlik ve Türkçe hedef dil kullanılır. A1–C1 uzun vadeli hedef aralığıdır; ilk satış önceliği yayın kalitesi doğrulanmış A1 deneyimidir. İleri seviyelerdeki küçük alıştırmalar tam seviye kursu gibi satılmaz. Öğretmenli hizmetin fiyatı, süre ve kapasitesi gerçek verilerle belirlenir.

**Ürün döngüsü:** Ücretsiz ilk başarı → hesabı oluştur → kişisel rota → öğren ve tekrarla → arkadaşlarla uygula → bir sonraki hedef → ücretli abonelik veya gerektiğinde isteğe bağlı öğretmen desteği.

## 2. İlk ürünün paketleri

Paketler, hak ve süre ilişkisi olarak tanımlanır; henüz tutar belirlenmemiştir. İsimler çalışmaya esas geçici adlardır.

| Özellik | Free | Academy Plus | Private Coaching |
|---|---|---|---|
| Kısa seviye yönlendirmesi, örnekler ve seçilmiş başlangıç dersleri | Evet | Evet | Evet |
| Hesap ve temel kişisel ilerleme | Evet | Evet | Evet |
| Yayınlanmış tam kurs rotaları | Sınırlı | Evet | Paket süresince dahil edilmesi önerilir |
| Ders içi açıklama, alıştırma ve geri bildirim | Açık içerikte | Tam yayın kapsamı | Tam yayın kapsamı |
| Kelime tekrar kuyruğu / kişisel öğrenme önerisi | Başlangıç | Tam | Tam |
| Topluluk | Kontrollü başlangıç alanı | Seviye grupları ve pratik | Aynı topluluk |
| Akran konuşma kulüpleri | Belirlenmiş açık etkinlikler | Plan koşullarına göre | Plan koşullarına göre |
| Öğretmen çalışma planı, ödev ve özel geri bildirim | Hayır | Ek hizmet | Atamaya bağlı |
| Birebir ders | Talep formu | Ek hizmet | Satın alınmış seans hakkı |
| Öğretmenli konuşma kulübü | Açık örnek etkinlik olabilir | Ayrı bilet veya tanımlı kredi | Açıkça tanımlanan hak |

Kararlar: (1) Tek ana ücretli abonelik ilk sürüm için yeterli. (2) Özel ders paketinin süresince Academy Plus erişiminin dahil edilmesi önerilir; öğrenci aynı hak için iki kez ücretlendirilmez. (3) Tekil ücretli kurs, tema paketi ve öğretmenli kulüp bileti ileride ek satış olabilir; ilk lansmanda karmaşık paket matrisi gerekmez. (4) Ücretsiz başlangıç işlevsel bir öğrenme deneyimi sağlar. Ücretsiz kapsamı ve fiyat testi pilotta kesinleşir. (5) Üyelik bitince hesap, geçmiş, alınmış geri bildirimler ve kişinin kendi verilerine erişim devam eder; ücretli içerik ve üyelik hakları sona erer. Ayrı satın alınan özel ders hakları kendi sözleşmesi ve geçerlilik süresine tabidir.

## 3. Sistem bileşenleri ve sınırlar

```mermaid
flowchart TD
    P["Tanıtım ve ücretsiz deneme"] --> A["Tek kullanıcı hesabı"]
    A --> L["Öğrenme motoru"]
    A --> C["Öğrenme topluluğu"]
    A --> T["Özel ders çalışma alanı"]
    C --> K["Konuşma kulüpleri"]
    L --> D["Öğrenci paneli ve gelişim dosyası"]
    T --> D
    K --> D
    B["Üyelik ve erişim hakları"] --> L
    B --> C
    B --> K
    B --> T
    O["Kurucu ve operasyon paneli"] --> B
    O --> L
    O --> C
    O --> T
```

| Modül | Sorumluluk | Sorumlu olmadığı alan |
|---|---|---|
| Public / onboarding | Keşif, hedef, seviye kontrolü, ücretsiz ilk başarı, kayıt | Ücretli erişim verme |
| Identity & access | Hesap, rol, yetki, atama, oturum ve hak kontrolü | Ders değerlendirmesi |
| Content & learning | Müfredat, ders sürümü, görev, değerlendirme, ilerleme, tekrar | Tahsilat ve rezervasyon |
| Community | Gruplar, paylaşımlar, soru-cevap, akran desteği, raporlar | Özel öğrenci dosyası |
| Clubs | Program, konu paketi, host, katılım, kapasite, etkinlik sonrası pratik | Genel mesajlaşma / özel ders takibi |
| Teaching | Öğrenci ataması, hedef, ödev, teslim, geri bildirim, ders geçmişi | Tüm öğrencilere erişim |
| Commerce | Ürün, ödeme, abonelik, yetki, seans hakkı, iptal/iade | Öğrenme puanı verme |
| Operations | Yayın kontrolü, destek, moderasyon, yönetim ve raporlar | Yetkisiz öğrenci verisine erişim |

## 4. Kullanıcı rolleri ve erişim modeli

Tek kullanıcı hesabının birden fazla rol veya kapsamlı yetkisi olabilir. **Rol, ticari plan ve kaynak ataması farklı kavramlardır.** Academy Plus bir rol değildir; ürün erişim hakkıdır. Öğretmen olmak başka öğrencilerin özel verilerine otomatik erişim sağlamaz. Kurucu, sahip ve öğretmen işlevlerini ayrı yetkilerle aynı hesapta kullanabilir.

| Rol | Yetki kapsamı |
|---|---|
| Ziyaretçi | Kamuya açık içerik, misafir örnek ders, ön değerlendirme |
| Öğrenci | Kendi profil ve öğrenme kayıtları, hakkı bulunan ders ve gruplar |
| Akran host | Onaylı olduğu etkinliği yürütme; süre/sıra/konu yönetimi |
| Öğretmen | Yalnız aktif ve onaylanmış atamalarına ilişkin gerekli eğitim verisi; ödev ve geri bildirim |
| Moderatör | Atandığı grup içeriği, rapor ve karar; öğrenci özel ders dosyası hariç |
| İçerik editörü | Ders içeriği hazırlama, düzenleme ve inceleme; kişisel öğrenci verisi hariç |
| Destek | Vakaya göre gerekli, sınırlı hesabı görme ve yardım etme |
| Kurucu / yönetici | Ürün, erişim onayları, içerik yayınlama, operasyon ve finansal özetler; hassas veri erişimi amaçla sınırlı |

Öğretmen ataması: öğretmen/yönetici öğrenciye davet verir → öğrenci kabul eder ve paylaşım kapsamını görür → atama etkinleşir → öğretmen gerekli eğitim verisini okur ve görev verir → atama bittiğinde yeni erişim kesilir, öğrenci kendi geçmişine erişir. Yönetici atamaları, yetkiler ve ayrıcalıklı veri okuma/işlemler denetim kaydına alınır. Öğrenci özel mesajı veya kaydı yalnızca gerekli açık paylaşım ve erişim kuralı kapsamında açılır.

## 5. Uçtan uca öğrenci deneyimi

### 5.1 Ziyaretçi ve ilk başarı

1. Ana sayfada gerçek hayat Türkçesi vaadi ve ücretsiz deneme eylemi görünür.
2. Ziyaretçi hedef seçer: aile/partner, günlük yaşam, seyahat, iş, kültür veya başka hedef. İsteğe bağlı kısa seviye yönlendirmesi alır.
3. Kayıt zorunlu olmadan örnek ders yapar ve bir başarının sonucunu görür.
4. Hesap açarsa misafir ilerlemesi güvenli şekilde birleştirilir. Seviye sonucu öneridir; kişi seçebilir, öğretmenli doğrulama varsa ayrıca gösterilir.
5. Öğrenci panelinde bugünkü öneri, kaldığı ders, tekrar kuyruğu ve ilgili topluluk görevi görünür.
6. Ücretsiz sınırda ilgili Plus içeriği, kapsamı ve erişim koşulları anlatılır. Aktif olmayan ödeme hizmeti için satın alma düğmesi gösterilmez; ilgi/davet akışı kullanılır.

### 5.2 Düzenli öğrenme

Öğrenci bugün hazırlanmış bir ders veya kısa tekrar seçer. Öğrendiklerini anlamlı bir iletişim görevinde kullanır. Ders sonrasında sistem tamamlanma, hatalı örüntüler, tekrar tarihi ve sonraki öneriyi üretir. Öğrenci grupta o haftaki konuya yönelik bir soru veya gönüllü üretim paylaşabilir; kulüp isterse pratik fırsatıdır. Her gün aynı kişiyle veya öğretmenle görüşmek zorunda değildir.

### 5.3 Birebir ders öğrencisi

Öğrenci var olan hesabıyla daveti kabul eder. Öğretmen, öğrenme hedefini ve ilgili mevcut ilerlemeyi görüp plan oluşturur. Ders öncesi hazırlık görevi, canlı ders, ders sonrası notlar, ödev ve bir sonraki görev arasında zincir kurulur. Öğrenci aynı panelinden hem bağımsız derslerine hem tanımlı öğretmen görevlerine ulaşır. Öğretmen, yetkili öğrencileri arasında geçiş yapabilir, her biri için gelişim geçmişini görebilir. Özel ders hakları öğrenme tamamlanma durumundan ayrı takip edilir.

## 6. Öğretmensiz öğrenme motoru

Öğretim modeli iletişimsel ve görev temelli olmalıdır; CEFR seviyeleri hedefleri düzenlemek için kullanılır. Dersin başarısı, sadece video izlenmesi veya sayfada kalınması üzerinden belirlenmez.

Her öğrenme birimi aşağıdaki şablondan üretilir:

| Adım | Öğrenci deneyimi | Sistem davranışı |
|---|---|---|
| 1. Hedef ve bağlam | Bugün yapabileceğim somut iletişim işi | Seviye ve ön koşula uygun hedef |
| 2. Girdi | Gerçek hayat diyaloğu, okuma veya dinleme | Anlaşılır İngilizce açıklama, Türkçe örnek ve transkript |
| 3. Dil keşfi | Anahtar kelime, kalıp ve sınırlı gramer | Model örnekler, anlam farkı ve kullanım notu |
| 4. Kontrollü pratik | Eşleştirme, boşluk, anlam seçimi, sıralama | Doğru/yanlış nedeni, ipucu ve tekrar hakkı |
| 5. Üretim | Konuşma veya yazma görevi | Örnek, ölçüt ve açık geri bildirim sınırı |
| 6. Gözden geçirme | Ne yapabildiğimi ve eksik kalan kısmı fark etme | Sonuç, tekrar kuyruğu ve sonraki ders önerisi |
| 7. Sosyal bağlantı | İsteğe bağlı eşli görev, haftanın konusu veya kulüp | Öğrenme seviyesine uygun pratik önerisi |

**Rota kuralları:** A1'e başlamak yalnız bir varsayılan. Daha ileri seviye öğrencisi yeterli başlangıç bilgisi ve yayınlanmış içerik varsa bulunduğu seviyeden ilerleyebilmeli. Ön koşullar seviyeler arasında global bir kilit değil, dersler arasındaki pedagojik ilişkiler olarak tanımlanmalıdır. A1 dışındaki seviyeler yayınlanmamışsa kullanıcı doğru biçimde bilgilendirilir; eksik kursu açılmış gibi gösterme.

İlerleme, sürümlenmiş ders ve etkinlik kimliğine bağlıdır. Otomatik işaretlenebilir etkinliklerde sunucu doğrulama yapar; istemciden gelen `lessonId` tek başına yeterli öğrenme kanıtı değildir. Öz değerlendirme, makine geri bildirimi ve öğretmen değerlendirmesi türleri farklı kaydedilir. Kelime tekrarları ve beceri alıştırmaları ayrı etkinlik olarak görülebilir; öğrenci paneline ortak bir ilerleme görünümü sunulur. Mevcut `lessonProgress` ve `learnerProgress` veri yapılarının görevlerini netleştir ve çifte/çelişkili ilerleme yazmayı kaldır.

**Yapay zekâ:** MVP, doğru cevap bankaları, açıklamalar, ipuçları ve rubriklerle model çağrısı olmadan çalışır. Daha sonra yazı analizi, metin temelli rol pratiği veya telaffuz için ayrı, isteğe bağlı otomatik destek eklenebilir. Modelin verdiği açık uçlu geri bildirim kesin seviye/sertifika olarak kullanılmaz. Yapay zekâya gönderilen öğrenci verisi asgari tutulur, kullanıcıya kapsamı açıkça belirtilir; maliyet, hata ve gecikme ölçülür. Aşağıdaki geliştirme modellerini öğrencinin her etkinliğine bağlama zorunluluğu yoktur.

## 7. Topluluk ve konuşma kulüpleri

### Topluluk MVP

- Genel başlangıç grubu, A1/A2 başlangıç seviyesi grubu ve haftanın pratik konusu. Yeni gruplar kullanıcı yoğunluğuna göre oluşturulur; ilk günden boş onlarca kanal açılmaz.
- Öğrenci soru, kısa metin veya öğrenme başarısı paylaşır; yorum ve yararlı yanıtlarla birbirine destek olur. Öğretmen yanıtı açıkça doğrulanmış öğretmen olarak etiketlenebilir. Başlangıçta özel mesajlaşma, dosya paylaşımı ve herkese açık kullanıcı arama kapsam dışıdır.
- Moderatör kapsamı, rapor nedenleri, engelleme, içerik gizleme, raporu kapatma, itiraz/destek ve audit kaydı. İlk pilot davetlidir; operasyon sorumlusu belirlenmeden açık sosyal ağ etkinleştirilmez. Sabit başlangıç istemleri ve haftalık görevler, az üyeli grubun da işe yarar olmasını sağlar; sahte öğrenci/paylaşım/sosyal kanıt üretme.

### Akran kulüpleri

Üyeler hazır konu paketiyle seviye uyumlu bir etkinlikte buluşur. İlk sürümde yönetici/onaylı host tarafından oluşturulan buluşmalar ve gerektiğinde harici video toplantı bağlantısı kullanılır; toplantı sağlayıcısı kesinleştirilmemiştir. Üyelere serbest oda açma izni, kullanım ve moderasyon verisinden sonra ele alınır.

Kulüp kartı: seviye, tema, yerel saat dilimine dönüştürülmüş tarih/saat, süre, host, kontenjan, gereken erişim hakkı, hazırlık materyalleri ve iptal koşulu. Katılım adımları: keşfet → uygunluğu doğrula → yer ayır → hazırlık kartı → oturuma katıl → öz değerlendirme ve bir sonraki çalışma. Kontenjan sunucuda eş zamanlı rezervasyonlara dayanıklı doğrulanır; bekleme/iptal ve toplantı bağlantısı yalnız yetkililere açılır. Akran host öğretmen gibi yeterlik belgesi veya resmî değerlendirme vermez.

### Öğretmenli kulüpler

Farklı ürün türüdür: öğretmen veya belirlenmiş uzman host; kontenjan, tema, süre, öğretmen zamanı, ücret/kredi ve iptal koşulları açık. Kurucu isterse etkinlik düzenler, yoksa bağımsız abonelik çalışmaya devam eder. Fiyat ve sıklık pilotun katılımı, öğretmen kapasitesi ve operasyon maliyetiyle belirlenir.

## 8. Öğretmen çalışma alanı ve içerik stüdyosu

| Ekran | İşlev |
|---|---|
| Öğrencilerim | Etkin atamalar, seviye/amaç, son aktivite, yaklaşan ders ve tamamlanmamış ödev |
| Öğrenci dosyası | İlerleme, öğrencinin yetkili olarak paylaştığı üretim, test sonuçları, ortak öğrenme hedefi |
| Plan ve görev | Mevcut derslerden atama veya sınırlı özel metin görevi; hedef tarih; öğrenciye açıklama |
| Teslim ve geri bildirim | Teslim sürümü, ölçüt, geri bildirim, tekrar çalışma önerisi |
| Ders geçmişi | Seans özeti, işlenen konu, sonraki adım ve öğrencinin görebileceği not |
| Takvim ve haklar | Kullanılabilir seans, rezerve/tamamlanan/iptal edilen seans ve kalan hak |
| İçerik stüdyosu | Kurs, ünite, ders, kelime, diyalog, özgün/sahip olunan ses, etkinlik, açıklama, yayın sırası |

İçerik stüdyosunda taslak → incelemede → yayımlandı → emekli durumları bulunur. Yayın kuralı içerik türü, seviye/ön koşul, ücretsiz/ücretli statüsü, sürüm ve öğretim hedefini denetler. Kurucu kod düzenlemeden içerik güncelleyebilir. Henüz pedagojik incelemeden geçmeyen materyal yayınlanmaz; mevcut A1 içeriği de incelemeye alınır. Ses kullanımı için otomatik tarayıcı konuşması, kaydedilmiş ses ve transkript ayrı etiketlenir.

## 9. Hedef bilgi mimarisi ve UI/UX

Misafir, öğrenci ve çalışan alanları ayrı navigasyon kabuğuna sahiptir; marka, tasarım tokenları ve erişilebilir bileşenler ortaktır. Türkçe öğrenen yabancı için İngilizce arayüz varsayılanı; Türkçe örnek ve yönergeler gerektiğinde çift dilli. Yönetim/öğretmen alanı Türkçe olabilir. Mevcut URL'leri koru veya geçiş yönlendirmesi sağla; aşağıdaki yeni rotalar hedef sözleşmedir.

| Alan | Sayfalar ve hedef geçişler |
|---|---|
| Kamuya açık | `/` ana sayfa; `/dersler` kurslar; `/mufredat`; `/seviye-testi`; `/notlar`; `/uyelik`; `/topluluk` tanıtım; `/soru-cevap`; yeni `/ozel-ders` hizmet ve talep; yeni güven/yasal/destek sayfaları |
| Hesap ve öğrenme | `/ogrenci-paneli` bugün; `/ogrenme` kişisel rota ve ders oynatıcı; yeni `/tekrar` kuyruğu; `/yazma`, `/konusma`; `/profil` tercih ve veri; yeni `/hesap/uyelik` hak ve abonelik durumu |
| Topluluk ve kulüpler | `/topluluk` üye görünümü; yeni `/topluluk/grup/:id`; yeni `/kulupler`, `/kulupler/:id`; yeni `/etkinliklerim`; yetkili için `/moderasyon` |
| Özel ders öğrencisi | Yeni `/derslerim` görev, yaklaşan seans, geri bildirim ve geçmiş; `/derslerim/odev/:id` |
| Öğretmen | Yeni `/ogretmen` genel görünüm; `/ogretmen/ogrenciler`, `/ogretmen/ogrenci/:id`; görev, teslim ve seans alanları |
| Operasyon | `/yonetim` genel iş sağlığı; yeni içerik, kullanıcı/rol/atama, ürün/hak, kulüp, moderasyon, rapor ve destek alanları; ekranlar yetkiye göre görünür |

Öğrenci paneli ana navigasyonu: Learn / Review / Community / Clubs / My learning; profil ve aktif özel ders işlevi hesap alanında erişilebilir. Tek birincil eylem ve net hata, boş veri, yükleniyor ve tamamlandı durumları. Mobilde ana eylemler kolay erişilebilir; uzun içerik bölümlenir, klavye odağı görünür, yazı/kontrast/hareket tercihleri desteklenir. Ana sayfada fiyatı ve sosyal kanıtı uydurma; hazır olmayan hizmetleri pilot/talep biçiminde göster.

## 10. Teknik hedef mimari

Mevcut React/Vite istemcisi, Express/tRPC sunucusu, Drizzle/MySQL veri modeli korunur. İlk aşama için modüler monolit bir uygulama yeterlidir. Mevcut kodu farklı framework veya veritabanına topluca taşımak varsayılan görev değildir. Kimlik sağlayıcı bugün Manus platform bağımlılığı taşır; kalıcı barındırma/kimlik kurulumu ayrıca doğrulanmalıdır.

```mermaid
flowchart TD
    U["Tarayıcı: public, öğrenci, öğretmen, yönetim"] --> API["Express + tRPC / API sınırı"]
    API --> AC["Oturum, rol, hak ve kaynak yetkisi"]
    AC --> MOD["Alan modülleri: öğrenme, topluluk, kulüp, öğretim, ticaret"]
    MOD --> DB["MySQL + Drizzle migrations"]
    MOD --> ST["Özel/CMS dosyaları ve medya"]
    MOD --> EXT["Ödeme, toplantı, bildirim adaptörleri"]
```

Alan servislerini ortak sözleşmelere göre ayır: kimlik ve politika; içerik ve öğrenme; topluluk; kulüp; öğretmen; ticaret; operasyon. Router, giriş doğrulaması ve yetki kontrolünden sonra servis işlemlerini çağırır; karmaşık kurallar dağınık istemci kodunda tutulmaz. Uygulama ile ödeme veya toplantı sağlayıcısı arasındaki ilişkiler adaptörler üzerinden yürütülür. Ücretli içerikler sadece React'te gizlenmez; yayınlanmış paid lesson içeriği sunucu yetkili okumasından veya uygun yetkili dosya erişiminden gelir. Bugün istemci paketine gömülü içerik ücretli erişim için tek başına uygun değildir.

### 10.1 Veri modeli ve hedef ilişkiler

| Veri alanı | Mevcut temel ve hedef |
|---|---|
| `users`, `profiles` | Var. Tek hesap, profil tercihleri; tekil `users.role` yerine/yanına kapsamlı rol üyelikleri ve yetki atamaları tasarlanır |
| `learningCatalog`, `a1Curriculum`, `lessonContent` | Kod içi katalog mevcut; kurs/ünite/ders/etkinlik kimliği, içerik sürümü ve yayın statüsü olan kalıcı katalog önerilir |
| `lessonProgress`, `learnerProgress`, `skillEvidence`, `learningEvents` | Var. Veri sahipliği korunarak ortak tamamlama/kanıt/tekrar sözleşmesi; öğretmen ve otomatik kanıtı ayrı türler |
| `classMemberships`, `classChannels`, `classPosts`, `classComments`, rapor/engel tabloları | Var. Grup türü, görünürlük, üyelik/onay, host ve moderatör kapsamları; kullanıcıların özel verisini gruba taşımama |
| `teacherAssignments`, `teacherFeedback`, `teacherTaskAssignments`, audit | Var. Öğrenci davet/kabul/sonlandırma, görev teslimi, öğrenci geri bildirim okuması, seans notları ve görev durumları eklenmeli |
| `liveLessons`, `liveLessonBookings` | Var. Akran/öğretmenli etkinlik türleri, host yetkisi, kapasite, bekleme, yoklama ve iptal; özel ders hakkıyla ilişki |
| `academyPlans`, `userEntitlements`, `paymentTransactions`, `paymentWebhookEvents` | Var. Plan sürümü, erişim kapsamı, ödeme siparişi, güvenilir webhook, yetki geçerliliği, iptal/iade ve seans defteri |
| İçerik varlıkları, izinler ve görev teslimleri | Yeni. Kataloğun yönetimi, medya yetkisi, teslim geçmişi ve denetim kayıtları |

Bu tablo kesin fiziksel şema değildir. Astra uygulamadan önce mevcut migration ve veri ilişkilerini inceleyerek bir şema farkı/ADR hazırlamalı; çalışan veriyi koruyan migration tasarlamalı. Belirsiz veya kullanılmayan tabloları doğrudan kaldırmamalı. Bir kullanıcının rolü ile ticari ürünü bir alana sıkıştırılmamalı.

### 10.2 Yetki ve ticaret kuralları

- Başarılı ödeme yönlendirmesi tek başına erişim vermez. Doğrulanan sağlayıcı olayı, idempotent işlem ve sunucu kaynaklı hak kaydı gerekir. Plan süresi ve durumuyla tüm ücretli okuma/yazma işlemleri denetlenir.
- İptal, süresi dolma, ödeme başarısızlığı ve iade ayrı durumları oluşturur. İkinci kez işlenen webhook, çift erişim/seans oluşturmamalıdır. Rezervasyon hakkı ve kontenjan aynı tutarlı işlemde güncellenir.
- Erişim kararları `user + action + resource + entitlement/assignment + state` kapsamıyla sunucuda alınır. Öğrenci başka öğrencinin kayıtlarına, öğretmen atanmamış öğrenciye, moderatör kendi alanı dışındaki rapora erişemez. Rapor/engel kontrolleri liste ve detay için de geçerlidir.
- Sırlar ve ödeme/meeting kimlik bilgileri sunucuda; istemciye yalnız gerekli bilgiler. Üretimden ayrı geliştirme ve staging, yedekleme/geri yükleme, hata/olay kaydı. Veri silme ve dışa aktarma dahil hesap akışlarını yapılandırılmış backend ile doğrula. Hukuki metin ve saklama koşullarını gerçek işletme ve sağlayıcı şartlarıyla tamamla.

## 11. Mevcut koddan hedefe geçiş

İncelenen GitHub `main` commit'i `98bc3056321799c95d38c297c65508dd65c2dd34`, 14 rota içeriyor. Yerel geliştirme kaynakları bu commit'i aşıyor: moderasyon ekranı dahil 15 rota ve öğrenci/ön yüz geliştirmeleri var. Yerel klasör bir ZIP'ten çıkarılmış ve `.git` yok. Değişikliklerin tamamı GitHub'da varsayılmamalı. Uygulama başlamadan çalışma sürümünü ve farkları doğrula; yerel geliştirmeleri kaybetmeden Git geçmişiyle ilişkilendir. Bu belge hazırlanırken kaynak kodu, GitHub ve ZIP değiştirilmedi.

| Alan | Kanıtlanan kod / mevcut boşluk | Öncelikli karar |
|---|---|---|
| Landing ve ücretsiz erişim | İngilizce ön yüz yerelde; örnek ders ve talep formu | Ürün vaadini bağımsız öğrenme modeline hizala |
| Müfredat | A1 12 ünitelik ders deneyimi; üst seviyelerde sınırlı içerik; A1 bitmeden üst seviyeyi kilitleyen kural | Yayın durumu ve seviye yönlendirmesi; A1 pedagojik kalite |
| Öğrenci | Dashboard, ilerleme API'leri; pratik kayıtları kısmen yerel | Tek ilerleme kaynağı, kalıcı tekrar ve gerçek hesap akışı |
| Topluluk | Üyelik ve görünürlük politikaları, post/yorum API'leri; yerelde üye ekranı ve moderasyon | Kontrollü pilot, host/atama ve üye operasyonu |
| Kulüp | Canlı ders ve rezervasyon tabloları; takvim, kapasite/katılım akışı eksik | Etkinlik modülünü ayrı kur |
| Öğretmen | Atanmış öğrenci okuma ve feedback API'leri; öğretmen ekranı ve görev akışı eksik | Davet + öğretmen/öğrenci çalışma alanı |
| Ticaret | Plan, entitlement ve webhook kayıt temeli; checkout/yenileme yok | Önce sunucu erişim politikası, sonra gerçek sağlayıcı |
| İçerik | Statik kaynak içi dersler | Sürümlü yayın/CMS, ücretli içerikte server-side erişim |

## 12. Uygulama aşamaları ve kabul kapıları

İlk üç araştırma aşamasının raporları mevcut. Yeni ürün yönünde aşağıdaki uygulama sırası kullanılır; her görev başında gerçek durum yeniden kontrol edilir. Aşamalar takvim taahhüdü değildir. Çıktıyı, bağımlılığı ve kabul kanıtını ayrı tut.

| Aşama | Teslimat | Kabul ölçütü | Sorumlu model |
|---|---|---|---|
| 00 — kaynak sabitleme | GitHub/yerel fark, gerçek rota/API/schema envanteri, karar kayıtları, baseline | Çalışma SHA'sı ve korunacak yerel değişiklikler tespit edilmiş; kod yazmadan risk listesi | Astra High |
| 01 — ürün ve UX sözleşmesi | Landing→deneme→hesap, paket/hak tanımları, rol matrisi, hedef site haritası | Tüm sayfaların kullanıcı amacı/eylemi, boş/hata/kilit durumları belirli | Astra High, Terra Medium görsel inceleme |
| 02 — kimlik ve öğrenme çekirdeği | Auth/staging, tek öğrenme ilerlemesi ve tekrar, seviye yönlendirmesi, örnek ders, dashboard | Misafir → hesap → ilerleme aktarımı; iki hesabın verileri ayrılmış; A1/B1 yönlendirme pedagojik koşullara uygun | Astra High mimari; Sol Medium/High uygulama |
| 03 — içerik kalitesi ve stüdyo | A1 yayın kapısı, açıklamalar ve etkinlikler, yayın/sürüm, içerik düzenleme | Her yayımlanmış ders hedef, örnek, pratik, açıklama ve üretim içerir; editör incelemesi; taslak içerik açılmaz | Astra High yöntem; Sol Medium geliştirme; Luna Low içerik biçim işleri |
| 04 — akran topluluğu | Grup üyeliği, haftalık görev, post/yorum, rapor/engel, davet ve moderasyon | Üye yalnız kendi alanına erişir; rapor/engelleme işlevsel; anonim/boş durum ve audit | Sol High; Astra High inceleme |
| 05 — konuşma kulüpleri | Etkinlik, konu kartı, host, saat/kontenjan, rezervasyon/iptal, katılım | İki eş zamanlı istek kapasiteyi aşamaz; yetkisiz bağlantıya erişemez; duyuru ve takip bilgisi doğru | Astra High kritik veri akışları; Sol Medium ekranlar; Terra Medium akış kontrolü |
| 06 — öğretmen çalışma alanı | Davet/atama, öğrencilerim, hedef ve ödev, teslim/geri bildirim, seans geçmişi | Öğretmen yalnız aktif atamayı okur/yazar; öğrenci kendi ödev/feedback'i görür; atama sona erdiğinde öğretmen erişimi kesilir | Sol High; Astra High yetki incelemesi |
| 07 — üyelik ve satış | Hak politikası, plan, checkout, doğrulanmış webhook, süre/iptal/iade, seans defteri | Test ortamında başarılı/başarısız/çift/gecikmiş olaylar ve iade/sona erme; korumalı içeriğe sunucu yetkisi | Astra High/Extra High; Sol High implementasyon |
| 08 — kalite ve pilot | Mobil/masaüstü, klavye, performans, uçtan uca kabul, küçük gerçek grup | Gerçek kullanıcılar ilk dersi bitirir, ilerleme kaydedilir, kontrollü topluluk ve kulüp işleyişi görülür; hata/geri bildirim ölçülür | Terra Medium görsel; Sol High düzeltme; Astra High release review |
| 09 — büyüme | A2/B1 ardından diğer seviyeler; fiyat ve tema doğrulaması; otomasyon | Kullanım/talep ve operasyon kapasitesi genişlemeyi destekler; her seviye kendi yayın kriterini geçer | Sol ve Luna rutin; Astra kritik karar |

Kurucu için ilk pilot hedefi 10–20 kişilik küçük davetli grup hipoteziyle başlamak olabilir. Pilot başlamadan ana A1 akışının yeterli kalitesi, kimlik/ilerleme, moderasyon ve gerçek operasyon sahibi sağlanır. Ödeme sağlayıcısı ve gerçek işletme koşulları hazır olmadan otomatik tahsilat etkinleştirilmez.

## 13. Model görev dağılımı — geliştirme ekibi

Model rolleri, uygulamanın içinde çalışan bir yapay zekâ zorunluluğu değil, projeyi inşa etme iş bölümüdür. Öneri 27 Aralık 2026 itibarıyla OpenAI'nin [model seçimi rehberi](https://developers.openai.com/api/docs/guides/model-selection) doğrultusundadır: Astra karmaşık mühendislik/araştırma/tasarım, Sol çoğu uygulama geliştirme ve belge çalışması, Terra görsel değerlendirme ve bilgisayar kullanımı, Luna küçük ve tekrarlanabilir işler için uygundur. Bu proje üzerinde ölçülmüş karşılaştırmalı benchmark yoktur. Model seçenekleri ve reasoning düzeyleri kullanılan ürün/model seçicisine göre değişebilir.

| Model ve önerilen ayar | Ekip rolü | Görevler | Çıktı |
|---|---|---|---|
| **GPT-6.3 Astra · High** | Baş ürün ve teknik mimar | Ürün stratejisi, mimari/ADR, pedagojik sistem, veri modeli ve yetkilendirme, çok servisli hata teşhisi, üyelik/ödeme güvenliği, kompleks UI tasarımı | Karar kaydı, çözüm ve kabul ölçütleri; kritik değişiklik incelemesi |
| **GPT-6.3 Astra · Extra High (xhigh, varsa)** | Kritik ikinci inceleme | Zor mimari çelişkiler, ödeme idempotency, veri erişim hataları, kapsamlı son kabul | Bulgular, kanıt ve yayın kararı önerisi |
| **GPT-6.2 Sol · Medium** | Ana geliştirici ve teknik yürütücü | Mevcut kodda kapsamı belli ekranlar, form/route/API bağlantıları, modül geliştirme, dokümantasyon, rutin refactor | Küçük incelenebilir değişiklik ve doğrulama |
| **GPT-6.2 Sol · High** | Karmaşık uygulama ve entegrasyon | Öğrenci ilerleme, öğretmen uygulaması, rezervasyon, hata/boş durumları, migration uygulaması, uçtan uca akışlar | Çalışan özellik ve test/kanıt raporu |
| **GPT-6.1 Terra · Medium** | UX ve görsel kalite kontrol | Masaüstü/mobil tarayıcı inceleme, bilgi hiyerarşisi, tıklama akışları, focus, taşma, screenshots; küçük düzeltme | Ekran başına gözlem, yeniden üretme adımı, öncelik |
| **GPT-6 Luna · Low/Light** | İçerik ve operasyon yardımcısı | Biçimlendirme, sözlük/etkinlik metadata, link/rota envanteri, çeviri taslağı, tekrar eden veri düzenleme ve rapor özeti | Şablona uygun küçük çıktı; içerik doğrulaması ayrı |

**Çalışma stratejisi:** Astra ile tasarımın kritik kararlarını kapat; Sol ile işlerin büyük kısmını uygula; Terra ile gerçek ekranları kontrol et; Luna'yı sayısı çok ama kapsamı dar işlerde kullan. Astra'yı her piksel düzeltmesi, metin biçimi ve küçük liste işinde çalıştırma. Sol takıldığında veya mevcut sözleşmeler birbirini ihlal ettiğinde Astra'ya yükselt. Araştırma derin veya tartışmalıysa Astra; önceki araştırmanın özetlenmesi ve tanımlı veri karşılaştırmaları için Sol. Pedagojik içerik üretimini modeller yapabilir fakat hatalı dil bilgisi, yapay diyalog ve yanlış örnekler için içerik yayın incelemesi yapılmalıdır. Terra'nın görsel gözden geçirmesi gerçek tarayıcı render'ı gerektirir; görmeden doğruladığını iddia etme. Son güvenlik/erişim incelemesini mümkünse uygulama bağlamından ayrı bir inceleme oturumunda yap.

Model değiştirmek kendiliğinden gerçekleşmiş sayılmaz. Bu dağılım takip edilecek görev planıdır; uygun model seçicisi ve ortam üzerinden kullanıcı/Codex görevlendirmesi yapılır. Tek seferde dört modeli aynı dosyaları düzenlemek üzere çalıştırma. Görevler bağımsızsa ayrı dal/çalışma alanı; bağımlı alanlar sırayla. Her görevde mevcut commit, kapsam, beklenen davranış, kabul kriterleri ve tamamlanmış değişiklik özeti devredilir. GitHub'a değişiklik aktarılmadan önce gerçek diff ve kaynak sürümü kontrol edilir.

## 14. Çalışma ve doğrulama protokolü

Her aşamada: (1) mevcut durum ve eksikliği koddan incele; (2) kabul kriteri ve etkilenen modülleri belirle; (3) uygulanabilir küçük dilimler halinde kodla; (4) kapsamına göre tür denetimi, derleme, mevcut testler ve hedef kullanıcı yolunu doğrula; (5) geçmeyen kontrolü açıkça raporla; (6) değişiklik listesi, doğrulama kanıtı, kalan risk, sıradaki görevi yaz. Statik HTTP 200 yanıtı, React render’ı veya backend işlevi kanıtı ile eşit değildir. Sandbox/localhost tarayıcı ve staging backend gerçekten erişilemiyorsa bu sınırlama belirtilir. Yayın veya ZIP, kullanıcı istediğinde hazırlanır.

### Model görevi devretme şablonu

```text
Proje: pektasf/Turkish-Turkish. Esas sürümü ve yerel farkları doğrula.
Aşama: [numara ve görev]. Ana mimari: Turkce_Akademi_Ana_Urun_Mimarisi_ve_Model_Gorevleri.md.
Model rolü: [Astra / Sol / Terra / Luna ve ilgili görev].
Hedef: [tek somut kullanıcı/operasyon sonucu].
Kapsam: [sayfa, API, veri modeli veya görsel inceleme].
Önceki görev kararı: [kanıt ve açık bağımlılık].
Kabul kriterleri: [ana mimarideki ilgili madde ve hedef davranış].
Mevcut çalışan davranışı ve kullanıcı verisini koru. Teslim edilmemiş
hizmeti tamamlanmış veya aktifmiş gibi gösterme.
İş bitince değişiklikleri, gerçek doğrulama sonucunu, kalan sınırları,
sonraki işi ve devredilen dosyaları raporla. ZIP/yayın için ayrıca talep gerekir.
```

## 15. Başarı göstergeleri ve karar gerektiren konular

| Ölçüm | Anlamı |
|---|---|
| Ücretsiz deneme başlama ve bitirme oranı | İlk değeri anlaşılır ve erişilebilir kılma |
| İlk ve sonraki hafta geri dönüş | Bağımsız öğrenme alışkanlığı |
| Ünite/etkinlik tamamlama, tekrar kuyruğu katılımı | Öğrenme deneyiminin işe yarayıp yaramadığına dair kullanım sinyali |
| Öğrencinin yeni bir dil görevini yerine getirmesi | Eğitim çıktısı; kullanım sayısından ayrı |
| Ücretsizden abonelik ilgisi ve gerçek satın almaya geçiş | Ücretli değer ve paket anlayışı |
| Topluluk soru/yanıt, katılım ve tekrar ziyaret | Akran öğrenmesinin değeri |
| Kulüp doluluk, devam, iptal ve tekrar katılım | Etkinlik sürdürülebilirliği |
| Özel ders talebi, tamamlanan seans, öğrenci takibi | Ek hizmetin kapasitesi ve işleyişi |
| Moderasyon raporları ve çözüm süresi | Güvenli topluluk ve operasyon yükü |
| İptal/iade, destek talepleri, hizmet/öğretmen/model maliyeti | Aboneliğin ekonomik ve operasyonel sürdürülebilirliği |

Öneri olarak açık kalanlar: marka adının nihai kullanımı; ücretsiz ders ve kulüp kotası; abonelik ücreti ve dönem; özel ders paketinin akademi erişim süresi; hedef diller; ödeme sağlayıcısı ve satıcı uygunluğu; barındırma/kimlik ve gerçek veri tabanı; video toplantı sağlayıcısı; moderatör/host kapasitesi; içerik kalite kriterinin öğretmen/editör onayı; yayın öncesi gerçek pilot. Bu kararların çoğu ilk ürün tasarımına engel değildir. Canlı ödeme ve dış servis bağlantısı için sağlayıcı seçimi ve gerekli gerçek hesap/koşullar gerekir. Varsayımları test edin, ödeme veya kullanıcı verisini uydurmayın.

## 16. İlk çalıştırılacak görev — Astra High

```text
Türkçe Akademi projesinin baş ürün mimarı ve teknik mimarı olarak çalış.
Bu belgedeki bağımsız öğrenme + topluluk + isteğe bağlı öğretmen desteği
modelini esas al. Önce Aşama 00 ve 01 ile başla. Repo main ve en yeni yerel
geliştirme kopyasını ayır; kaynak dosyalardan rota, kullanıcı akışı, API, DB
ve erişim durumunu kanıtla. GitHub'daki kodla yerel değişiklikleri karıştırma.

Ana mimariyi mevcut projeye eşleştir. Rol ve hak modeli, öğrenme rotası ve
tek ilerleme sözleşmesi, içerik yayın modeli, topluluk ve akran/öğretmenli
kulüpler, birebir öğretmen ataması, öğretmen paneli ve satış bağımlılıkları
için uygulanabilir karar kaydı (ADR) ve dosya bazında geliştirme iş listesi
üret. Her iş için sorumlu model ve reasoning, ön koşul, kabul ölçütü ve
doğrulama yöntemini belirt. Kritik konularda bilimsel/teknik kanıt veya
kaynak kodu kullan; doğrulanmamış özellikleri tamamlandı gibi sunma.

İlk turda kod veya mevcut dosyaları değiştirme, ödeme entegrasyonu yapma.
Ürün kararına ilişkin çelişkileri ve iş sırası risklerini açıkla. Aşama 02'de
Sol tarafından uygulanacak ilk küçük görevleri hazırla. Bütün aşamalar
için gerekli öncelik sırasını koru. Araştırma, tasarım, geliştirme ve kalite
kabulü ayrı sonuçlar olarak raporlansın.
```

## 17. Nihai ürün modeli önerisi

Öğrenci Türkçe Akademi'ye kendi kendine Türkçe öğrenmek ve gerçek konuşmalar için pratik yapmak amacıyla katılır. Akademi aboneliği yayınlanmış dersleri, tekrar ve gelişim araçlarını ve akran topluluğunu değer olarak sunar. Akran kulüpleri üyeler arası düzenli pratik oluşturur; kurucu isterse öğretmenli kulüp veya özel ders ek hizmeti düzenler ve kendisine atanmış öğrencileri aynı platformda izler. İlk sürüm küçük, denetlenebilir bir A1 ve topluluk pilotu; ardından doğrulanmış ücretli abonelik ve öğretmen hizmetleri ile büyür.

### Referanslar

- [Güncel kontrol edilen GitHub kaynak sürümü](https://github.com/pektasf/Turkish-Turkish/commit/98bc3056321799c95d38c297c65508dd65c2dd34)
- [GitHub rota envanteri](https://github.com/pektasf/Turkish-Turkish/blob/main/client/src/navigation/siteNavigation.ts)
- [GitHub sunucu router'ı](https://github.com/pektasf/Turkish-Turkish/blob/main/server/routers.ts)
- Yereldeki önceki proje yol haritası, Aşama 01–03 raporları ve `docs/IMPLEMENTATION_STATUS.md` (yerel geliştirme durumu).
- [OpenAI model seçim rehberi](https://developers.openai.com/api/docs/guides/model-selection), [ChatGPT model seçimi](https://learn.chatgpt.com/docs/model-selection), [GPT-6.3 Astra model dokümanı](https://developers.openai.com/api/docs/models/gpt-6.3-astra), 27 Aralık 2026 tarihinde incelendi. Model görevleri ürün kapsamına göre önerilen görev dağılımıdır.
