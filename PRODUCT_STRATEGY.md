# Türkçe Akademi — Ürün Stratejisi

**Güncel karar tarihi:** 2026-12-27  
**Uçtan uca uygulama planı:** [docs/PROJECT_EXECUTION_PLAN.md](docs/PROJECT_EXECUTION_PLAN.md)

## Ürün yönü

Türkçe Akademi, yabancılara Türkçeyi öğrenme rotaları ve gerçek konuşma pratiğiyle öğreten ücretli/ücretsiz dijital akademi olacak. Kullanıcı platformu ücretsiz deneyebilecek; ücretli değer abonelik, tekil kurs ve konuşma kulübü olarak sunulacak. Topluluk, öğrenme ürününün bir parçası olacak.

Ürün döngüsü:

**Ücretsiz dene → seviyeni gör → derse başla → pratik yap → toplulukta kullan → üyelik veya kursla derinleş**

## Gelir modeli

### Ücretsiz deneyim

Seviye ön değerlendirmesi, örnek ders, açık öğrenme notları, temel pratikler ve A1 rotasında seçilmiş yayımlanmış dersler. Ücretsiz alan, öğrenme değerini gösterecek ve kullanıcıyı ilk başarıya götürecek.

### Premium abonelik

Abonelik, düzenli öğrenme için devamlı değer sağlayacak. Yayımlanmış kurs rotalarına, ilerleme ve tekrar araçlarına, seviye topluluklarına ve üyelik planında tanımlı konuşma kulüplerine erişim sağlayabilir. Kapsam, kontenjan, yenileme, iptal ve iade şartları ödeme öncesinde açık olmalı.

### Tekil kurslar ve ek hizmetler

Öğrenci abonelik almadan da belirli bir tematik kursu satın alabilir. Konuşma kulüpleri, bire bir ders veya öğretmen geri bildirimi aboneliğe dahil edilebilir ya da ayrıca satılabilir. İlk pilotta tek bir paket yaklaşımı test edilerek talep ve operasyon yükü ölçülmeli.

Fiyatlar, kurslar ve kulüplerin gerçek maliyeti ve pilot kullanıcı geri bildirimi görülmeden belirlenmeyecek.

## İlk hedef kullanıcı

Başlangıç hipotezi: Türkiye’de yaşayan, İngilizce arayüz desteğiyle Türkçeye başlayan yetişkinler. Bu segment pilotta doğrulanacak. Kullanıcı verisi yeterli olmadan birden fazla ülke veya ana dil için ayrı ürün akışları geliştirmeyeceğiz.

## Ürün ilkeleri

- Kullanıcı ücretsiz olarak gerçek bir öğrenme deneyimi yaşamalı.
- Her ücretli plan somut içerik veya hizmet sağlamalı; yalnızca kilit açma hissi satmamalı.
- Satış sayfaları hazır olmayan üyelik, kurs, kulüp veya öğretmen hizmetini aktifmiş gibi göstermemeli.
- CEFR, öğrenme hedeflerini düzenlemek için kullanılmalı; sertifika veya resmî onay iddiası yapılmamalı.
- Açık uçlu yazı ve konuşmada sistem kesin yeterlilik kararı vermemeli; insan geri bildirimi varsa kapsamı belirtilmeli.
- Toplulukta profil, gönderi ve kulüp katılımı için raporlama, engelleme, moderasyon ve audit ilk sürümden itibaren planlanmalı.
- Kullanıcı verisi minimum tutulmalı, izinler role göre ayrılmalı, dışa aktarma ve silme akışları bulunmalı.
- Fiyat, üyelik kapsamı ve ürün öncelikleri pilot kullanımı ve sürdürülebilir operasyonla doğrulanmalı.

## Ürün sırası

1. Mevcut uygulama durumunu ve CI’yi doğrula; hatalı ürün vaatlerini düzelt.
2. Üyelik, tekil kurs, topluluk ve kulüpler için kullanıcı akışlarını ve yeni görsel tasarım sistemini hazırla.
3. A1 içeriklerini öğretmen/editör kontrolünden geçir ve ücretsiz denemeyi birleştir.
4. Davetli topluluk ve konuşma kulübü pilotunu moderasyonla birlikte kur.
5. Abonelik, satın alma, erişim, iptal ve iade süreçlerini gerçek ödeme sağlayıcısıyla tamamla.
6. Küçük kullanıcı grubuyla ücretsiz/ücretli pilot yap; veriye göre kapsamı ve fiyatı düzenle.
7. Sonuçlara göre seviyeleri ve pazarları genişlet.

## Başarı ölçüleri

- Ücretsiz denemeden ilk ders tamamlamaya geçiş
- İlk hafta geri dönüş ve kurs tamamlama
- Üyelik ve tekil kurs sayfası → satın alma dönüşümü
- Kulüp doluluk, katılım ve iptal
- Üyelik iptali/iade sebepleri
- Topluluk rapor sayısı ve moderasyon yanıt süresi
- Ücretli hizmet başına öğretmen zamanı ve operasyon maliyeti
