# Türkçe Akademi — Topluluk ve Güvenlik Mimari İncelemesi

**İnceleme amacı:** Yalnızca mimari değerlendirme. Kod geliştirilmemiş, mevcut ürün davranışı veya veri modeli değiştirilmemiştir.

**Kaynaklar:** `docs/product-architecture-blueprint.md`, `docs/ux-architecture-and-e2e-plan.md`, `README.md`, `client/src/App.tsx`, `client/src/pages/Community.tsx`, `server/routers.ts`, `server/_core/trpc.ts`, `server/db.ts`, `drizzle/schema.ts`.

## 1. Kapsam ve mevcut durum özeti

Blueprint ve UX planı topluluğu merkezi bir sosyal ağ olarak değil, öğrenme rotasının arkasında duran kapalı bir pilot olarak tanımlıyor. İlk pilotun sınırı nettir: davetli sınıf ve kanal içi metin gönderisi, tek katman yorum, rapor, block, mute, bildirim ve audit; dosya, ses, video, DM, herkese açık profil, genel arama ve herkese açık sosyal akış kapsam dışıdır. Varsayılan görünürlük sınıf/kanal içi olmalı ve rapor/işlem audit’i hazır değilse public post açılmamalıdır.

Mevcut repository bu sözleşmeyi UI mesajlarında büyük ölçüde doğru yansıtıyor, ancak çalışan bir topluluk domain’i henüz yok. `App.tsx` yalnızca `/topluluk` bilgi/önizleme sayfasını route ediyor; sınıf veya kanal detay route’u bulunmuyor. `Community.tsx` davetli ve moderasyonlu yaklaşımı anlatıyor, fakat post, comment, rapor, block veya mute sorgusu/mutasyonu çağırmıyor. `server/routers.ts` içinde `community` router’ı yok; yalnızca auth, başvurular, testAttempts, lessonProgress ve admin sorguları var. `schema.ts` içinde yalnızca users, applications, testAttempts ve lessonProgress tabloları mevcut; blueprint’teki community migration setinin hiçbir tablosu yok.

Bu nedenle bugün `/topluluk` erişilebilir bir içerik akışı değil, güvenli pilotun açıklama kapısıdır. Bu, blueprint’in “önce sözleşme ve test, sonra UI” kuralıyla uyumludur; ancak davetli sınıf özelliği uygulanmaya başlandığında gereken server-side sınırlar henüz tasarlanmamıştır.

## 2. Güçlü yanlar

1. **Ürün sınırı doğru çizilmiş.** Blueprint, topluluğu öğrenme çekirdeğinin önüne geçirmiyor; UX planı da topluluğu “davetli/moderasyonlu erişim kapısı” olarak konumluyor. Bu, erken dönemde kontrolsüz sosyal grafik ve veri yayılımı riskini azaltır.

2. **Kapalı pilot kararı açık ve tutarlı.** Blueprint’teki “davetli sınıf ve kanal”, “tek katman yorum”, “dosya/DM/public profil yok” sınırları UX planı ve `Community.tsx` metinleriyle aynı yönde. UI, topluluk varmış gibi sahte bir akış göstermiyor; “Yakında · kapalı pilot” ve “moderasyon araçları hazır olmadan herkese açık paylaşım yok” mesajları demo dürüstlüğünü koruyor.

3. **Güvenlik araçları özellik önkoşulu yapılmış.** Raporlama, engelleme, mute ve audit’in post yayınından önce hazır olması gerektiği iki mimari dokümanda da kalite kapısı olarak belirtilmiş. Bu, moderasyonun sonradan eklenecek bir yardımcı özellik değil, yayın yetkisinin parçası olduğunu doğru kabul ediyor.

4. **Frontend erişim kapısı server güvenliğiyle karıştırılmıyor.** Blueprint açıkça frontend kontrolünün yeterli olmadığını; her korumalı query/mutation için role, membership, entitlement ve resource ownership kontrolünün server’da yapılacağını belirtiyor. Mevcut tRPC katmanında en azından `protectedProcedure` ve `adminProcedure` ayrımı mevcut; bu, ileride community-specific middleware eklemek için uygun bir temel.

5. **Mevcut router’da bazı doğru erişim örnekleri var.** Ders ilerlemesi `protectedProcedure` ile kullanıcıya bağlanıyor, ders tamamlanmadan önce katalog/önkoşul kontrolü yapılıyor ve kullanıcıya ait sorgular `ctx.user.id` ile filtreleniyor. Bu desen, topluluk sorgularında “istemcinin gönderdiği userId’ye güvenmeme” kuralı için örnek alınabilir.

6. **Pilot kapsamı veri minimizasyonuna elverişli.** Metin-only, tek katman yorum ve sınıf/kanal içi görünürlük; medya depolama, virüs taraması, medya moderasyonu, DM gizliliği ve public profil indekslemesi gibi daha ağır riskleri ilk fazdan dışarıda bırakıyor.

## 3. Riskler ve blueprint ile mevcut kod arasındaki farklar

1. **Topluluk veri modeli tamamen eksik.** Blueprint’in `classes`, `channels`, `memberships`, `posts`, `comments`, `reports`, `blocks`, `notifications`, `audit_events` setinin hiçbir karşılığı `drizzle/schema.ts` içinde yok. Bu fark yalnızca implementasyon eksiği değil; sahiplik, görünürlük, silme, retention ve kanıt zinciri kararlarının henüz dondurulmadığını gösterir.

2. **Davetli erişimin güvenilir kaynağı tanımlı değil.** `users.role` yalnızca `user/admin` değerleri taşıyor. Öğretmen, moderatör, sınıf sahibi veya destekli üye ayrımı yok. Membership olmadığı için “davetli mi?”, “davet hangi sınıfa/kanala ait?”, “davet geri alındı mı?”, “öğretmen yalnız atanmış sınıfı mı görüyor?” soruları server’da cevaplanamıyor.

3. **İstemci route’u korumalı değil.** `App.tsx` `/topluluk` route’unu herkes için yükler; bugün bu sayfa yalnızca genel açıklama verdiği için doğrudan veri sızıntısı yok, fakat aynı route’a ileride akış eklenmesi halinde yalnız client-side auth kontrolü yetersiz kalır. Blueprint’in `/topluluk/sinif/:id` davetli üyelik route’u da mevcut değil.

4. **Post/comment güvenlik sözleşmesi yok.** Yazar, sınıf, kanal, silinme/düzenlenme durumu, görünürlük, created/updated zamanları, yorum sınırı, içerik payload limiti ve idempotency anahtarı tanımlanmamış. “Tek katman yorum” UI kuralı olarak kalırsa API’nin ikinci katman veya sınıf dışı hedef üretmesini engellemez.

5. **Rapor ve moderasyon işlemleri izlenebilir değil.** `audit_events` yok; rapor kategorileri, gerekçe, aktör, karar, karar zamanı, hedef içerik, önceki/yeni durum ve moderatör notu için sözleşme yok. Blueprint’in “kategori, gerekçe, aktör, zaman ve ilgili içerik” şartı mevcut kodla karşılanmıyor.

6. **Block/mute semantiği belirsiz.** Block karşılıklı görünürlük ve etkileşimi mi keser, yoksa yalnız bloklayan kişinin akışını mı filtreler; mute kullanıcıya mı, kanala mı, sınıfa mı uygulanır; moderatör mute’ı süreli mi; mevcut post/comment geçmişine etkisi nedir — karar verilmemiş. Bu kararlar olmadan güvenlik ve UX testleri yazılamaz.

7. **Yetki ve görev ayrımı kaba.** `adminProcedure` yalnız `users.role === 'admin'` kontrol ediyor. Moderatörün yalnız belirli sınıf/kanal kuyruğunu görmesi, öğretmenin atanmış öğrenci/sınıf dışına çıkmaması ve içerik yöneticisinin moderasyon kararına sahip olmaması için resource-scoped policy yok.

8. **Güvenlik operasyonları eksik.** Rate limit, payload sınırı, spam/tekrar gönderim önleme, abuse escalation, soft delete, retention, kişisel veri dışa aktarma/silme ve audit erişim sınırı community için tanımlanmamış. README yalnız genel starter ve platform konfigürasyonunu açıklıyor; topluluk güvenlik sözleşmesi sunmuyor.

9. **Bildirim davranışı ve bilgi sızıntısı riski açık.** `notifications` tablosu/olayı yok. Raporlanan içeriğin raporlayana, yazarına veya moderatöre hangi metinle bildirileceği; block/mute durumunun bildirimleri kesip kesmeyeceği; sınıf dışı kullanıcıların içerik başlığı veya sayım görüp göremeyeceği belirlenmemiş.

10. **Test kapısı henüz uygulanabilir değil.** Dokümanlarda davetsiz kullanıcının akışı görememesi, membership’in server’da doğrulanması ve moderasyon işleminin audit’e yazılması isteniyor; fakat bunları test edecek endpoint, fixture ve veri tabloları bulunmuyor. Bu nedenle mevcut `pnpm check/test/build` başarısı topluluk güvenliğini kanıtlamaz.

## 4. Geliştirme başlamadan önce kesinleştirilmesi gereken kararlar

Aşağıdaki kararların her biri yazılı bir sözleşme ve kabul testiyle dondurulmalıdır.

1. **Üyelik ve davet yaşam döngüsü.** `class`, `channel` ve `membership` sahiplik ilişkisi; invite token’ın tek kullanımlık/süreli olup olmadığı; davet kabul, iptal, askıya alma ve çıkarma durumları; sınıf üyeliğinin kanallara miras alınıp alınmayacağı kesinleştirilmeli. **Kabul kriteri:** Davetsiz kullanıcı sınıf/kanal/post/comment verisi alamaz; geçersiz, süresi dolmuş, iptal edilmiş ve başka kullanıcıya ait davet server’da reddedilir; üyelikten çıkarılan kullanıcı eski içeriği görme ve yeni içerik üretme politikasına göre testte doğrulanır.

2. **Rol ve kaynak kapsamlı yetki matrisi.** Öğrenci, öğretmen, sınıf sahibi, moderatör ve admin rollerinin hangi query/mutation’a hangi sınıf/kanal kapsamıyla eriştiği belirlenmeli. **Kabul kriteri:** Her korumalı endpoint, rol + membership + resource ownership kontrolü yapar; öğretmen atanmadığı sınıfı, moderatör kapsamı dışındaki kuyruğu, admin olmayan kullanıcı audit ham verisini göremez; istemciden gelen `userId/classId` yetkiyi genişletemez.

3. **Veri modeli ve görünürlük.** Tabloların zorunlu alanları, foreign key/delete davranışları, durum enum’ları, soft delete ve indeksler belirlenmeli. Post ve comment’in görünürlüğü yalnızca kanal üyeliğinden mi, sınıf üyeliğinden mi türetilir netleşmeli. **Kabul kriteri:** Her post/comment tek bir sınıf ve kanal ile ilişkilidir; sınıf/kanal dışı listeleme mümkün değildir; public endpoint bulunmaz; silinmiş içerik normal akışta görünmez fakat moderasyon/audit politikasına göre iz bırakır.

4. **İçerik üretim ve bütünlük kuralları.** Metin uzunluğu, Unicode/HTML temizleme, link politikası, boş içerik, rate limit, idempotency ve yorumun tek katman olması kararlaştırılmalı. **Kabul kriteri:** Aynı idempotency anahtarı duplicate post/comment oluşturmaz; limit üstü veya zararlı markup reddedilir; API ikinci seviye yorum ve kanal dışı hedef üretmez; yetkisiz içerik update/delete işlemi reddedilir.

5. **Block ve mute semantiği.** Block’un iki taraflı görünürlük/etkileşim etkisi; mute’un kullanıcı, kanal veya sınıf kapsamı; süre, kaldırma ve moderatör override kuralları yazılmalı. **Kabul kriteri:** Block/mute sonrası tanımlı yüzeylerde post, comment, mention ve notification görünürlüğü aynı şekilde uygulanır; bloklanan kullanıcı doğrudan ID/URL ile içerik okuyamaz; karar değişiklikleri audit’e yazılır.

6. **Raporlama ve moderasyon karar modeli.** Rapor kategorileri, tekrar rapor davranışı, hedef içerik silinmişse raporun korunması, karar türleri (dismiss, hide, remove, warn, suspend), itiraz ve eskalasyon kapsamı belirlenmeli. **Kabul kriteri:** Rapor yalnız yetkili bir sınıf/kanal bağlamında oluşturulur; moderatör kararı kategori, gerekçe, aktör, zaman, hedef ve önceki/yeni durumla audit’e yazılır; raporlayana PII veya gizli moderasyon notu sızmaz.

7. **Audit bütünlüğü ve erişimi.** Hangi güvenlik olaylarının immutable audit olayı olduğu, actor/subject ayrımı, request/correlation id, zaman standardı, retention ve kimlerin okuyacağı belirlenmeli. **Kabul kriteri:** Invite, membership değişimi, post/comment create/update/delete, report, block/mute ve moderasyon kararı için audit kaydı oluşur; uygulama kullanıcısı audit’i değiştiremez/silemez; yalnız yetkili operasyon rolü kapsamlı ve filtreli okuyabilir.

8. **Bildirim ve bilgi sızıntısı sınırı.** Mention/reply/report sonucu bildirimleri, block/mute filtreleri ve sınıf dışı sayım/önizleme davranışı dondurulmalı. **Kabul kriteri:** Yetkisiz kullanıcı bildirim başlığı, sayaç veya içerik snippet’i alamaz; block/mute kurallarına aykırı bildirim üretilmez; bildirim mutation’ları idempotent ve audit edilebilir olur.

9. **Veri yaşam döngüsü ve kullanıcı hakları.** İçerik silme, hesap kapatma, kullanıcı verisi dışa aktarma, audit retention ve rapor kanıtının saklanması arasındaki öncelik belirlenmeli. **Kabul kriteri:** Hesap kapatma sonrası kişisel görünür alanlar politikasına uygun anonimleştirilir; güvenlik/audit kanıtı korunması gerekiyorsa kullanıcıya açıkça tanımlanır; normal listeleme ve arama kapatılan kullanıcıyı sızdırmaz.

10. **Yayın öncesi güvenlik test matrisi.** Blueprint/UX maddeleri endpoint ve fixture bazında somutlaştırılmalı. **Kabul kriteri:** En az davetsiz erişim, başka sınıf erişimi, kanal dışı ID manipülasyonu, rol yükseltme, duplicate mutation, block/mute görünürlüğü, report-to-audit ve moderasyon audit senaryoları otomatik testte geçmeden kapalı pilot açılmaz; ayrıca `pnpm check`, `pnpm test`, `pnpm build` ve mobil/klavye manuel kontrolleri geçer.

## 5. Sonuç ve blokaj kararı

Topluluk yönünde en güçlü karar, güvenlik ve moderasyon araçlarını public sosyal akışın önkoşulu yapmak ve ilk pilotu davetli, metin-only, sınıf/kanal kapsamıyla sınırlamaktır. Mevcut `/topluluk` sayfası bu kararı dürüstçe anlatıyor. Ancak çalışan bir topluluk özelliği açısından repository ile blueprint arasında tam bir domain/API/schema boşluğu vardır.

Bu nedenle geliştirme başlamadan önce **blokaj** vardır: membership ve davet yaşam döngüsü, resource-scoped rol matrisi, community tabloları, post/comment görünürlük kuralları, report/block/mute semantiği ve immutable audit sözleşmesi yazılı olarak onaylanmadan yeni topluluk UI’ı veya public post akışı açılmamalıdır. `/topluluk` açıklama sayfasının mevcut hali bu blokajla çelişmez; fakat bu sayfa çalışan erişim/akış varmış gibi genişletilmemelidir.
