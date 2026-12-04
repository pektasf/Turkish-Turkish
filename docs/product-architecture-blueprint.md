# Türkçe Akademi — Ürün ve Teknik Mimari Blueprint

**Durum:** Uygulama öncesi mimari karar dokümanı
**Kural:** Bu belge onaylanmadan yeni ürün özelliği, yeni sayfa veya yeni veri modeli geliştirilmez.
**Kapsam:** Landing page, navigasyon, öğrenme rotası, profil, topluluk, ücretsiz/ücretli kullanıcılar, öğretmen desteği ve yayın öncesi kalite kapısı.

## 1. Ürün tezi

Türkçe Akademi, yabancıların Türkçeyi gerçek hayat bağlamında öğrenmesini sağlayan **öğrenme rotası merkezli** bir üründür. Ürünün merkezi bir sosyal ağ, video kurs vitrini veya yalnızca öğretmen rezervasyon sistemi olması hedeflenmez.

Ana döngü:

```text
Keşfet → Seviyeni anla → Örnek dersi dene → Rota oluştur →
Beceri çalış → İlerlemeni gör → Tekrar et → Gerekirse destek al
```

Ürün sıralaması bilinçli olarak şöyledir:

1. Öğrenme çekirdeği
2. İlerleme ve tekrar
3. Profil ve gizlilik
4. Davetli topluluk
5. Öğretmen desteği
6. Ticari ve canlı eğitim katmanı

Topluluk, ödeme veya yapay zekâ özellikleri öğrenme çekirdeğinin önüne geçmez.

## 2. Hedef kullanıcılar

### 2.1 Ziyaretçi

Ürünü keşfeder, ücretsiz not okur, seviye testini çözer ve girişsiz örnek dersi dener. Ziyaretçiden gereksiz kişisel veri istenmez.

### 2.2 Ücretsiz üye

OAuth ile giriş yapar. A1 başlangıç rotasını, test geçmişini, yazma/konuşma pratiğini ve temel profil alanını kullanır. İlerleme server-side kaydedilir.

### 2.3 İlerleyen üye

Bir rotadaki dersleri ve beceri kanıtlarını tamamladıkça sonraki ünite/level erişimi açılır. Üst seviye erişimi yalnızca tamamlanan ders sayısına bağlanmaz.

### 2.4 Destekli/ücretli üye

Ücretsiz öğrenme çekirdeğine ek olarak öğretmen geri bildirimi, canlı ders, atanmış sınıf veya başka açıkça tanımlanmış hizmetleri alır. Ücretli üyelik “daha yüksek CEFR sonucu” veya otomatik sertifika anlamına gelmez.

### 2.5 Öğretmen

Yalnızca atanmış sınıf veya atanmış öğrenci kapsamını görür. Genel öğrenci verisine erişemez. Öğretmen yetkisi içerik editörü veya yönetici yetkisi değildir.

### 2.6 Yönetici / moderatör

Operasyonel veriyi, içerik yayın durumunu ve moderasyon kuyruğunu görür. Her erişim hassas veri ve audit sınırlarıyla ayrılmalıdır.

## 3. Bilgi mimarisi

```text
Public
├── /
├── /dersler
├── /seviye-testi
├── /mufredat
├── /notlar
└── /topluluk              (açıklama/önizleme; içerik akışı değil)

Learning
├── /ogrenme
│   ├── ?level=A1
│   ├── ?unit=a1-1
│   └── ?lesson=a1-tanisma
├── /yazma
└── /konusma

Member
├── /ogrenci-paneli
├── /profil
├── /ilerleme               (gerekirse panel içine gömülebilir)
├── /tekrar
└── /topluluk/sinif/:id     (yalnız davetli üyelik)

Support / commerce
├── /destek
├── /ogretmen
├── /planlar
└── /odeme

Operations
├── /yonetim
├── /yonetim/basvurular
├── /yonetim/icerik
└── /yonetim/moderasyon
```

### 3.1 Birincil navigasyon

Public header’da en fazla beş ana hedef:

- Dersler
- Öğrenme alanı
- Müfredat
- Notlar
- Seviyeni ölç

Member header’da:

- Öğrenme
- Kaldığın yerden devam et
- İlerleme
- Topluluk
- Profil

Ücretli kullanıcıya ayrıca “Destek” veya “Öğretmenim” gösterilir; ödeme menüsü ana navigasyonu domine etmez.

### 3.2 Sayfa görevleri

| Sayfa | Tek ana görev | Birincil CTA |
|---|---|---|
| Landing | Değeri ve ilk adımı anlatmak | Üye olmadan dene |
| Dersler | Ders modellerini anlamak | Başvuru / örnek derse başla |
| Seviye testi | Başlangıç noktası önermek | Rotanı oluştur |
| Müfredat | Rota ve önkoşulları anlamak | A1 rotasını aç |
| Öğrenme | Ders çalışmak ve tamamlamak | Devam et |
| Öğrenci paneli | Sonraki işi seçmek | Kaldığın yerden devam et |
| Profil | Hesap ve tercihleri yönetmek | Tercihleri güncelle |
| Topluluk | Güvenli erişim modelini anlamak | Davet bekle / sınıfa git |
| Destek | Öğretmen desteğini anlamak | Görüşme planla |

Her sayfa tek ana görevi korur. Aynı ekranda çok sayıda eşit ağırlıklı CTA kullanılmaz.

## 4. Öğrenme domain modeli

### 4.1 İçerik hiyerarşisi

```text
Level
└── Unit
    └── Lesson
        └── Activity
            └── Attempt
                └── Evidence
```

### 4.2 İçerik nesneleri

`Level` yayınlanan seviye ve erişim koşuludur.
`Unit` hedef, kelime alanı, dil yapısı ve dört beceri çıktısını taşır.
`Lesson` tek bir iletişim hedefi etrafında ilerler.
`Activity` dinleme, okuma, konuşma, yazma veya nesnel mini pratik olabilir.
`Attempt` kullanıcının bir etkinlik denemesidir.
`Evidence` beceri, kriter, rubrik sürümü ve içerik sürümü ile ilişkilendirilmiş kanıttır.

### 4.3 Tamamlanma durumları

Bir içerik şu durumları ayrı ayrı taşımalıdır:

```text
not_started
in_progress
completed
needs_review
locked
unavailable
```

`completed` yalnızca ders açıldı anlamına gelmez. Server-side tamamlanma kriterleri karşılanmalıdır. Açık uçlu yazma/konuşma etkinlikleri otomatik CEFR yeterliliği iddia etmez.

### 4.4 Seviye geçişi

- Seviye testi `recommendedLevel` üretir; resmi seviye belgesi üretmez.
- Bir sonraki seviye için içerik yayın durumu + önceki seviyenin minimum kanıt paketi gerekir.
- A1 pilotunda örnek kanıt paketi: dört beceri etkinliği, minimum içerik sürümü ve gerekirse uzman incelemesi.
- Kullanıcıya kilit nedeni açıkça gösterilir.
- Kullanıcı her zaman mevcut seviyesindeki tekrar ve destek içeriklerine dönebilir.

## 5. Ücretsiz ve ücretli yetki matrisi

| Yetki | Ziyaretçi | Ücretsiz üye | Destekli üye | Öğretmen |
|---|---:|---:|---:|---:|
| Landing / notlar | ✓ | ✓ | ✓ | ✓ |
| Girişsiz örnek ders | ✓ | ✓ | ✓ | ✓ |
| A1 öğrenme rotası | örnek | ✓ | ✓ | atanan kapsam |
| İlerleme kaydı | local geçici | ✓ | ✓ | atanmış öğrenciler |
| Test geçmişi | e-posta ile sınırlı | ✓ | ✓ | atanmış kapsam |
| Yazma/konuşma pratiği | temel | ✓ | ✓ | geri bildirimli |
| Profil | – | ✓ | ✓ | ✓ |
| Davetli topluluk | – | davetle | plan/davetle | atanmış sınıf |
| Öğretmen geri bildirimi | – | – | plan kapsamına göre | ✓ |
| Canlı ders | – | – | satın alınmış/atanmış | ✓ |
| Yönetim ve moderasyon | – | – | – | role bağlı |

**Kural:** Yetki kontrolü yalnız frontend’de yapılmaz. Her korumalı query/mutation server-side role, membership, entitlement ve resource ownership kontrolü yapar.

## 6. Profil ve gizlilik mimarisi

Profil ilk aşamada şu alanları taşır:

- Görünen ad veya takma ad
- Arayüz dili
- Öğrenme hedefi
- Başlangıç seviyesi
- Bildirim tercihi
- Veri görünürlüğü
- Hesap oluşturma yöntemi

Varsayılan olarak gerçek ad, yaş, adres, telefon, milliyet veya sağlık bilgisi istenmez.

### Guest merge

Girişsiz örnek ilerleme hesaba aktarılırken yalnızca örnek dersin tamamlanma durumu ve minimal ilerleme taşınır. E-posta, serbest metin veya hassas form verisi localStorage’a konmaz.

### Veri yaşam döngüsü

- Kullanıcı verisini görüntüleme
- Dışa aktarma
- Silme talebi
- Hesabı kapatma
- Misafir ilerlemesini birleştirme

Bu akışlar gerçek backend sözleşmesi olmadan UI’da “tamamlandı” gibi gösterilmez.

## 7. Topluluk mimarisi

İlk pilotun minimum modeli:

```text
classes
channels
memberships
posts
comments
reports
blocks
notifications
audit_events
```

### 7.1 İlk pilot sınırı

- Yalnızca davetli sınıf ve kanal içi metin gönderisi
- Tek katman yorum
- Raporlama, engelleme, mute ve audit
- Varsayılan görünürlük sınıf/kanal içi
- Dosya, ses, video, DM ve public profile yok
- Genel arama ve herkese açık sosyal akış yok

### 7.2 Moderasyon kuralı

Raporlama ve işlem audit’i hazır değilse public post açılmaz. Moderasyon kararı; kategori, gerekçe, aktör, zaman ve ilgili içerik ile kaydedilir.

## 8. Teknik katmanlar

### 8.1 Client

- React route shell
- Public shell: header, mobile menu, footer, CTA sistemi
- Learning shell: route summary, timeline, lesson dialog, progress state
- Member shell: dashboard, profile, progress, community access
- UI state ile domain state ayrımı
- URL state için canonical parse/serialize fonksiyonları

### 8.2 API

- tRPC router’ları domain bazında ayrılır:
  - `auth`
  - `catalog`
  - `lessonProgress`
  - `skillEvidence`
  - `profile`
  - `community`
  - `entitlements`
  - `admin`
- Zod input/output sözleşmeleri
- PII’siz hata mesajları ve loglar
- Idempotent mutation’lar
- Rate limit ve payload sınırı

### 8.3 Database

İlk P1 migration seti:

```text
profiles
learner_progress
skill_evidence
learning_events
```

Topluluk migration seti ayrı fazda:

```text
classes
channels
memberships
posts
comments
reports
blocks
notifications
audit_events
```

Ödeme/entitlement için gerçek sağlayıcı seçilmeden tablo sözleşmesi dondurulmaz. `entitlements` ve plan modeli sağlayıcının webhook/idempotency davranışıyla birlikte tasarlanır.

## 9. URL ve geçiş sözleşmesi

- `/ogrenme` kanonik öğrenme shell’idir.
- `?level=A1&unit=...&lesson=...` parse edilebilir ve refresh sonrası yeniden kurulabilir.
- Ders açılışı `pushState`, kanonik düzeltme `replaceState`, Back/Forward `popstate` kullanır.
- Modal kapanınca tetikleyici elemana focus geri döner.
- Yeni route açılırken scroll üstten başlar; aynı sayfadaki anchor geçişi smooth scroll kullanır.
- Mobil menü açılırken `aria-expanded`, focus görünürlüğü ve Escape davranışı zorunludur.

## 10. Tasarım sistemi kararları

### Tipografi

- Fraunces: başlık, seviye, editoryal vurgu
- DM Sans: gövde, form, navigasyon, durum metinleri
- Dekoratif el yazısı: yalnız düşük yoğunluklu imza alanları

### Renk ve yüzey

- Lacivert: güven, navigasyon, tamamlayıcı yüzey
- Krem/paper: öğrenme ve okuma yüzeyi
- Safran: ilerleme, vurgu, aktif adım
- Kiremit: sıcaklık ve insan teması
- Zeytin: başarı ve güvenli tamamlanma

### Hareket

- Animasyon mesajı destekler, bilgi taşıyan tek kaynak değildir.
- Reduced motion’da geçişler kaldırılır veya minimal hale gelir.
- Hover yalnız pointer cihazlarda ek faydadır; dokunmatik için gerekli değildir.

## 11. Uçtan uca test kapısı

### Navigation

- Bütün public linkler doğru route’a gider.
- Mobil menü aç/kapat, Escape, focus ve route değişimi çalışır.
- Footer linkleri boş anchor’a gitmez.
- Back/Forward ve refresh URL state’i korur.

### Learning

- Guest sample tamamlanabilir.
- Üye ilerlemesi server’dan gelir.
- Kilitli içerik doğrudan URL ile tamamlanamaz.
- Idempotent completion duplicate üretmez.
- Sonraki ders katalog sırasından hesaplanır.

### Profile

- Girişsiz kullanıcı güvenli giriş kapısı görür.
- Üye yalnız kendi verisini görür.
- Guest merge yalnız minimal örnek ilerlemeyi taşır.
- Çıkış sonrası cache ve korumalı query’ler temizlenir.

### Community

- Davetsiz kullanıcı içerik akışını göremez.
- Üyelik ve kanal kapsamı server-side doğrulanır.
- Rapor/block/mute olmadan public post açılmaz.
- Moderasyon işlemi audit’e yazılır.

### Responsive / accessibility

- 320, 375, 768, 1024 ve 1440 px
- Klavye ile tam akış
- Dialog focus trap ve focus return
- `prefers-reduced-motion`
- 200% zoom
- Ses yokken transkript/alternatif
- Axe kritik hata yok

### Quality gate

```text
pnpm check
pnpm test
pnpm build
HTTP route smoke test
Mobil manuel kontrol
Klavye manuel kontrol
Demo dürüstlüğü kontrolü
```

Bir madde başarısızsa bir sonraki ürün fazına geçilmez.

## 12. Mimari karar kaydı

### Karar 1 — Öğrenme rotası merkezdir

Topluluk ve ücretli özellikler öğrenme rotasının yerine geçmez.

### Karar 2 — Ücretli katman destek hizmetidir

Ücretli kullanıcıya temel öğrenme çekirdeğini yapay biçimde kapatmak yerine öğretmen geri bildirimi, canlı ders ve atanmış sınıf gibi ölçülebilir hizmet verilir.

### Karar 3 — Seviye erişimi yalnız skor değildir

Test skoru öneri üretir; ilerleme, beceri kanıtı, içerik sürümü ve gerektiğinde uzman kontrolü erişim kararına katılır.

### Karar 4 — Topluluk kapalı pilot başlar

Moderasyon ve güvenlik araçları olmadan public sosyal akış açılmaz.

### Karar 5 — Önce sözleşme, sonra UI

Her yeni ekran için önce kullanıcı görevi, yetki matrisi, veri kaynağı, hata durumu, mobil davranış ve kabul testi yazılır; sonra geliştirme yapılır.

## 13. Geliştirmeye başlama koşulu

Aşağıdakiler yazılı olarak netleşmeden kod geliştirmeye devam edilmez:

- Ürün katmanları ve kullanıcı rolleri
- Sayfa hiyerarşisi ve primary CTA’lar
- Seviye geçiş kriterleri
- Ücretsiz/ücretli yetki matrisi
- Profil ve guest merge veri sınırı
- Topluluk pilot kapsamı
- P1 veri tabloları ve server-side yetki kuralları
- E2E test senaryoları ve kalite kapısı
- Gerçek ödeme/öğretmen hizmetinin sonraki faz kapsamı

Bu blueprint onaylandıktan sonra önce yalnızca **Faz 0 sözleşme ve test altyapısı**, ardından P1 ilerleme modeli uygulanır.
