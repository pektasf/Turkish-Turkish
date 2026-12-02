# İç Sayfalar — UX ve Etkileşim Spesifikasyonu

Durum: Tasarım kararı / geliştirme öncesi kabul kriterleri  
Kapsam: Öğrenci, öğretmen ve okul yöneticisi çalışma alanları  
Ürün sınırı: Bu belge prototip ekranlarını gerçek üyelik, yetkilendirme veya veri işlevi olarak tanımlamaz.

## 1. Tasarım hedefi

İç alan, bir LMS yönetim paneli gibi yoğun ve soğuk görünmemeli; öğrencinin öğrenmeye devam etmesini kolaylaştıran, öğretmenin öğretim işini sadeleştiren ve yöneticinin operasyonu güvenle yönetmesini sağlayan bir çevrimiçi okul deneyimi olmalıdır.

Öncelik sırası:
1. Öğrenme ve ders içeriğine hızlı erişim.
2. Öğrencinin bir sonraki anlamlı adımı anlayabilmesi.
3. İhtiyaca bağlı öğretmen hizmetlerini kendi kendine öğrenmeden ayrı göstermek.
4. Topluluğu öğrenmeyi destekleyen bir alan olarak sunmak; sosyal medya akışı gibi baskınlaştırmamak.
5. Her rolün yalnızca kendi işine yarayan gezinme ve eylemleri görmesi.

## 2. Bilgi mimarisi ve gezinme

### Öğrenci / üye

Birincil gezinme:
- Başlangıç: öğrenmeye devam et, kişisel hedef, yaklaşan etkinlik ve sınırlı topluluk özeti.
- Öğrenme programlarım: erişimi olan programlar, seviye/ünite/ders sırası.
- Topluluk: genel alan ve katıldığı seviye grupları.
- Kaynaklar: açık ve programına dahil materyaller.
- Kelime defterim: kaydedilmiş kelimeler ve tekrar.
- Öğretmen desteği: yalnızca satın alınmış/atanmış hizmetler, ders rezervasyonu ve paket bakiyesi.
- Gelişimim: dört beceri ve program ilerlemesi.
- Profil ve ayarlar.

Gezinme kuralı: “Öğretmen desteği” ayrı bir hizmet alanıdır; öğrencinin temel öğrenme yolunu bloke etmez. Henüz hizmet almayan öğrenciye boş rezervasyon tablosu yerine hizmetin ne sunduğunu anlatan sade bir keşif görünümü gösterilir.

### Öğretmen

Birincil gezinme:
- Genel bakış: bugün yapılacaklar, değerlendirme kuyruğu ve yaklaşan oturumlar.
- Öğrencilerim: yalnızca öğretmenle aktif hizmet ilişkisi veya yönetici ataması bulunan öğrenciler.
- Dersler ve değerlendirmeler: teslimler, rubrikler ve geri bildirim.
- Müfredat ve içerik: seviye/ünite/ders ağacı ve içerik düzenleme yetkisi.
- Takvim ve oturumlar: müsaitlik, rezervasyonlar ve tamamlanan seanslar.
- Sınıflar / gruplar: atanmış sınıf ve seviye alanları.
- Raporlar: öğretmenin sorumlu olduğu öğrencilerin öğrenme verileri.
- Profil ve müsaitlik.

Gezinme kuralı: Öğretmen, satın alma veya ödeme yönetimi yapmaz; kendi hizmet takvimini ve kendisine atanmış hizmet kayıtlarını görür. Yetkisi olmayan öğrenci veya sınıf verisi gösterilmez.

### Okul yöneticisi

Birincil gezinme:
- Genel bakış: operasyonel uyarılar ve özet.
- Üyeler ve kayıtlar: ücretsiz üyelik, program kaydı ve hizmet hakkı ayrı filtreler.
- Öğretmenler: profil, uzmanlık, atama ve müsaitlik.
- Programlar ve müfredat: program, seviye, ünite, ders, yayın durumu.
- Topluluk: gruplar, raporlar ve moderasyon.
- Öğretmen hizmetleri: tek ders/paket tanımları, rezervasyon ve seans kayıtları.
- İçerik kütüphanesi: materyal, erişim seviyesi ve yayın.
- Roller ve izinler: izin matrisi ve denetim izi.
- Marka ve platform ayarları.

Gezinme kuralı: Yönetici ekranları yalnızca operasyonu destekleyen metrikleri gösterir. Gerçek veri yokken sahte gelir, kullanıcı veya başarı sayısı gösterilmez.

## 3. Ana sayfa şablonları

### Öğrenci başlangıç ekranı

Sıralama:
1. Kısa karşılama ve kişisel öğrenme hedefi.
2. Tek bir belirgin “Kaldığın yerden devam et” kartı (program, ünite, ders, tahmini süre).
3. Bu haftaki öğrenme planı: en fazla 3–5 net görev.
4. Yaklaşan etkinlik / öğretmen oturumu (varsa).
5. Topluluktan seçilmiş 2–3 yararlı içerik veya günlük soru.

Boş durumlar:
- Programı yoksa: ücretsiz örnek ders ve programları keşfet.
- Öğretmen hizmeti yoksa: isteğe bağlı desteğin açıklaması.
- Toplulukta henüz grup yoksa: genel topluluğa katılma çağrısı.
- Hiç öğrenme geçmişi yoksa: ilk dersini seçmeye yönlendir.

### Öğretmen başlangıç ekranı

Sıralama:
1. Bugünün oturumları ve takvim.
2. Değerlendirme bekleyen işler (son tarih ve bekleme süresiyle).
3. Takip gerektiren atanmış öğrenciler.
4. Son tamamlanan geri bildirimler.

### Yönetici başlangıç ekranı

Sıralama:
1. İşlem bekleyen operasyonel uyarılar.
2. Üyelik ve program kayıtlarının ayrıştırılmış özeti.
3. Öğretmen kapasitesi / yaklaşan oturumlar.
4. İçerik yayın durumu ve moderasyon kuyruğu.

Tüm özet kartları gerçek veri kaynağı bağlanana kadar “Örnek veri” olarak etiketlenir; canlı metrik izlenimi verilmez.

## 4. Ders ve öğrenme deneyimi

Ders sayfası tek bir uzun metin yerine bölümlere ayrılır:
- Ders hedefleri ve tahmini süre.
- Konu anlatımı ve örnekler.
- Kelime çalışması.
- Dil bilgisi bağlamı.
- Dinleme / konuşma / okuma / yazma görevleri.
- Otomatik kontrol edilebilen alıştırmalar.
- Öğretmen değerlendirmesi gerektiren görevlerde açık bekleme durumu.
- Ders özeti ve sonraki adım.

Öğrenen, bir etkinliğin neden yapıldığını ve nasıl tamamlanacağını anlamalıdır. Otomatik puan yalnızca cevap anahtarıyla güvenilir biçimde kontrol edilebilen görevlerde kullanılır. Serbest yazma ve konuşma, otomatik sistem tarafından kesin dil yeterliliği olarak puanlanmaz.

İlerleme, tamamlanan içerik ve alıştırma geçmişi olarak sunulur. CEFR seviyesi referans niteliğindedir; resmi sınav sonucu veya sertifika değildir.

## 5. Öğretmen desteği ve ticari ayrım

Öğretmen desteği üç bağımsız ürün tipini destekleyecek şekilde tasarlanır:
- Tekil ders / görüşme.
- Belirli sayıda seans içeren paket.
- Yazılı veya sesli çalışma değerlendirmesi.

Öğrenci akışı: hizmeti incele → kapsam/süre/iptal koşulunu anla → (satın alma entegrasyonu gelene kadar demo veya yönetici tarafından atanmış hak) → uygun öğretmen ve zaman seç → rezervasyonu gör → oturuma katıl → öğretmen geri bildirimi ve kalan hakkı gör.

Kritik kurallar:
- Kendi kendine öğrenme programı öğretmen dersi içeriyor varsayılmaz.
- Satın alınmamış hizmet için rezervasyon yapılamaz.
- Paket seans bakiyesi yalnızca tanımlı iş kuralına göre değişir; hareketler denetlenebilir bir kayıt defterinde tutulur.
- İptal, erteleme ve katılmama kuralları rezervasyon öncesinde görünür.
- Ödeme entegrasyonu yokken arayüz ödeme alıyormuş gibi davranmaz.

## 6. Topluluk deneyimi

- Genel topluluk ve seviye grupları açıkça ayrılır.
- Öğrenme ana ekranındaki topluluk alanı sınırlı ve seçilmiş içerik gösterir.
- Seviye grubu üyeliği, yazma izni ve okuma izni ayrı kurallarla belirlenebilir.
- Gönderi, yorum, tepki, raporlama ve moderasyon durumları anlaşılır olmalıdır.
- Kişisel e-posta, telefon ve kesin konum varsayılan olarak görünür değildir.
- İlk sürümde özel mesajlaşma zorunlu değildir.

## 7. Görsel sistem ve etkileşim ilkeleri

- Mevcut marka yönü korunur: orman yeşili, sıcak kırık beyaz, keten tonları ve sınırlı sıcak vurgu.
- Başlıklarda serif karakter; arayüz ve uzun metinlerde okunabilir sans-serif.
- Öğrenci ekranlarında geniş boşluk ve net içerik hiyerarşisi; yönetim ekranlarında yoğunluğu kontrollü tablolar.
- Masaüstünde sabit yan gezinme; mobilde erişilebilir çekmece. Küçük ekranda tablolar yatay taşmak yerine kart/listelere dönüşür.
- Her sayfada tek bir birincil eylem bulunur. İkincil eylemler görsel ağırlıkta geride kalır.
- Yükleniyor, boş, hata, başarı, erişim yok ve çevrimdışı durumları ayrı tasarlanır.
- Klavye ile gezinme, görünür odak, alan etiketleri, yeterli kontrast ve hareket azaltma tercihi zorunludur.
- Renk tek başına durum anlatmaz; metin ve ikonla desteklenir.

## 8. Prototipte dürüstlük

Mevcut GitHub Pages sürümü statik ön yüz prototipidir. Gerçek hesap, rol doğrulaması, kayıt, ödeme, ders rezervasyonu, kalıcı ilerleme, dosya yükleme veya topluluk moderasyonu sağlamaz.

Bu aşamada:
- Demo çalışma alanı seçimi yalnızca tasarım incelemesi içindir.
- Örnek öğrenci/öğretmen sayıları gerçek işletme verisi gibi sunulmaz.
- Kalıcı kayıt yapmayan butonlar “yakında” / “demo” durumunu açıkça belirtir veya etkileşimsiz tasarlanır.
- Güvenlik, yalnızca arayüzde menü saklayarak sağlanmış sayılmaz.

## 9. Geliştirme sırası

1. Bu bilgi mimarisinin ürün sahibi tarafından kabulü.
2. Öğrenci ana ekranı ve ders çalışma akışının yüksek öncelikli UX prototipi.
3. Genel topluluk ve seviye grupları.
4. Öğretmen değerlendirme ve takvim akışları.
5. Yönetici operasyon ekranları.
6. Supabase şeması ve RLS politikaları tasarımı.
7. Gerçek kimlik doğrulama ve rol tabanlı veri bağlantısı.

## 10. Kabul kriterleri

- [ ] Öğrenci, ücretsiz üye, ücretli kendi kendine öğrenen ve öğretmen hizmeti alan kullanıcı arasındaki farkı anlayabilir.
- [ ] Öğrenci ana ekranında bir sonraki öğrenme adımı ilk bakışta bulunabilir.
- [ ] Öğretmen hizmeti kendi kendine öğrenmenin zorunlu parçası gibi görünmez.
- [ ] Öğretmen yalnızca kendisine atanmış öğrenci ve oturumları görür.
- [ ] Yönetici ücretsiz üyelik, program hakkı ve öğretmen hizmetini ayrı yönetebilir.
- [ ] Demo verisi ve aktif olmayan işlevler dürüstçe etiketlenir.
- [ ] Mobil, klavye ve erişilebilirlik davranışları tanımlanmıştır.
- [ ] Resmî sertifika, akreditasyon veya doğrulanmamış yeterlilik iddiası bulunmaz.
