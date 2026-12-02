# Teknik Mimari ve Veri Sınırları

> Durum: hedef mimari / henüz canlı backend değil. Bu belge, mevcut React + Vite + GitHub Pages prototipinin güvenli biçimde gerçek ürüne evrilmesi için mimari kararı tanımlar.

## 1. Ürün sınırları

Ürün üç ana deneyimden oluşur:

1. **Public website:** Okulu tanıma, programları ve öğretmenleri inceleme, ücretsiz kaynaklara erişme, kayıt/iletişim ve güven unsurları.
2. **Learning & community platform:** Ücretsiz üyelik, topluluk, ücretli kendi kendine öğrenme programları, ilerleme ve kaynaklar.
3. **Teacher & operations workspace:** Öğretmen profili/takvimi, ders rezervasyonları, seans paketleri, öğrenci takibi ve yönetim.

Bu alanlar aynı tasarım sistemini paylaşır; ancak navigasyon, erişim ve iş akışları kullanıcı rolü/üyelik hakkına göre ayrılır.

## 2. Teknoloji sınırları

- Front end: mevcut React 18 + Vite 6 uygulaması.
- İlk statik dağıtım: GitHub Pages.
- Gerçek kullanıcı, veri ve dosya işlemleri: ayrı bir Supabase projesi (Ortak Roman projesi kullanılmayacak).
- Kimlik doğrulama: Supabase Auth.
- Veri: PostgreSQL; erişim kontrolü RLS ile.
- Dosyalar: Supabase Storage ve özel bucket politikaları.
- Sunucu tarafı ayrıcalıklı işlemler: gerektiğinde Edge Functions. Service-role anahtarı tarayıcıya kesinlikle konulmaz.
- Ödeme: pilot aşamada manuel doğrulama/erişim atama; ödeme sağlayıcısı ancak ülke, vergi, iade ve operasyon ihtiyaçları netleşince entegre edilir.

## 3. Alan modeli

### Kimlik ve erişim
- `profiles`: kullanıcıya ait görünen ad, dil, saat dilimi, ülke/şehir gibi isteğe bağlı profil alanları.
- `user_roles`: teacher/admin gibi yetkili roller; kullanıcı tarafından serbestçe atanamaz.
- `memberships`: free/paid durum, başlangıç/bitiş ve durum geçmişi.
- `entitlements`: belirli program veya hizmete erişim hakkı. Topluluk üyeliği, program erişimi ve öğretmen hizmeti birbirinden ayrıdır.

### Kendi kendine öğrenme
- `programs`: A1 gibi program tanımı, hedefler, dil ve yayın durumu.
- `modules`, `lessons`: sıralı öğrenme içeriği ve öğrenme hedefleri.
- `activities`, `questions`: alıştırma ve güvenilir otomatik kontrol kuralları.
- `lesson_progress`, `activity_attempts`: öğrenci ilerlemesi ve deneme geçmişi.
- `teacher_feedback`: yalnızca öğretmen değerlendirmesi satın alınmış/atanmışsa ilgili çalışmaya bağlı geri bildirim.

### Öğretmen hizmetleri
- `teacher_profiles`, `teacher_availability`: öğretmen uzmanlığı ve müsaitlik.
- `lesson_products`: tekil ders veya paket tanımı; format, süre, kapsam ve geçerlilik.
- `purchases`: satın alma/manuel ödeme doğrulama kaydı.
- `bookings`: öğrenci-öğretmen rezervasyonu, saat dilimi, durum ve iptal/erteleme geçmişi.
- `session_ledger`: paket seans bakiyesinin değişmez hareket defteri. Bakiye doğrudan keyfî biçimde artırılıp azaltılmaz; her hareket idempotent ve denetlenebilir olmalıdır.

### Topluluk
- `community_groups`: global, seviye veya ileride talep doğrulanmış ülke grubu.
- `group_memberships`: katılım ve moderasyon durumu.
- `posts`, `comments`, `reactions`: topluluk etkileşimleri.
- `reports`, `moderation_actions`: bildirim, inceleme ve moderasyon izi.

## 4. Kritik iş kuralları

1. Rol, üyelik durumu ve satın alınmış erişim hakkı farklı kavramlardır.
2. Ücretsiz üyelik, açıkça tanımlanmış topluluk ve ücretsiz kaynaklara erişim verir; ücretli program veya öğretmen hizmetini otomatik vermez.
3. Öğrenci, öğretmen hizmeti almadan kendi kendine öğrenme programını tamamlayabilmelidir.
4. Tekil ders ve paket ders, kendi kendine öğrenme programından bağımsız satın alınabilir.
5. Paket seansları `session_ledger` üzerinden takip edilir; rezervasyon oluşturma, tamamlama, iptal, iade ve düzeltme işlemleri tutarlı/tekrarsız olmalıdır.
6. Öğrencinin ülke, şehir, ana dil ve saat dilimi bilgileri isteğe bağlı ve amaca uygun toplanır. Ülke grubu ancak talep ve moderasyon kapasitesi oluşunca açılır.
7. A1–C1, öğrenme hedefleri için referanstır. Okul resmî/akredite sertifika veya diploma vermez. Öğrenci ilerlemesi okul içi öğrenme verisidir.
8. Açık uçlu yazma/konuşma çalışmaları, güvenilir rubrik/öğretmen değerlendirmesi olmadan kesin otomatik yeterlilik sonucu olarak sunulmaz.

## 5. Güvenlik modeli

- Tüm kullanıcıya açık şema tablolarında RLS etkin olmalıdır.
- Kullanıcı kendi profilinin izin verilen alanlarını düzenleyebilir; `user_roles`, satın alma, entitlement, öğretmen ve yönetici yetkilerini kendisi değiştiremez.
- Öğrenci yalnızca kendi özel öğrenme kayıtlarını ve kendisine açık grup içeriklerini okuyabilir.
- Öğretmen yalnızca atanmış öğrenciler, dersler ve ilgili ödev kayıtlarına erişebilir.
- Yönetici işlemleri sunucu tarafında doğrulanır ve denetim kaydı bırakır.
- Topluluk gönderileri/yorumları için grup üyeliği, görünürlük ve moderasyon kuralları uygulanır.
- Storage bucket'ları varsayılan olarak private olmalı; herkese açık kaynaklar ayrı ve bilinçli biçimde yayınlanmalıdır.
- Service-role anahtarı, ödeme gizli anahtarları ve diğer sırlar istemci koduna, Git geçmişine veya Pages artifact'ına giremez.
- Ülke/şehir gibi profil verileri hassas konum verisine dönüştürülmez; açık adres toplanmaz.

## 6. Uygulama katmanları ve önerilen modül sınırları

- `public/`: ziyaretçi deneyimi ve okul tanıtımı.
- `auth/`: kayıt, giriş, oturum ve onboarding.
- `learning/`: program kataloğu, ders oynatıcı, etkinlikler ve ilerleme.
- `community/`: gruplar, akış, gönderi, yorum, raporlama.
- `teaching/`: öğretmen profili, takvim, rezervasyon ve seans paketleri.
- `operations/`: kullanıcı/öğretmen yönetimi, içerik ve moderasyon.
- `shared/`: tasarım sistemi, ortak bileşenler, doğrulama ve yardımcılar.
- `services/`: Supabase erişimi ve alan servisleri.

Mevcut prototip dosyaları bu sınırlara tek seferde büyük yeniden yazımla değil, test edilen küçük dilimler halinde taşınır.

## 7. Uygulama sırası

1. **Mimari ve kalite temeli:** ürün alanları, veri sınırları, test kapıları ve demo etiketleri.
2. **Public website:** program, öğretim yaklaşımı, topluluk, öğretmen hizmetleri, SSS ve güven sayfaları.
3. **Kimlik ve profil:** Supabase projesi, Auth, onboarding, profil ve güvenli rol/üyelik modeli.
4. **Topluluk MVP:** global akış ve ilk seviye grupları; raporlama/moderasyon.
5. **A1 öğrenme MVP:** modül, ders, etkinlik, deneme, ilerleme ve kaldığın yerden devam.
6. **Öğretmen hizmetleri:** öğretmen profili, müsaitlik, tekil ders, paket, rezervasyon ve seans defteri.
7. **Operasyon ve ticarileştirme:** yönetim, manuel ödeme/erişim, ölçüm; daha sonra ödeme entegrasyonu.

Her adım için önce kabul kriterleri ve testler tanımlanır. Önceki adımın kalite kapısı geçilmeden sonraki adıma geçilmez.

## 8. Mimari kararların açık bıraktığı konular

- Supabase projesi henüz oluşturulmadı; oluşturulurken ayrı proje kullanılmalı ve Auth/RLS yapılandırması doğrulanmalı.
- İlk arayüz dilleri, pazar doğrulamasıyla seçilecek; gereksiz çok dillilik ilk sürüme yüklenmeyecek.
- Ülke grupları, öğretmen kapasitesi ve öğrenci yoğunluğu doğrulanmadan açılmayacak.
- Canlı ders sağlayıcısı ve ödeme sağlayıcısı henüz seçilmedi.
- Veri saklama, gizlilik metni, tüketici koşulları, vergi ve iade süreçleri ilgili ülkeler için uzman incelemesi gerektirir.
