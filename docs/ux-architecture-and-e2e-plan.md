# Türkçe Akademi — Uçtan Uca UX, Bilgi Mimarisi ve Test Planı

**Tarih:** 2026-12-04
**Kapsam:** Landing page, navigasyon, sayfa hiyerarşisi, öğrenme ilerlemesi, profil, topluluk, ücretsiz/ücretli üyelik sınırları ve yayın öncesi test kapısı.

## 1. Ürün omurgası

Türkçe Akademi’nin ana vaadi tek bir sayfada değil, şu sırayla gerçekleşir:

1. **Keşfet:** Ziyaretçi ana sayfada ne öğrendiğini, kime hitap edildiğini ve ilk adımı görür.
2. **Anla:** `/dersler`, `/mufredat` ve `/notlar` içerik yaklaşımını gösterir.
3. **Ölç:** `/seviye-testi` başlangıç noktasını önerir; sonuç resmî sertifika gibi sunulmaz.
4. **Dene:** `/ogrenme?lesson=a1-1&sample=1` girişsiz örnek akıştır.
5. **Kaydet:** Üye olan kullanıcı örnek ilerlemesini hesabına taşır ve `/ogrenci-paneli` üzerinden devam eder.
6. **İlerle:** Kullanıcı seviye sırasını, beceri kanıtını ve tekrar ihtiyacını görür.
7. **Birlikte kullan:** `/topluluk` davetli/moderasyonlu topluluk için şeffaf bir önizleme ve erişim kapısıdır.
8. **Destek al:** Ücretli katman içerik erişimini değil; öğretmen geri bildirimi, canlı ders ve kişisel destek kapsamını genişletir.

## 2. Sayfa hiyerarşisi

```text
/
├── /dersler                 (genel ders modelleri ve başvuru)
├── /seviye-testi            (placement + beceri testleri)
├── /mufredat                (A1-C1 rota ve önkoşullar)
├── /notlar                  (ücretsiz içerik keşfi)
├── /ogrenme                 (ana öğrenme yüzeyi)
│   └── ?level=A1&unit=...&lesson=...
├── /yazma                   (üretim pratiği)
├── /konusma                 (üretim pratiği)
├── /ogrenci-paneli          (giriş sonrası ilerleme özeti)
├── /profil                  (giriş sonrası kimlik, hedef ve erişim özeti)
├── /topluluk                (davetli/moderasyonlu topluluk kapısı)
└── /yonetim                 (yalnız yönetici)
```

**Global gezinme ilkesi:** Ziyaretçiye en fazla beş birincil seçenek gösterilir: Dersler, Öğrenme alanı, Müfredat, Notlar ve Seviyeni ölç. Giriş sonrası aynı kabukta Öğrenme, İlerlemem, Profil ve Topluluk öne çıkar. Mobil menü bu hiyerarşiyi düz liste olarak değil, “Başla / Öğren / Destek” gruplarıyla göstermelidir.

## 3. Kullanıcı katmanları

| Katman | Girebildiği alanlar | Sınır | Ana CTA |
|---|---|---|---|
| Ziyaretçi | `/`, `/dersler`, `/notlar`, `/mufredat`, `/seviye-testi`, girişsiz A1 örneği | Kalıcı ilerleme ve topluluk yok | Üye olmadan dene |
| Ücretsiz üye | A1 rotası, test geçmişi, yazma/konuşma pratikleri, öğrenci paneli, profil | Davetli topluluk ve öğretmen desteği sınırlı | Kaldığın yerden devam et |
| İlerleyen üye | Önkoşulu tamamlanan seviyeler, beceri özeti, tekrar kuyruğu | Üst seviye içerik yayın durumuna bağlı | Bir sonraki beceriyi çalış |
| Ücretli / destekli üye | Ücretsiz çekirdeğe ek olarak öğretmen geri bildirimi, canlı ders, atanmış sınıf | Ödeme ve hizmet kapsamı ayrıca doğrulanır | Öğretmen desteğini planla |

Ücretli katman hiçbir zaman “daha hızlı CEFR sertifikası” veya otomatik yeterlilik garantisi olarak anlatılmaz. A1–C1 erişimi içerik yayın durumuna ve önkoşullara bağlıdır.

## 4. Seviye ilerleme sözleşmesi

- Seviye testi yalnızca **önerilen başlangıç** üretir.
- A1 rotası ders/ünite sırasıyla açılır; istemci kilidi tek başına güvenlik değildir.
- Bir ders tamamlanması, ilgili etkinliklerin tamamlanması ve server-side katalog/önkoşul kontrolüyle doğrulanır.
- “Tamamlandı” ile “tekrar önerilir” ayrı durumlar olmalıdır.
- Bir üst seviye, yalnız ders sayısına değil; beceri kanıtı, içerik sürümü ve gerektiğinde uzman kontrolüne bağlanmalıdır.
- Kullanıcı her zaman “neden kilitli?” ve “sıradaki küçük adım ne?” sorularının yanıtını görmelidir.

## 5. Landing page kalite sözleşmesi

### Üst bölüm

- İlk ekranda ürünün yabancılara Türkçe öğrettiği anlaşılır.
- Birincil CTA girişsiz örneğe, ikincil CTA seviye testine gider.
- Hero animasyonu mesajın okunmasını engellemez.
- `prefers-reduced-motion` ve klavye odağı korunur.

### Navigasyon ve geçiş

- Desktop ve mobil menü aynı hedefleri sunar.
- Mobil menü açıldığında `aria-expanded`, görünür odak ve kapanma davranışı çalışır.
- İç sayfalarda logo ana sayfaya döner; aktif rota `aria-current="page"` ile belirtilir.
- Scroll anchor’ları gerçek hedeflere gider; sahte `#notlar` ve `#apply` hedefleri boş kalmaz.
- Sayfa geçişlerinde scroll pozisyonu yeni rota için üstten başlar; modal kapandığında tetikleyici odağına döner.

### Kartlar, efektler ve tipografi

- Kartlar aynı bilgi hiyerarşisini kullanır: etiket → başlık → açıklama → eylem.
- Hover efektleri dokunmatik cihazlarda zorunlu bilgi taşımaz.
- Krem/lacivert/safran/kiremit paleti korunur; kontrast kontrolü yapılır.
- Gövde metni minimum okunabilir boyutta kalır; dekoratif Fraunces yalnız başlık ve vurgu için kullanılır.
- 320 px genişlikte yatay taşma ve modal kesilmesi olmamalıdır.

### Footer

Footer; Dersler, Öğrenme alanı, Test merkezi, Notlar, Başvuru, Profil ve topluluk durumunu göstermelidir. “Yakında” özellikleri aktif çalışıyor gibi linklenmemelidir.

## 6. Topluluk mimarisi

İlk pilot herkese açık sosyal akış değildir. Önerilen veri sınırı:

```text
classes → channels → memberships → posts → comments
                         ↘ reports / blocks / notifications / audit_events
```

İlk sürüm yalnız davetli sınıf ve kanal içi metin gönderisi + tek katman yorum açar. Rapor, engelleme, mute, görünürlük ve audit olmadan genel yayın açılmaz. Dosya, ses, video, DM, herkese açık profil ve arama ilk pilotta kapalı kalır.

## 7. Uçtan uca test matrisi

### P0 — dönüşüm ve navigasyon

- Landing page 320/375/768/1440 px’de taşmasız açılır.
- Hero CTA örnek derse, test CTA test merkezine gider.
- Header, footer ve mobil menüdeki her hedef HTTP 200 verir.
- Back/Forward, refresh ve deep-link `/ogrenme?lesson=...` durumunu korur.
- `#apply`, `#notlar` ve ilgili sayfa CTA’ları gerçek hedefe gider.

### P0 — öğrenme

- Girişsiz kullanıcı örnek dersi açar, transkripti görür, mini test/role-play/yazma akışını tamamlar.
- Giriş yapan kullanıcı tamamlanan dersi server-side görür.
- Kilitli ders doğrudan URL ile tamamlanamaz.
- A1-1 tamamlanmadan A1-2 erişimi açılmaz; son derste anlamlı sınır mesajı çıkar.
- Yanlış cevap geri bildirimi ve tekrar deneme çalışır.

### P1 — hesap ve ilerleme

- Ücretsiz üye profilinde hedef, seviye ve ilerleme özeti görünür.
- “Kaldığın yerden devam et” son etkinliğe gider.
- Beceri özeti ders tamamlanma sayısıyla tutarlıdır.
- Test sonucu hesabın geçmişine bağlanır; e-posta ve serbest metin URL/localStorage’a yazılmaz.
- Çıkış sonrası korumalı sayfalar erişim kapısı gösterir.

### P1 — topluluk ve ticari dürüstlük

- Topluluk girişsiz kullanıcıya davetli/moderasyonlu durumunu açıklar.
- Davetsiz kullanıcı özel içeriği göremez.
- Ücretli özellikler aktifmiş gibi gösterilmez; erişim kapsamı açıkça yazılır.
- Moderasyon araçları olmadan public post oluşturma açılmaz.

### Erişilebilirlik ve performans

- Klavye ile tüm CTA, menü ve modal akışları tamamlanır.
- Dialog focus trap, Escape, focus return ve scroll lock doğrulanır.
- `prefers-reduced-motion` animasyonları azaltır.
- Axe kritik ihlal üretmez.
- Build başarıyla tamamlanır; ana bundle uyarısı için code-splitting backlog’a alınır.

## 8. Geliştirme fazları

### Faz 0 — mevcut yüzeyin kapatılması

- Ortak public header/footer bileşeni.
- Mobil menü ve aktif rota sözleşmesi.
- Scroll/anchor/transition testleri.
- Landing CTA ve sahte/boş hedeflerin temizlenmesi.

### Faz 1 — hesap omurgası

- `profiles`, `learner_progress`, `skill_evidence`, `learning_events` migration’ları.
- Profil tercihleri, hedef, seviye ve veri görünürlüğü.
- Guest merge yalnız örnek ilerlemeyi taşır.

### Faz 2 — ilerleme ve tekrar

- Son etkinlik, tekrar tarihi, beceri kanıtı ve “devam et/tekrar et”.
- A1-1, A1-2, A1-3 ve A1-12’de dört beceri pilotu.

### Faz 3 — davetli topluluk

- Sınıf/kanal üyelikleri, post/comment, report/block/mute ve audit.
- Yalnız 10–20 davetli kullanıcıyla kapalı pilot.

### Faz 4 — ücretli destek

- Plan ve erişim sözleşmesi, ödeme sağlayıcısı, iptal/iade, öğretmen geri bildirimi.
- Ücretsiz çekirdek öğrenme rotası korunur; ücretli katman destek hizmetidir.

## 9. Kabul kapısı

Bir faz ancak şu dört çıktı birlikte varsa tamamlanır:

1. Değişen dosyalar ve kararlar takip notuna yazılmıştır.
2. İlgili testler ve `pnpm check` geçmiştir.
3. `pnpm build` geçmiştir.
4. Mobil, klavye, reduced-motion ve demo dürüstlüğü kontrol edilmiştir.

Başarısız kapıda yeni özellik fazına geçilmez.
