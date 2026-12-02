# Türkçe Akademi — İç Sayfalar Ürün ve UX Planı

## 1. Ürün ilkeleri
- Üç ayrı çalışma alanı: öğrenci, öğretmen, yönetici.
- Ortak gezinme, tipografi, renkler, form ve kart bileşenleri.
- Öğrencinin ana ekranı bir sonraki öğrenme eylemini öne çıkarır.
- Öğretmen alanı sınıf yönetiminden çok öğrenci ihtiyaçlarına ve öğretim akışına odaklanır.
- Yönetici alanı platform yapılandırması ve içerik yönetişimi içindir.
- Demo verisi açıkça örnek olarak işaretlenir. Backend olmadan kayıt, yetkilendirme veya kalıcı veri işlemi taklit edilmez.
- Mobilde yan menü çekmeceye dönüşür; tablolar kart/listelere uyarlanır.
- Erişilebilirlik: klavye odağı, etiketli kontroller, anlamlı başlık sırası, renk dışı durum işaretleri, hareket azaltma tercihi.

## 2. Bilgi mimarisi

### Öğrenci
1. Genel Bakış — günlük hedef, devam edilen ders, haftalık çalışma, yaklaşan ödev, öğretmen notu.
2. Derslerim — A1–C1 seviye yol haritası, üniteler, tamamlanma durumu, kilitli/aktif içerik.
3. Ders çalışma alanı — hedefler, kelime, dil bilgisi, dinleme, konuşma, okuma, yazma, alıştırma ve ders sonu kontrolü.
4. Kelime defterim — kelime kartları, anlam, örnek, ses/tekrar durumu, seviye ve konu filtreleri.
5. Ödevler — bekleyen, gönderilen ve değerlendirilen ödevler; teslim yönergesi ve geri bildirim.
6. Gelişimim — dört beceri, CEFR seviyesi, sınav sonuçları, devamlılık ve öğretmen değerlendirmesi.
7. Profil ve ayarlar — kişisel bilgiler, hedefler, arayüz tercihleri.

### Öğretmen
1. Genel Bakış — aktif öğrenci sayısı, bekleyen değerlendirmeler, yaklaşan dersler, dikkat gerektiren öğrenciler.
2. Öğrenciler — arama, seviye/durum filtreleri, öğrenci kartları ve detayına geçiş.
3. Öğrenci detayı — seviye tespit özeti, beceri profili, devam, ödevler, öğretmen notları ve bireysel plan.
4. Müfredat — CEFR A1–C1, seviye/ünite/ders hiyerarşisi ve ders planı.
5. Ders içerikleri — hedef, kelime listesi, dil bilgisi, dört beceri etkinliği ve materyaller.
6. Ödevler ve değerlendirme — teslim kuyruğu, rubrik, geri bildirim ve durum.
7. Raporlar — öğrenci gelişimi, katılım ve beceri bazlı ilerleme.

### Yönetici
1. Genel Bakış — öğrenci/öğretmen toplamları, aktiflik, içerik kapsamı ve operasyonel uyarılar.
2. Kullanıcılar — kullanıcı arama, durum ve rol görünümü; rol değişikliği yalnızca backend yetkilendirmesiyle.
3. Öğretmenler — öğretmen profilleri, atamalar ve durum.
4. Öğrenciler — kayıt/onboarding, seviye ve öğretmen ataması.
5. Müfredat ve içerikler — seviyeler, üniteler, dersler, materyaller ve yayın durumu.
6. Roller ve erişim — rol politikası ve izin matrisi; public signup hiçbir zaman öğretmen/yönetici rolü vermez.
7. Platform ayarları — değiştirilebilir marka adı, iletişim, dil, bildirim ve kayıt politikası.

## 3. Ana kullanıcı akışları
- Öğrenci: kayıt → tanışma formu → seviye tespit → kişisel plan → günlük ders → dört beceri etkinliği → çıkış kontrolü → ödev/geri bildirim.
- Öğretmen: öğrenci listesi → öğrenci detayı → beceri açığı → ders/ödev atama → değerlendirme → geri bildirim.
- Yönetici: kullanıcı/öğretmen yönetimi → içerik ve müfredat kontrolü → rol/erişim politikası → platform ayarları.

## 4. Tasarım sistemi
- Ana renk: orman yeşili #173D35; ikincil #315E50.
- Zemin: keten #F8F6F0; yüzey #FFFFFF; yüzey vurgusu #EDE9DF.
- Sıcak vurgu: #C58B54.
- Başlık: Playfair Display; arayüz: DM Sans / Manrope.
- Kartlar sade, ince kenarlıklı, hafif gölgeli; istatistikler yalnızca karar vermeye yardımcı olduğunda.
- Masaüstünde sabit sol gezinme; mobilde açılır gezinme ve tek sütun.
- Durumlar metin + ikonla gösterilir; renk tek başına kullanılmaz.

## 5. Uygulama kapsamı — bu teslim
- Hash tabanlı demo çalışma alanı.
- Öğrenci, öğretmen, yönetici arasında örnek görünüm geçişi.
- Sayfa navigasyonu, öğrenci arama, ders görünümü ve mini quiz etkileşimi.
- Gerçek hesap, kayıt, rol yetkilendirmesi, dosya yükleme, veri saklama ve sunucu işlemleri kapsam dışı; Supabase entegrasyonu sonraki teknik aşamadır.

## 6. Test ve kabul ölçütleri
- Vite production build başarılı.
- Node testleri başarılı.
- Öğrenci/öğretmen/yönetici menüleri render edilir.
- Menü seçimi ilgili iç sayfayı açar.
- Demo verisi olduğu görünür biçimde belirtilir.
- Mobil kırılım ve klavye odağı için temel CSS kontrolleri bulunur.
