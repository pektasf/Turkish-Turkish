# Türkçe Okulu — İç Sayfalar Ürün ve UX Planı

## 1. Ürün ilkeleri
- Ürün, sosyal medya hesabı değil; kendi topluluğu, eğitim programları ve öğretmen kadrosu olan küçük bir online Türkçe okuludur.
- Marka adı, logo, renkler, alan adı ve iletişim bilgileri yönetim ayarlarından değiştirilebilir olmalıdır. “Türkçe Akademi” yalnızca geçici ürün adıdır.
- Üç ana çalışma alanı: öğrenci/üye, öğretmen, okul yöneticisi.
- Ücretsiz topluluk üyeliği ile ücretli eğitim erişimi birbirinden ayrılır. Ücretsiz üyelik, topluluğa ve açık kaynaklara erişim sağlar; ücretli kayıt ilgili kurs, sınıf, öğretmen ve özel materyal erişimini açar.
- Topluluk iki katmanlıdır: okulun herkese açık üye topluluğu ve CEFR seviyelerine göre A1, A2, B1, B2, C1 grupları. Üyeler uygun oldukları seviyelere katılır.
- Öğrenci ana ekranı topluluk akışını, yaklaşan etkinlikleri ve devam edilecek öğrenme görevini dengeli biçimde gösterir.
- Demo verisi açıkça örnek olarak işaretlenir. Backend olmadan kayıt, yetkilendirme veya kalıcı veri işlemi taklit edilmez.
- Mobilde yan menü çekmeceye dönüşür; tablolar kart/listelere uyarlanır.
- Erişilebilirlik: klavye odağı, etiketli kontroller, anlamlı başlık sırası, renk dışı durum işaretleri, hareket azaltma tercihi.

## 2. Bilgi mimarisi

### A. Herkese açık okul sitesi
1. Ana sayfa — okulun yaklaşımı, öğretim yöntemi, topluluk ve program tanıtımı.
2. Programlar — A1–C1, birebir ders, grup dersi, konuşma kulübü ve özel programlar.
3. Öğretmenler — tanıtım, uzmanlık, öğretim yaklaşımı.
4. Ücretsiz kaynaklar — örnek ders, kelime listeleri, kısa videolar, mini alıştırmalar.
5. Seviye belirleme — tanıtıcı/yerleştirme testi; sonuçlar kesin öğretmen değerlendirmesi olarak sunulmaz.
6. Akademiye katıl — ücretsiz hesap oluşturma ve ücretli program başvuru akışı.
7. SSS, iletişim, gizlilik ve kullanım koşulları.

### B. Öğrenci ve topluluk üyesi alanı
1. Topluluk ana sayfası — okul duyuruları, günlük Türkçe sorusu, öğrenci paylaşımları, yaklaşan etkinlikler ve öğrenmeye devam kartı.
2. Genel topluluk — tüm üyelerin katılabildiği tanışma, kültür, günlük pratik ve soru-cevap alanı.
3. Seviye grupları — A1, A2, B1, B2, C1 için ayrı akışlar, görevler, tartışmalar ve etkinlikler.
4. Paylaşımlar — metin, görsel, bağlantı ve ileride ses/video gönderileri; yorum, beğeni ve raporlama.
5. Derslerim — yalnızca üye olunan/atanan programlar, ders takvimi ve ders materyalleri.
6. Ders çalışma alanı — hedefler, kelime, dil bilgisi, dinleme, konuşma, okuma, yazma ve alıştırmalar.
7. Kaynak kütüphanesi — seviyeye/konuya/beceriye göre filtrelenmiş PDF, ses, video ve çalışma sayfaları.
8. Kelime defterim — kelime kartları, anlam, örnek cümle, ses ve tekrar durumu.
9. Ödevlerim — bekleyen, gönderilen ve değerlendirilen çalışmalar; öğretmen geri bildirimi.
10. Etkinlikler — konuşma kulübü, canlı ders, atölye ve okul buluşmaları.
11. Gelişimim — CEFR seviyesi, dört beceri, sınavlar, devamlılık ve öğretmen değerlendirmesi.
12. Profil ve ayarlar — profil, dil tercihi, gizlilik, bildirimler ve topluluk tercihleri.

### C. Öğretmen alanı
1. Genel bakış — bugünkü dersler, bekleyen ödevler, yeni topluluk soruları ve takip gerektiren öğrenciler.
2. Öğrenciler — arama, seviye/program filtreleri ve öğrenci detayları.
3. Öğrenci detayı — seviye tespit özeti, beceri profili, devam, ödevler, öğretmen notları ve bireysel plan.
4. Sınıflar ve gruplar — atanmış sınıflar, seviye grupları, katılımcılar ve sınıf duyuruları.
5. Müfredat — CEFR A1–C1, seviye/ünite/ders hiyerarşisi ve ders planları.
6. Ders içerikleri — hedef, kelime listesi, dil bilgisi, dört beceri etkinliği ve materyaller.
7. Ödevler ve değerlendirme — teslim kuyruğu, rubrik, geri bildirim ve durum.
8. Topluluk moderasyonu — öğretmenin yetkili olduğu sınıf/seviye alanlarında soruları yanıtlama, içerik düzenleme ve raporları inceleme.
9. Etkinlikler — konuşma kulübü ve canlı ders planlama.
10. Raporlar — öğrenci gelişimi, katılım ve beceri bazlı ilerleme.

### D. Okul yöneticisi alanı
1. Genel bakış — üyeler, ücretli öğrenciler, aktif programlar, öğretmenler ve operasyonel uyarılar.
2. Üyelikler ve kayıtlar — ücretsiz/ücretli üyelik, başvurular, program kayıtları ve durum.
3. Kullanıcılar — kullanıcı arama, durum ve rol görünümü.
4. Öğretmenler — profiller, atamalar, uzmanlıklar ve durum.
5. Topluluk yönetimi — genel/seviye grupları, kurallar, raporlar ve moderasyon.
6. Programlar ve müfredat — seviyeler, sınıflar, üniteler, dersler ve kontenjan.
7. İçerik kütüphanesi — materyaller, etiketler, erişim seviyesi ve yayın durumu.
8. Etkinlikler — konuşma kulübü, canlı ders ve takvim.
9. Roller ve izinler — izin matrisi; herkese açık kayıt hiçbir zaman öğretmen/yönetici rolü vermez.
10. Marka ve platform ayarları — okul adı, logo, renkler, alan adı, iletişim, diller, bildirim ve kayıt politikası.

## 3. Üyelik ve erişim modeli
- Ziyaretçi: herkese açık sayfalar ve açık kaynaklar.
- Ücretsiz üye: profil, genel topluluk, uygun seviye toplulukları, ücretsiz etkinlikler ve açık kaynaklar.
- Ücretli öğrenci: ücretsiz üye haklarına ek olarak satın aldığı/atanmış program, özel ders materyalleri, ödevler, değerlendirmeler ve öğretmen desteği.
- Öğretmen: atanmış sınıflar/öğrenciler, ders ve materyal yönetimi, değerlendirme ve sınırlı moderasyon.
- Yönetici: okulun tüm yapılandırma ve yönetim yetkileri.
- Üyelik statüsü ile rol ayrı kavramlardır. Bir üyenin ücretsiz/ücretli olması, kendisine öğretmen veya yönetici yetkisi kazandırmaz.
- Ücretli üyelik/ödeme entegrasyonu ilk sürümün dışında tutulur; ilk etapta yönetici tarafından manuel program erişimi verilebilir.
- Sunucu tarafı yetkilendirme ve veritabanı Row Level Security zorunludur. İstemci tarafındaki menü gizlemek güvenlik kontrolü sayılmaz.

## 4. Ana kullanıcı akışları
- Ziyaretçi: okul sitesini keşfet → ücretsiz hesap oluştur → ilgi/öğrenme hedefi formu → seviye testi → genel topluluğa katıl.
- Ücretsiz üye: günlük pratik → genel/seviye gruplarında etkileşim → açık kaynakları kullan → programları incele → ücretli programa başvur.
- Ücretli öğrenci: program kaydı → öğretmen/sınıf ataması → kişisel plan → ders → pratik ve ödev → geri bildirim → gelişim takibi.
- Öğretmen: sınıf/öğrenci listesi → beceri ihtiyacını incele → ders/ödev/etkinlik ata → değerlendir → geri bildirim ver.
- Yönetici: üyelik ve program kayıtları → öğretmen ve sınıf ataması → içerik/topluluk moderasyonu → marka ve erişim politikası.

## 5. Topluluk güvenliği ve kalite
- Topluluk kuralları, raporlama, engelleme ve moderatör inceleme akışı olmalıdır.
- Öğrenci profillerinde kişisel iletişim bilgileri varsayılan olarak herkese açık gösterilmemelidir.
- Öğretmen/öğrenci özel mesajlaşması ilk sürümde zorunlu değildir; varsa kötüye kullanım bildirme ve erişim kuralları tasarlanmalıdır.
- Öğretmen düzeltmeleri yapıcı ve öğretici olmalı; herkese açık düzeltme ile özel geri bildirim ayrılabilmelidir.
- Seviye gruplarına katılım seviye testi veya öğretmen/yönetici atamasıyla önerilir; öğrenci başka seviyeleri de okuyabilir, yazma yetkisi grup kurallarına göre belirlenir.

## 6. Tasarım sistemi
- Ana renk: orman yeşili #173D35; ikincil #315E50.
- Zemin: keten #F8F6F0; yüzey #FFFFFF; yüzey vurgusu #EDE9DF.
- Sıcak vurgu: #C58B54.
- Başlık: Playfair Display; arayüz: DM Sans / Manrope.
- Duygu: uluslararası, sıcak, güvenilir, kültürel ve akademik; kurumsal LMS kadar soğuk veya sosyal medya kadar dikkat dağıtıcı değil.
- Öğrenme ve topluluk içerikleri aynı tasarım dilini paylaşır; gereksiz rozet/istatistik/gamification kullanılmaz.
- Masaüstünde sol gezinme; mobilde çekmece ve alt öncelikli hızlı eylemler.
- Durumlar metin + ikonla gösterilir; renk tek başına kullanılmaz.

## 7. Teknik ürün ilkeleri
- Mevcut React + Vite + GitHub Pages yapısı herkese açık tanıtım sitesi ve ön yüz prototipi olarak kalabilir.
- Gerçek üyelik, gönderi, yorum, dosya, sınıf, ödev ve erişim verileri için ayrı Supabase projesi kullanılmalıdır.
- Supabase anon/publishable key istemcide kullanılabilir; service_role anahtarı hiçbir zaman tarayıcıya veya GitHub Pages bundle'ına konmamalıdır.
- Her kullanıcıya güvenli varsayılan rol atanır; rol/üyelik/program erişimi sunucu politikalarıyla doğrulanır.
- Dosya depolama için özel bucket ve kullanıcı/program bazlı erişim politikaları gerekir.
- Ödeme entegrasyonu, topluluk mesajlaşması ve video barındırma ihtiyaç doğrulandıktan sonra eklenir.

## 8. Güncellenmiş geliştirme yol haritası
### Faz 0 — Ürün ve tasarım temeli
- Marka geçici adla kalır, değiştirilebilir marka ayarları tasarlanır.
- Herkese açık okul sitesi ile giriş sonrası akademi alanının navigasyonu ayrıştırılır.
- Öğrenci ana ekranı topluluk + öğrenme odaklı yeniden tasarlanır.
- Genel topluluk ve seviye grubu sayfaları için prototip hazırlanır.
- Kabul: kullanıcı ziyaretçi, ücretsiz üye ve ücretli öğrenci farkını arayüzde anlayabilir.

### Faz 1 — Üyelik ve güvenli temel
- Supabase Auth, profil, onboarding ve güvenli rol modeli.
- Ücretsiz üyelik, üyelik durumu ve program erişimi ayrı tutulur.
- RLS politikaları ve temel yönetici/öğretmen/öğrenci izinleri.
- Kabul: farklı hesaplar yalnızca izinli verileri görür; kullanıcı kendine rol yükseltemez.

### Faz 2 — Topluluk MVP
- Genel akış, gönderi, yorum, beğeni, duyuru ve günlük soru.
- A1–C1 seviye grupları, grup üyeliği ve grup akışları.
- Raporlama, moderasyon ve topluluk kuralları.
- Kabul: ücretsiz üye güvenli biçimde topluluğa katılır ve seviye alanında etkileşir.

### Faz 3 — Eğitim MVP
- A1 programı, sınıflar, dersler, materyal kütüphanesi.
- Ödev, teslim, öğretmen geri bildirimi ve gelişim görünümü.
- Takvim ve konuşma kulübü etkinlikleri.
- Kabul: öğretmen öğrenciye ders/ödev atayabilir; öğrenci teslim edip geri bildirim alabilir.

### Faz 4 — Ücretli program operasyonu
- Program başvurusu, ücretli öğrenci statüsü, manuel erişim verme.
- Birebir/grup programları, kontenjan, öğretmen atama ve kayıt takibi.
- Ödeme sağlayıcısı ancak işleyiş ve talep doğrulandıktan sonra.
- Kabul: ücretli program erişimi doğru öğrenciye açılır ve iptal/sona erme durumunda kapanır.

### Faz 5 — Ölçekleme
- B2–C1 kapsamını genişletme, gelişmiş raporlama, sesli pratik, sertifika.
- Çok dilli arayüz, farklı öğretmenler ve okul markası/alan adı yönetimi.
- İhtiyaç doğrulanırsa mobil uygulama ve canlı ders entegrasyonu.

## 9. İlk uygulama tesliminin kapsamı
- Bu belge ürün mimarisini ve hedeflenen deneyimi tanımlar; tek başına gerçek backend işlevi oluşturmaz.
- Mevcut üç rol prototipi bu mimariye göre evriltilecektir.
- Gerçek kayıt, üyelik, gönderi, yorum, dosya yükleme, rol yetkilendirmesi ve veri saklama Supabase entegrasyonu tamamlanmadan aktifmiş gibi gösterilmeyecektir.

## 10. Test ve kabul ölçütleri
- Vite production build ve Node testleri başarılı.
- Ziyaretçi, ücretsiz üye, ücretli öğrenci, öğretmen ve yönetici akışları ayrıştırılmış.
- Genel topluluk ve seviye toplulukları ayrı navigasyon hedefleri.
- Ücretsiz/ücretli erişim ayrımı arayüzde anlaşılır.
- Demo verisi açıkça etiketlenir.
- Mobil kırılım, klavye odağı ve form etiketleri kontrol edilir.
- Yetki ve veri izolasyonu backend testleriyle doğrulanmadan gerçek kullanıcı kabulüne açılmaz.
