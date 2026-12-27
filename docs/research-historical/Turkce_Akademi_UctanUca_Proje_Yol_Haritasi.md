# Türkçe Akademi — Uçtan Uca Proje Yol Haritası

**Belge türü:** Ürün, eğitim, topluluk ve gelir planı  
**Sürüm:** 1.0  
**Tarih:** 27 Aralık 2026  
**Kapsam:** Mevcut GitHub projesinden küçük, doğrulanabilir ve gelir üretebilen bir Türkçe öğrenme hizmetine geçiş  

## 1. Yönetici özeti

Türkçe Akademi, yabancılara Türkçe öğreten büyük bir pazar yeri veya kapsamlı LMS olarak başlamayacak. İlk ürün, kurucunun bizzat öğretebildiği, gerçek hayat konuşmalarına dayalı küçük bir öğrenme hizmeti olacak:

> **Ücretsiz örnek öğrenme → seviye ve hedefe göre yönlendirme → ücretli küçük grup konuşma kulübü ve tema materyali → kapasite sınırlı birebir ders/paket.**

İlk hedef kitle, Türk partneri/eşi veya aile çevresi nedeniyle Türkçe konuşmaya ihtiyaç duyan yetişkinlerdir. Türkiye’de yaşayan veya sık gelen yabancılar ikinci segmenttir. Bu tercih pazar varsayımıdır; gerçek kullanıcı görüşmeleriyle doğrulanmalıdır.

İlk sürümün başarı ölçüsü özellik sayısı değil; insanların ücretsiz örneği tamamlaması, ücretli pilot için gerçek taahhütte bulunması, oturumlara katılması ve devam etmek istemesidir. Açık sosyal ağ, kullanıcılar arası ödeme, eğitmen pazaryeri, tüm CEFR düzeylerinde eksiksiz LMS ve özel mobil uygulama ilk sürüm kapsamı dışındadır.

## 2. Bugünkü durum

| Alan | Durum | Kanıt / not |
|---|---|---|
| Aşama 01 — mevcut proje denetimi | Tamamlandı | Denetim raporu hazır. Mevcut uygulamanın çalışan parçaları ve teknik/ürün boşlukları kaydedildi. |
| Aşama 02 — pazar, rakip, hedef kitle, gelir ve UX araştırması | Tamamlandı | Araştırma raporu ve ürün önerileri hazır. Rakip bilgisi pazar sinyali olarak kullanıldı; kendi ödeme isteğinin kanıtı sayılmadı. |
| Aşama 03 — doğrulama planı ve pilot taslağı | Hazır | Görüşme akışı, hipotezler, landing mesajları, ölçümler ve dört haftalık kulüp taslağı mevcut. |
| Yeni İngilizce tanıtım akışı | Prototip güncellendi | Ana sayfa, kurslar, üyelik ve topluluk metinleri İngilizce; statik komut PowerShell ile uyumlu hale getirildi. |
| Teknik doğrulama | Geçti | TypeScript kontrolü ve statik üretim derlemesi geçti. Paket uyarısı: JavaScript bundle 500 kB sınırını aşıyor. |
| Kullanıcı araştırması | Başlamadı | Henüz görüşme yapılmış veya talep doğrulanmış sayılmaz. |
| Ücretli pilot / satış | Başlamadı | Fiyat, ödeme, vergi ve tüketici koşulları netleşmeden satış açılmayacak. |
| Canlı topluluk / üyelik | Başlamadı | Gerçek moderasyon, erişim ve kullanıcı güvenliği akışları kurulmadan açılmayacak. |

### Hazır proje dosyaları

- `Turkce_Akademi_Asama_01_Denetim_Raporu.md`
- `Turkce_Akademi_Asama_02_Pazar_UX_Arastirma_Raporu.md`
- `Turkce_Akademi_Asama_03_Dogrulama_Plani.md`
- `TurkceAkademi_Landing_v1.zip` — güncel prototip ve PowerShell uyumlu statik geliştirme komutu

## 3. Ürün stratejisi ve sınırlar

### 3.1 İlk ürün vaadi

İnsanların yakınlarıyla ve Türkiye’de günlük hayatta kurmak istedikleri konuşmalar için doğal, kullanılabilir Türkçe öğretmek. Öğrenci yalnızca konu bitirmeyecek; tanışma, aileyle sohbet, misafirlik, kafe, komşuluk ve gündelik ihtiyaçlar gibi durumlarda konuşmayı deneyecek.

### 3.2 İlk müşteri segmenti

1. **Birincil:** Türk partneri/eşi, aile veya yakın arkadaş çevresi olan yetişkinler.
2. **İkincil:** Türkiye’de yaşayan, taşınmış veya sık gelen yetişkinler.
3. **Sonraki aday:** Türk dizisi, müzik ve kültürüyle ilgilenen öğrenenler.
4. **İlk MVP dışında:** Üniversite/sınav ve kurumsal dil eğitimi gibi ayrı müfredat ve değerlendirme gerektiren segmentler.

### 3.3 İlk gelir merdiveni

| Basamak | Ürün | Ücret durumu |
|---|---|---|
| Ücretsiz | Kısa örnek ders, temel yönlendirme, sınırlı açık etkinlik/duyuru | Ücretsiz; kullanıcıya tek başına fayda verir |
| Ücretli çekirdek | Dört haftalık küçük grup konuşma kohortu veya doğrulandıktan sonra aylık kulüp üyeliği | Pilotla test edilecek; otomatik yenileme varsayılan olmayacak |
| Ek gelir | 4/8 ders birebir paketleri | Kurucu kapasitesi ve kapsamı açıkça belirtilir |
| İsteğe bağlı ek | Tema materyali veya kapsamı belirli özel ders/materyal talebi | Hazırlama süresi ve teslim sınırı fiyatlandırılır |

**Fiyat kararı bugün verilmez.** Önce gerçek ödeme, devam ve öğretmen emeği ölçülür. Ücretsiz deneme kullanıcıyı fark ettirmeden ücretli aboneliğe geçirmez.

### 3.4 İlk sürümde yapılmayacaklar

- Her seviyede tam kapsamlı ders platformu ve mobil uygulama
- Açık sosyal medya akışı ve sınırsız kullanıcı üretimli içerik
- Eğitmen pazaryeri ve kullanıcılar arası ödeme
- Moderasyonu olmayan sesli/topluluk odaları
- Sınırsız birebir öğretmen mesajlaşması
- Sertifika veya resmî CEFR yeterliği iddiası
- Pilot doğrulanmadan karmaşık puan, kredi ve rozet ekonomisi

## 4. Aşama planı ve tamamlanma ölçütleri

Süreler tahminidir; kullanıcı bulma ve kurucu kapasitesine bağlıdır. Bir aşama, teslimatı ve karar kapısı tamamlanmadan sonraki aşamaya geçmez.

### Aşama 00 — Proje temeli ve karar kaydı

**Amaç:** Kapsamı ve karar sahipliğini sabitlemek.

**İşler:**
- Tek ürün hedefi, birincil kitle, kapsam dışı işler ve mevcut kaynak deposunu kaydet.
- Karar günlüğü tut: karar, gerekçe, kanıt, tarih, geri dönüş maliyeti.
- Görüşme, ödeme ve topluluk açılışında kullanılacak veri/mahremiyet sınırlarını belirle.

**Çıktı:** Bu yol haritası ve karar kaydı.  
**Durum:** Bu planla tamamlandı.  
**Çıkış ölçütü:** İlk sürümün neyi kanıtlayacağı ve neyi yapmayacağı açık.

### Aşama 01 — Mevcut proje denetimi

**Amaç:** Depodaki ürün, kod, deneyim ve riskleri bilmek.

**İşler:**
- Uygulama rotaları, teknoloji, build, giriş/rol, veri ve mevcut içerikleri incele.
- Çalışan, kısmi, demo veya yalnızca taslak özellikleri ayır.
- Erişilebilirlik, güvenlik, gizlilik, ürün akışı ve dağıtım açıklarını kaydet.

**Çıktı:** Aşama 01 denetim raporu.  
**Durum:** Tamamlandı.  
**Çıkış ölçütü:** Yeni ürün kararları mevcut kodun gerçek durumuna dayanıyor.

### Aşama 02 — Pazar, rakip ve UX araştırması

**Amaç:** İnsanların alternatiflerini ve ödeme ihtimali olan değerleri anlamak.

**İşler:**
- Dil uygulamaları, öğretmen pazar yerleri, kurslar ve topluluk modellerini karşılaştır.
- Hedef segmentleri, gerçek yaşam işlerini ve öğrenme engellerini ayır.
- Ücretli değeri canlı öğretmen zamanı, yapılandırılmış materyal, devamlılık ve geri bildirim olarak hipotezle.
- Landing bilgi mimarisi, görsel yön, mobil kullanım ve erişilebilirlik koşullarını belirle.

**Çıktı:** Aşama 02 araştırma raporu.  
**Durum:** Tamamlandı.  
**Çıkış ölçütü:** Tek bir ilk teklif ve onu doğrulayacak deney seçilmiş durumda.

### Aşama 03 — Problem doğrulama ve teklif testi

**Amaç:** Ürün inşa etmeden önce problemin ve ilk teklifin gerçekliğini sınamak.

**İşler:**
- 10 görüşme hedefle: 6 partner/aile bağlamı, 4 Türkiye’de yaşam bağlamı.
- Son 30 gündeki somut konuşma olaylarını, mevcut çözümleri, bırakma nedenlerini ve gerçek ödeme davranışını sor.
- İki mesajı test et: aile/partner Türkçesi ve günlük yaşam Türkçesi.
- Adaylarla dört haftalık ücretli küçük grup teklifini, takvim ve gerçek taahhüt üzerinden sınay.
- Geri bildirimde kullanıcı izni ve güvenli not saklama uygula; toplu spam yapma.

**Çıktı:** Kodlanmış görüşme bulguları, mesaj testi ve devam/düzelt/durdur kararı.  
**Durum:** Plan hazır; saha çalışması yapılmadı.  
**Çıkış kapısı:** En az 10 nitelikli görüşme; tekrar eden somut problem; pilot için gerçek takvim/ödeme taahhüdü; kurucu iş yükünün ölçülebilir olması.

**Karar:**
- **Devam:** Ücretli pilot teklifini çalıştır.
- **Düzelt:** Sadece bir değişkeni değiştir (segment, tema, seviye, saat veya format) ve yeniden test et.
- **Durdur/konumlandırmayı değiştir:** Problem veya taahhüt sinyali yoksa ücretli topluluk geliştirmesine geçme.

### Aşama 04 — Ürün gereksinimleri ve hizmet tasarımı

**Amaç:** Saha kanıtını uygulanabilir ürün ve hizmet kurallarına çevirmek.

**İşler:**
- Kullanıcı yolculuğu: ziyaret → örnek ders → ilgi bildirimi → değerlendirme → pilot kaydı → katılım → takip → yenileme.
- Sayfa ve işlev envanteri, kullanıcı hikâyeleri, durumlar ve kabul ölçütleri yaz.
- Ücretsiz/ücretli sınırları, içerik erişim süresi, kulüp kontenjanı, iptal/telafi ve destek yanıt sınırlarını belirle.
- İlk etapta mevcut toplantı/topluluk/ödeme çözümlerini kullanmanın maliyet ve riskini kıyasla; her şeyi özel geliştirme.

**Çıktı:** MVP ürün gereksinimi, akış diyagramı, kabul ölçütleri ve kapsam dışı listesi.  
**Durum:** Planlama girdileri mevcut; kullanıcı doğrulaması sonrası nihai hale getirilecek.  
**Çıkış ölçütü:** Her ücretli vaadin arkasında teslim edilebilir operasyon adımı var.

### Aşama 05 — Eğitim yöntemi ve içerik tasarımı

**Amaç:** Her dersin iletişim sonucunu ve öğretim kalitesini tanımlamak.

**İşler:**
- Başlangıç pilotu için A1/A2 sınırını ve ön koşulları belirle.
- Ünite şablonu oluştur: iletişim hedefi, doğal diyalog, kelime/kalıp, dinleme/transkript, kontrollü pratik, üretim görevi, geri bildirim ve tekrar.
- Temaları pilot hedef kitlenin gerçek durumlarından seç: tanışma, partnerin ailesi, yemek/misafirlik, hafta sonu/plan.
- CEFR “yapabilirim” hedeflerini referans olarak kullan; mini testleri resmî seviye sertifikası gibi sunma.
- İngilizce açıklamayı sade tut; Türkçe örnekleri ve sesleri açıkça ayır. Her sesli içerik için transkript, hız kontrolü ve sessiz alternatif ekle.
- Öğretmen düzeltme biçimini belirle: akışı bölmeden not alma, seçilmiş örnekleri sonradan açıklama, öğrenci onayıyla bireysel geri bildirim.

**Çıktı:** Onaylanmış pilot müfredatı ve içerik paketi.  
**Durum:** Mevcut uygulamada A1 materyal örnekleri var; pilot müfredatı henüz ürün kararı değil.  
**Çıkış ölçütü:** Başka bir öğretmen de hedefi, ölçme biçimini ve oturum akışını anlayıp uygulayabilir.

### Aşama 06 — Marka, görsel sistem ve UI/UX

**Amaç:** Güven veren, yetişkin, mobil ve erişilebilir bir deneyim kurmak.

**İşler:**
- Mevcut renk, tipografi, komponent ve navigasyonu denetle; sıfırdan tasarlamak yerine tutarlı biçimde iyileştir.
- Tasarım sistemi: renk tokenları, yazı boyutları, aralık, kart, buton, form, durum, odak ve hata biçimleri.
- Ana sayfa ve üç temel rota: öğrenme seçenekleri, kurslar, topluluk/kulüp.
- Öğrenci akışları: örnek ders, hedef/seviye yönlendirme, kulüp ayrıntısı, kayıt/ödeme öncesi özet, hesap/iptal.
- 360px mobil, tablet ve geniş ekran; klavye; ekran okuyucu; büyütme; kontrast ve Türkçe karakter kontrolü.
- Portföy görselini kopyalama; ürünün kendi fotoğraf, metin ve bileşen dilini oluştur.

**Çıktı:** Tıklanabilir prototip ve uygulama bileşen/görsel kuralları.  
**Durum:** İlk İngilizce vitrin prototipi mevcut; tam kullanıcı akışı ve tasarım sistemi tamamlanmadı.  
**Çıkış ölçütü:** Beş hedef kullanıcı prototipte örnek derse ve kulüp değerine yardımsız ulaşabiliyor; önemli görevlerde erişilebilirlik engeli yok.

### Aşama 07 — MVP geliştirme

**Amaç:** Doğrulanmış teklifi güvenilir bir hizmet olarak sunmak.

**MVP kapsamı:**
- İngilizce tanıtım; ücretsiz A1 örnek ders ve açık kapsamlı başlangıç yönlendirmesi.
- Tek pilot seviyesi/tema için ders materyalleri.
- Üyelik/ödeme durumu, kayıt, etkinlik takvimi ve katılım listesi.
- Öğretmen/operatör için kulüp planı, katılımcı listesi ve takip notu.
- Basit e-posta/duyuru izni ve kullanıcı hesabı gerekiyorsa güvenli kimlik doğrulama.
- Ücretli erişimin sunucu tarafında doğrulanması; yalnızca gizli URL ile erişim verme.
- Analitik olayları: örnek başladı/tamamlandı, pilot ilgisi, kayıt, ödeme, oturum katılımı, iptal, yenileme.

**Kapsam dışı:** Forum feed’i, öğrenci DM, kullanıcı dosya/ses paylaşımı, uygulama içi video altyapısı, otomatik eğitmen pazaryeri.  
**Çıktı:** Pilot kullanımına hazır MVP.  
**Durum:** Henüz geliştirme aşamasına geçilmedi.  
**Çıkış ölçütü:** Kayıt ve erişim akışı, destek/iade durumu, analitik ve operatör prosedürü uçtan uca denenmiş.

### Aşama 08 — Kalite, güvenlik, gizlilik ve ödeme hazırlığı

**Amaç:** Gerçek kullanıcı ve tahsilata geçmeden önce hata ve kötüye kullanım riskini azaltmak.

**İşler:**
- Ana görevleri masaüstü/mobil tarayıcıda kontrol et; form hataları, boş durum, yenileme ve bağlantı hatalarını incele.
- WCAG 2.2 AA hedefiyle kontrast, klavye, odak, başlık, form etiketleri, ses transkripti ve dokunma alanlarını kontrol et.
- Rol ve erişim denetimi, ücretli içerik yetkisi, oturum güvenliği, rate limit, loglarda kişisel veri ve yedekleme kurallarını gözden geçir.
- Topluluk açılacaksa raporla/engelle/moderasyon kuyruğu, karar kaydı, itiraz ve etkinlik davranış kurallarını tamamla.
- Ödeme sağlayıcısı uygunluğu, ücret, para birimi, yurt dışı tahsilat, fatura/vergi, tüketici bilgilendirmesi, iade ve abonelik iptalini doğrula.
- Gizlilik, şartlar, çerez/analitik, veri erişim/silme ve saklama süresi metinlerini uzman desteğiyle kontrol et.

**Çıktı:** Pilot öncesi kalite ve operasyon kontrol listesi, kritik hata yok kararı.  
**Durum:** Kod denetimi ve tasarım hedefleri var; tam ürün akışı henüz yok.  
**Çıkış ölçütü:** Ödeme veya kullanıcı verisini etkileyen kritik açık bulunmuyor; yasal/operasyon sorumlulukları anlaşılır.

### Aşama 09 — Ücretli pilot işletimi

**Amaç:** Ürünün öğrenme değerini, ödeme isteğini ve kurucu iş yükünü gerçek kullanımda ölçmek.

**Öneri:** 4 hafta, 4–6 kişi/grup, haftada bir 50 dakika; bir seviye ve tek ana tema ailesi. 1 veya 2 kohort kapasiteye göre. Her hafta bir tema kartı; ön hazırlık 5–10 dakika; oturum sonrası kısa not ve sınırlı öğretmen geri bildirimi.

**İşletim:**
- Başlangıçta hedef ve seviye kısa görüşmesi.
- 48 saat önce konu kartı, açık saat dilimi ve katılım bilgisi.
- Canlı oturum: 5 dk ısınma, 8 dk hedef dil, 25 dk rehberli pratik, 7 dk geri bildirim, 5 dk kapanış.
- 24 saat içinde özet, ifadeler ve sonraki görev.
- Varsayılan olarak oturum kaydı yok; alınacaksa amaç, saklama ve rıza önceden belirlenir.
- Öğretmen hazırlık, canlı ders, takip ve moderasyon saatlerini kaydeder.

**Çıktı:** Katılım, öğrenme kanıtı, ödeme/yenileme, memnuniyet ve iş yükü raporu.  
**Durum:** Taslak hazır; yürütülmedi.  
**Çıkış ölçütü:** Gerçek ödeme, düzenli katılım, öğrenme çıktısı, yenileme/sonraki ürün ilgisi ve sürdürülebilir kurucu saat ücreti birlikte değerlendirilir.

### Aşama 10 — Devam, düzeltme veya durdurma kararı

**Devam:** Aynı kullanıcılar tekrar satın alıyor/yeniliyor, oturum katılımı ve öğretmen iş yükü sürdürülebilir, belirli içerik ve seviye net talep görüyor. Sırada tekrar edilebilir kohort ve ücretli materyal.

**Düzelt:** Fayda var ancak saat, grup boyu, seviye eşleşmesi, geri bildirim kapsamı veya fiyat sorunlu. Bir seferde bir ana değişken test edilir.

**Durdur/yeniden konumlandır:** Gerçek taahhüt ve katılım oluşmuyor, ücretsiz alternatifler ihtiyacı yeterince karşılıyor veya hizmetin kurucu emeği gelirle karşılanmıyor. Daha büyük yazılım yatırımı yapılmaz.

## 5. Deney ve ölçüm sistemi

| Deney | Örnek / süre | Ana metrik | Karar için kanıt |
|---|---|---|---|
| Problem görüşmesi | 10 yetişkin, 25–35 dk | Son 30 gün içinden somut sorun, mevcut çözüm/ödeme davranışı | Aynı güçlü ihtiyaç birden fazla bağımsız kişide tekrar ediyor |
| Mesaj testi | İki segment mesajı, uygun trafik | Mini ders tamamlama ve pilot ilgi oranı | Kanal/segment ayrımıyla birlikte yeterli ham sayı; istatistiksel iddia yok |
| Ücretsiz mini ders | 10–20 kullanıcı | Başlama/tamamlama ve sonraki adıma geçiş | Kullanıcı dersin ne öğrettiğini kendi sözleriyle anlatabiliyor |
| Ücretli pilot | 4–6 kişilik grup(lar), 4 hafta | Gerçek ödeme, devam, iptal, yenileme, öğretmen saati | Tek seferlik beğeni değil, katılım/tekrar taahhüdü |
| Birebir ek paket | Pilot katılımcıları arasından | Paket satın alma ve hazırlama/teslim süresi | Kurucu kapasitesi başına pozitif ve sürdürülebilir gelir |

**İzlenecek temel göstergeler:** uygun ziyaretçi, örnek derse başlama/tamamlama, görüşme rezervasyonu, pilot başvuru, ücretli kayıt, ilk oturuma katılım, dört hafta devamı, iptal sebebi, tekrar satın alma, iade, support/moderasyon süresi ve öğretmen toplam emeği.

## 6. İş, rol ve karar yönetimi

| Rol | İlk dönemde sorumluluk |
|---|---|
| Kurucu / Türkçe öğretmeni | Ürün sahibi, ders ve kulüp hostu, geri bildirim, kapasite/fiyat kararı |
| Teknik uygulama | Mevcut uygulama iyileştirme, erişim/ödeme/analitik, teknik kalite |
| Moderasyon | İlk pilotta kurucu; kullanıcı desteği ve davranış prosedürü yazılı |
| Dış uzman desteği | Ödeme, vergi, tüketici şartları ve veri/gizlilik metinleri gerektiğinde doğrulama |
| Öğrenci | Topluluk kurallarına uyma, gönüllü geri bildirim; moderatör yetkisi verilmez |

Öğrenci hostluğu daha sonra denenirse görev sınırı, eğitim ve yetki iptali tanımlanır; dil doğruluğu ve yaptırım yetkisi kurucuda kalır.

## 7. Ana riskler ve azaltma yolları

| Risk | Erken sinyal | Azaltma |
|---|---|---|
| Talep varsayımı gerçek çıkmaz | Görüşmede somut yakın dönem örneği ve taahhüt yok | Kodlamayı ve ücretli MVP’yi durdur; segment veya kullanım işini değiştir |
| Ücretsiz deneyim var, ödeme yok | Ücretsiz katılım iyi, ücretli yer/ön ödeme yok | Ücretli değeri, güveni ve hedefi yeniden test et; ücreti otomatik düşürme |
| Kurucu tükenmesi | Hazırlık ve takip, ders saatini aşıyor | Tema şablonları, grup sınırı, hizmet kapsamı ve seans ritmi |
| Toplulukta güvenlik sorunu | Rapor, taciz veya istenmeyen mesajlar | Açık feed’i ertele; küçük moderasyonlu grup, rapor/engelleme ve olay akışı |
| Seviye karışıklığı | Farklı seviyeler aynı etkinlikte konuşamıyor | Ön değerlendirme, açık seviye aralığı, uygun gruba yönlendirme |
| Abonelik güven kaybı | İptal/yenileme koşulları anlaşılmıyor | Fiyat, yenileme, iptal, iade ve erişim süresini ödeme öncesi açık göster |
| Eğitim iddiası yanlış anlaşılır | Kullanıcı mini testi sertifika sanıyor | “Başlangıç yönü” de; resmî sertifika olmadığını açıkça belirt |
| Proje gereğinden erken büyür | Talep kanıtı olmadan büyük sosyal/LMS işleri | Aşama kapıları ve kapsam dışı listeyi koru |
| Teknik paket büyüklüğü | Build’de 500 kB üzeri ana chunk uyarısı | İlk pilot öncesi gerçek performans ölç; ihtiyaç varsa route-level code splitting |

## 8. Tasarım ve içerik kabul ölçütleri

- Her sayfada kullanıcı tek bir sonraki eylemi anlayabilmeli.
- Ücretsiz, ücretli, taslak ve henüz açık olmayan özellikler birbirinden açıkça ayrılmalı.
- Hiçbir düğme açılmayan satın alma, rezervasyon veya içerik sözü vermemeli.
- Mobilde ana görevler yatay taşma olmadan tamamlanmalı.
- Metin kontrastı, klavye erişimi, görünür odak, form etiketleri ve hata açıklamaları kontrol edilmeli.
- Sesli içerik için transkript; otomatik oynatma yok; hız kontrolü planlanmalı.
- Sahte öğrenci sayısı, yorum, başarı yüzdesi, son tarih veya indirim kullanılmamalı.
- İngilizce tanıtım metni basit ve açık olmalı; ders materyali Türkçe hedefiyle tutarlı olmalı.

## 9. Zaman ve kaynak tahmini

Bu bir sıralama tahminidir, taahhüt tarihi değildir. Gerçek takvim, haftalık kurucu zamanına ve katılımcı bulma hızına göre güncellenir.

| Dönem | Odak | Tahmini aralık |
|---|---|---|
| Hazırlık | Proje ve araştırma raporları, mevcut prototip | Tamamlandı |
| Doğrulama | Görüşme ve mesaj testi | 2–4 hafta |
| Ürün/hizmet tanımı | Pilot akış, içerik, politika, tasarım prototipi | 2–3 hafta |
| MVP geliştirme ve QA | Öncelikli dijital akış + erişim/analitik | 3–6 hafta |
| Pilot | Dört haftalık kohort ve ölçüm | 4 hafta |
| Karar ve yineleme | Sonuçları sentezle, değiştir veya genişlet | 1–2 hafta |

Bir kişi aynı anda öğretmen, içerik üreticisi ve teknik ürün sahibi ise süreler uzayabilir. Ücretli müşteri tarihi vaat edilmemelidir.

## 10. Yakın sonraki adımlar

1. Bu planı ana referans olarak kabul etmek ve güncelleme günlüğünü aynı belgede tutmak.
2. Aşama 03’teki görüşme notu şablonunu kullanarak uygun 10 katılımcıyı belirlemek; hiçbirine otomatik/toplu mesaj göndermemek.
3. İlk görüşmeleri yapmak ve son 30 günlük davranışları anonim kodlarla kaydetmek.
4. Bulgular çıkmadan ücretli ürün inşa kapsamını kilitlememek.
5. Devam kararı çıkarsa pilot şartlarını, zaman dilimini, gerçek ödeme biçimini ve iade/iptal politikasını netleştirmek.
6. Ödeme açılmadan önce ödeme sağlayıcısı, vergi ve tüketici yükümlülüklerini doğrulamak.

## 11. Nihai karar özeti

Bugün tamamlanmış olan şey **araştırma, denetim, doğrulama tasarımı ve ilk web prototipidir**. Henüz tamamlanmamış olan şey **ürünün pazarda doğrulanması, ücretli pilotun çalıştırılması, canlı topluluk ve ticari lansmandır**. Bu ayrım korunmalıdır.

Önerilen sıralama: **önce 10 gerçek kullanıcı görüşmesi → sonra teklif ve ücretli taahhüt testi → ardından dar kapsamlı MVP → güvenlik/erişilebilirlik/ödeme hazırlığı → dört haftalık ücretli pilot → veriye dayalı devam/düzelt/durdur kararı.**

İlk kullanıcı taahhüdü görülmeden büyük LMS, sosyal ağ veya kapsamlı abonelik sistemi geliştirmek doğru yatırım değildir.
