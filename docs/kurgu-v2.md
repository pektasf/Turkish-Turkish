# Kurgu v2 — Türkçe Akademi anlatısı, bilgi mimarisi ve öğrenme yolculuğu

**Durum:** Taslak karar dokümanı · uygulama planı: [plan-v2](./plan-v2.md)
**Kapsam:** Site anlatısı, bilgi mimarisi, sayfa kompozisyonu, öğrenme yolculuğu ve dürüstlük sözleşmesi.
**Kapsam dışı:** Kod değişikliği, yeni özellik geliştirme, ticari fiyatlama, hukuki metinler.
**Zemin:** Faz 0 commit'i `0f399b5` üzerindeki çalışma ağacı; tüm iddialar `client/src/App.tsx`, sayfa dosyaları, `server/`, `drizzle/schema.ts` ve `docs/` içinden doğrulandı. Doğrulama komutları: `pnpm check` (0), `pnpm test` (7 dosya / 24 test), `pnpm build` (0; 658,18 kB bundle uyarısı), `pnpm smoke:routes` (11 rota HTTP 200).

---

## 0. Özet

1. Mevcut anlatı iyi bir marka tonu kuruyor ama tek bir öğrenci yolculuğu anlatmıyor: ana sayfa pazarlama, `/ogrenme` ürün, `/seviye-testi` teşhis, `/dersler` broşür gibi konuşuyor ve bu yüzeyler birbirine bağlanmıyor.
2. En somut kırık, ürünün vitrini olan "Üye olmadan dene" düğmesidir: `a1-1` diye bir ders kimliği yok, tıklama sessizce `/ogrenme?level=A1` listesine düşüyor ve örnek ders açılmıyor.
3. "12 durak" kurgusu doğru bir çekirdek fikirdir; ancak 12 ünitenin içerik derinliği eşit değil (1 tam ders, 3 mini ders, 8 görev taslağı) ve arayüz bu farkı hiç göstermiyor; kütüphane 20 kart sayarak 12 sayısını da bozuyor.
4. Ortak shell yok: sekiz public sayfa yedi farklı header ve iki farklı footer taşıyor; mobil menü yalnız ana sayfada var ve 390 px'te `/ogrenme` başlığı yatay taşıyor (ekran görüntüsünde "Konuşma pratiği" kesiliyor, "Seviyeni bul" düğmesi ekran dışında kalıyor).
5. Yeni kurgu altı adımlı tek bir yolculuğa dayanır: **Keşfet → Seviyeni ölç → Örnek dersi dene → Rotaya başla → Beceri kanıtı → Tekrar/Devam.** Her adımın tek bir yüzeyi, tek bir birincil CTA'sı ve gerçekte ne olduğunu söyleyen bir etiketi vardır.
6. Dürüstlük kuralı etiket sözlüğüyle kodlanır: **Çalışıyor / Önizleme / Yakında / Ön kayıt.** Kanıtsız sosyal kanıt (4.9/5, "12 ülkeden öğrenciler", "En çok tercih edilen"), ticari vaat ("birebir dersler", "Yerini ayırt") ve sertifika iması bu sözlüğün dışında kalır.
7. Uygulama sırası üç katmandır: önce güven ve tutarlılık (shell, CSS tekrarı, kurgu–gerçek uyumu, 404), sonra içerik kapsamı (ünite 4–9 ve 12), en son ürünleşme (üye shell, beceri kanıtı, ticari yüzey).

---

## 1. Değerlendirme yöntemi ve doğrulanmış zemin

| Doğrulanan şey | Kaynak | Sonuç |
|---|---|---|
| Route listesi | `client/src/App.tsx` | 11 route + `NotFound` fallback: `/`, `/dersler`, `/seviye-testi`, `/notlar`, `/mufredat`, `/ogrenci-paneli`, `/yonetim`, `/ogrenme`, `/yazma`, `/konusma`, `/404` |
| Navigasyon metadata'sı | `client/src/navigation/siteNavigation.ts` | 13 kayıt; `/profil`, `/topluluk`, `/topluluk/sinif/:id` **route edilmiyor** |
| A1 rota kimlikleri | `client/src/data/a1Curriculum.ts`, `learningNavigation.ts` | 12 ünite; istemci kimlikleri (`a1-tanisma`, `a1-2`…`a1-12`) sunucu kataloğuyla birebir aynı |
| Kütüphane envanteri | `lessons` (13; `a1-rutin` çıkarılır) + `a1UnitLessons` (8) | 20 kart; A1 12, A2–C1 8 |
| İlerleme ölçüsü | `LearningLibrary.tsx`, `StudentDashboard.tsx` | Üç farklı payda: 12 ünite, 20 kart, 13 ders |
| CSS tekrarı | `client/src/index.css` 231–241 ve 552–562 | İki blok **bayt bayt aynı** (`.scroll-reveal`, `.is-visible`, `.modal-backdrop`, `.modal`, keyframes, reduced-motion) |
| 404 davranışı | `NotFound.tsx` | Bilinmeyen yol → `window.location.replace("/404")` → **İngilizce** 404 sayfası |
| SPA fallback | `server/_core/index.ts`, curl | Bilinmeyen yollar 200 + `index.html` döndürüyor; HTTP smoke 404'ü yakalayamıyor |
| Modal erişilebilirliği | `Home.tsx` | `role="dialog" aria-modal="true"` var; Escape, focus trap, focus-return, inert arka plan yok (Escape yalnız mobil menüde) |
| Reduced motion | `index.css`, `Home.tsx`, `LevelTest.tsx` | CSS'te kısmi; JS'te hiç yok (hero parallax, `scrollTo({behavior:"smooth"})`) |
| Ekran görüntüleri | `/home/ubuntu/review/base/*` | Mobil `/ogrenme` yatay taşıyor; üst çubuk ve hero kanıtları görsel olarak doğrulandı |

> Not: Ekran görüntülerindeki bazı öğeler (ör. `/ogrenme` başlığındaki "Giriş yap" düğmesi) mevcut koddan farklı. Bu doküman davranış iddialarını **koddan** doğrular; görüntüler yalnız yerleşim kanıtı olarak kullanıldı.

### 1.1 Baseline sağlığı

`pnpm check`, `pnpm test`, `pnpm build` ve `pnpm smoke:routes` yeşil. Bu, kurgu sorunlarının "bozuk kod" değil "tutarsız karar" sorunu olduğunu gösteriyor: sayfalar çalışıyor, ama aynı site olduklarını söylemiyorlar.

---

## 2. Mevcut kurgunun değerlendirmesi

### 2.1 Ana sayfa anlatı haritası

| # | Bölüm | Tek cümlelik işi (olması gereken) | Gerçekte yaptığı | Sorun |
|---|---|---|---|---|
| 0 | Duyuru çubuğu | Yeni dönemi duyur | "Yeni dönem kayıtları açık · A1–C1 arası **birebir dersler** · Yerini ayırt" | Birebir ders/rezervasyon yok; yalnız başvuru formu var. "Yerini ayırt" çalışmayan bir satın alma iması |
| 1 | Hero | Ne olduğunu ve ilk adımı anlat | "Türkçeyi hayatın içinde öğren" + **"Üye olmadan dene"** + "Seviyeni ölç" + 4.9/5 ve sahte avatar baş harfleri (EL, MA, JK) | Örnek ders CTA'sı kırık (bkz. 2.2); sosyal kanıtın veri kaynağı yok; iki eşit ağırlıklı CTA |
| 2 | Trust strip | Güven ver | "Türkçe öğrenme yolculuğunda · 12 ülkeden öğrenciler · konuşma odaklı yöntem" | Bölüm 1 ve 4 ile aynı işi yapıyor; "12 ülke" kanıtsız |
| 3 | "İlk kelimeden akıcı sohbete" (3 kart) | Yöntemi anlat | Seviyeni keşfet / Rotanı seç / Pratikle ilerle | Bölüm 6 (platform) ile neredeyse aynı içerik; "20 soruluk sınav" derken hero'daki mini test 4 soru |
| 4 | Ders modelleri (3 kart) | Ne satıldığını göster | Konuşma kulübü ("En çok tercih edilen"), Temelden Akademiye, Yaşayan Türkçe | Hiçbiri ürünleşmemiş; rozet verisiz; /dersler sayfasının kopyası |
| 5 | Seviye merdiveni | Nereden başlanacağını göster | A1–C1 listesi + "Rotanı bul" (mini test modalı) | A2–C1 için tam rota yok ama "Her seviyede yeni bir kapı" deniyor; mini test sonucu bir sonraki adıma bağlanmıyor |
| 6 | Platform (6 kart) | Ürün yüzeylerini tanıt | Test merkezi, Öğrenme alanı, Yazma, Konuşma, Müfredat, "Yakında topluluk" | "A1-C1 dersleri, dinleme kayıtları" iddiası A2–C1'de 8 taslak dersle (5 mini ders + 3 dinleme) sınırlı; dinleme kaydı yok, TTS var |
| 7 | Topluluk | Yakında olanı kapı olarak göster | "Yakında · kontrollü pilot · moderasyonlu" + 3 kart | **Doğru dürüstlük örneği**; tek sorun tıklanabilir hedefinin olmaması |
| 8 | Notlar | Küçük bir değer göster | 3 not kartı + "Tüm notları gör" + newsletter | Not kartları `#notlar`'a dönüyor; newsletter `preventDefault` ile hiçbir şey yapmıyor |
| 9 | Kapanış CTA | Tek sonraki adımı ver | "Başvuru formunu aç" + tanışma seansı vaadi | Çalışan tek akış (örnek ders/rota) kapanışta kayboluyor; ticari vaat son söz oluyor |

**Sıra sorunu:** Kullanıcı ürünü somut olarak görmeden ticari teklifle iki kez karşılaşıyor (bölüm 0 ve 9); bölüm 3–6 ürünü anlatıyor ama göstermiyor. Çalışan çekirdek (örnek ders, 12 duraklık rota) hiçbir bölümde denenebilir hâlde değil.

### 2.2 CTA hiyerarşisi ve vaat–gerçek tablosu

| CTA | Bulunduğu yer | Hedef | Gerçekte olan | Dürüst mü? |
|---|---|---|---|---|
| Üye olmadan dene | Hero | `/ogrenme?lesson=a1-1&sample=1` | `a1-1` ders kimliği yok → `syncLearningUrl` düşüşü → `/ogrenme?level=A1`; ders açılmıyor, `sample=1` hiçbir yerde tüketilmiyor | **Hayır** — ürünün ana vaadi kırık |
| Seviyeni ölç | Hero, header, footer | `/seviye-testi` | 20 soruluk test + e-posta ile kayıt çalışıyor | Evet (mini test hariç, aşağıda) |
| Mini seviye testi | Hero kartı | Modal (4 soru) | 4 soruluk yerel test; "Ders seçeneklerini gör" yalnız modali kapatıyor | Kısmen — sonuç bir yere bağlanmıyor |
| Başvur / Yerini ayırt | Duyuru, header, kapanış | `/#apply` modalı | `applications.create` ile DB'ye kayıt | Kısmen — "birebir ders" vaadi karşılığı yok |
| Giriş yap | `/ogrenme` alt bandı | `/#login` | Ana sayfada `#login` yok; hiçbir şey olmuyor | **Hayır** — ölü anchor |
| Kayıt ol ve ilerlemeni kaydet | `/seviye-testi` sonucu | `startLogin("/ogrenme?level=A1")` | Manus OAuth başlıyor | Evet |
| Bu üniteye başla | `/mufredat` her ünite | `/ogrenme?level=A1&unit=a1-N` | Kilitli ünite ise sessizce `/ogrenme?level=A1`'e düşüyor, ünite 1 açılıyor | **Hayır** — sessiz yönlendirme |
| B1 derslerine git | `/ogrenci-paneli` önerisi | `/ogrenme?level=B1` | A1 bitmediyse `/ogrenme?level=A1`'e düşüyor | **Hayır** — öneri ile erişim çelişiyor |
| Notu oku / Okumaya başla | `/notlar`, ana sayfa | `#notlar` | Aynı liste | Kısmen — içerik sayfası yok |
| Katıl (bülten) | `/notlar` | — | `preventDefault` | **Hayır** — çalışan form gibi görünüyor |

**Sonuç:** Üç CTA'dan ("Üye olmadan dene" / "Seviyeni ölç" / "Başvuru") yalnız ikisi gerçekten çalışıyor; birincisi ürünün çekirdeği olduğu için en maliyetli kırık.

### 2.3 `/ogrenme`: "12 durak" kurgusu ile içerik gerçeği

Başlık "Türkçede ilk 12 durağın." diyor ve "Her ünite, gerçek hayatta kullanabileceğin küçük bir beceriyi tamamlar" diye söz veriyor. İçerik envanteri şöyle:

| Ünite | Başlık | Rota ders kimliği | İçerik türü | Gerçek derinlik |
|---|---|---|---|---|
| 1 | Türkçeye başlangıç | `a1-tanisma` | Özel ders bileşeni (`A1StarterLesson`) | **Tam ders**: TTS diyalog + transkript, 3 adımlı rol oynama, boşluk doldurma, 3 satırlık yazma doğrulaması, can-do |
| 2 | Ben ve çevrem | `a1-2` | Genel `LessonPlayer` (tek MCQ) | **Mini ders** |
| 3 | Günlük hayat | `a1-3` (görev şablonu; `a1-rutin` kütüphaneden çıkarılmış) | `A1UnitTaskLesson` şablonu | **Görev taslağı** |
| 4 | Ev ve şehir | `a1-4` | Şablon | Görev taslağı |
| 5 | Yemek, alışveriş ve sipariş | `a1-5` | Şablon | Görev taslağı; okuma sorusu metinle **uyumsuz** |
| 6 | Hobiler, tercihler ve davetler | `a1-6` | Şablon | Görev taslağı; okuma sorusu metinle **uyumsuz** |
| 7 | Aile ve insanlar | `a1-7` | Şablon | Görev taslağı |
| 8 | Hobiler ve boş zaman | `a1-8` | Şablon | Görev taslağı; ünite 6 ile senaryo **tekrarı** |
| 9 | Ulaşım ve yol tarifi | `a1-9` | Şablon | Görev taslağı |
| 10 | Sağlık ve ihtiyaçlar | `a1-10` | `LessonPlayer` | Mini ders |
| 11 | Geçmiş deneyimler | `a1-11` | `LessonPlayer` | Mini ders |
| 12 | A1 final projesi | `a1-12` | Şablon | Görev taslağı (portfolyo hedefi var, içerik yok) |

**Düzeltilmesi gereken yanlış varsayım:** Ünite 3–9 ve 12 "boş" değil; her biri dinleme metni, okuma metni, tek okuma kontrolü, yazma kontrol listesi ve can-do içeren **aynı şablonla üretilmiş bir görev** taşıyor. Sorun içeriğin yokluğu değil, **derinliğin arayüzde görünmemesi** ve şablonun "tam ders" gibi sunulması.

Somut içerik hataları:

- Ünite 5 okuma metni mahalle kafesi fiyat listesi; okuma sorusu "Çarşamba saat 16.00'da nerede? → Kütüphanede." — metinle ilgisiz.
- Ünite 6 okuma metni hafta sonu park duyurusu; okuma sorusu "Alışveriş listesindeki toplam nedir? → 45 lira." — ünite 5'in metnine ait bir soru tipi; hiçbir metinde 45 lira yok.
- Ünite 8'in metni ünite 6'nın etkinliğinin neredeyse kopyası (cumartesi, park, kitap sohbeti, ücretsiz).
- `a1Quality.test.ts` bunların hiçbirini yakalamıyor; test yalnız alanların **varlığını** ve uzunluğunu ölçüyor.

Arayüz etiketleri de gerçekle çelişiyor:

- Her ünite kartı "1 ders · **4 beceri** · X dk" gösteriyor; ünite 2, 10, 11 tek çoktan seçmeli soru; ünite 1'in referans dersi yedi bölümlü (anlatım, dinleme, rol oynama, eşleştirme, boşluk doldurma, konuşma-yazma, can-do) ama **okuma bölümü yok** — okuma metni yalnız ünite malzemesinde duruyor ve referans derste kullanılmıyor.
- Kilitli ünitenin görünen etiketi yalnız "**Sırada**"; kilit nedeni sadece `aria-label`'da ("önce A1 rotanı tamamla") — gören kullanıcı neden açamadığını bilmiyor.
- Ders kütüphanesi **20 kart** gösteriyor ("20 ders · 0/20 tamamlandı"); ilerleme kartı ise **12 ünite** üzerinden yüzde hesaplıyor; öğrenci paneli **13 ders** paydası kullanıyor. Aynı ürün, üç farklı ilerleme. (Not: `/home/ubuntu/review/base/desktop-ogrenme.png` ekran görüntüsü 21 kart ve `a1-rutin` kartı gösteriyor; görüntü `a1-rutin` kütüphaneden çıkarılmadan önceki bir build'e ait. Güncel kod 20 kart üretir.)
- Dinleme bölümleri cihaz TTS'i kullanıyor; etiket "Dinle" ve "Kaydı dinle" — gerçek kayıt varmış gibi.

**Değerlendirme:** "12 durak" doğru bir omurga; yanlış olan, 12 durağın eşit olgunlukta olduğunu ima etmesi. Yeni kurgu 12 sayısını korur, derinliği görünür kılar.

### 2.4 Ortak shell eksikliği ve mobil davranış

| Sayfa | Header navigasyonu | Mobil menü | Footer |
|---|---|---|---|
| `/` | Dersler, Öğrenme alanı, Müfredat, Ücretsiz notlar, **Seviyeni ölç** + duyuru çubuğu | Var (`aria-expanded`, Escape) | 3 sütun + başvuru |
| `/dersler` | Dersler, Seviye testi, Ücretsiz notlar, **Başvur** | Yok | Marka + telif |
| `/mufredat` | Dersler, Müfredat, Öğrenme alanı, Seviye testi, **Başvur** | Yok | Marka + telif |
| `/notlar` | Dersler, Seviye testi, Ücretsiz notlar, **Başvur** | Yok | Marka + telif |
| `/ogrenme` | Dersler, Öğrenme alanı, Müfredat, Yazma, Konuşma, **Seviyeni bul** | Yok | Marka + telif |
| `/yazma` | Dersler, Öğrenme alanı, Yazma, **Seviyeni bul** | Yok | Marka + telif |
| `/konusma` | Dersler, Öğrenme alanı, Yazma, Konuşma, **Seviyeni bul** | Yok | Marka + telif |
| `/seviye-testi` | Yalnız marka + "Ana sayfa" | Yok | Yok |
| `/ogrenci-paneli`, `/yonetim` | Ayrı dashboard header'ı | Yok | Yok |

Yedi farklı hedef kümesi (`/dersler` ile `/notlar` aynı kümeyi paylaşıyor), üç farklı dolu CTA ("Seviyeni ölç" / "Başvur" / "Seviyeni bul"), iki farklı footer. `aria-current` yalnız `/ogrenme`'de kullanılıyor; diğer sayfalar elle `className="active"` yazıyor. Skip link yok.

**Mobil kanıt:** `/ogrenme` 390 px'te `.subpage-nav` içindeki 5 bağlantı + düğme tek satıra sığmıyor; ekran görüntüsünde "Konuşma pratiği" kesiliyor ve "Seviyeni bul" düğmesi görünmüyor. CSS yalnız `gap:12px; font-size:10px` veriyor, taşma yönetimi yok. Kullanıcı ana sayfadan içeri girdiğinde hamburger menüsünü de kaybediyor.

**Modal erişilebilirliği:** Başvuru ve mini test modallarında `role="dialog"` + `aria-modal="true"` var, `body.overflow` kilitleniyor; ama Escape, focus trap, focus-return ve `inert` arka plan yok. Ders modalı (`LessonDialog`) bu sözleşmeyi **zaten doğru** uyguluyor; yani desen mevcut, sadece yaygınlaştırılmamış.

### 2.5 Üyelik ve OAuth akışının kurgudaki yeri

- Giriş yalnız iki yerde başlatılabiliyor: `/seviye-testi` sonuç ekranındaki "Kayıt ol ve ilerlemeni kaydet" ve ders modalındaki "İlerlememi kaydet".
- Header'da, footer'da, `/ogrenci-paneli`'nde ve `/yonetim`'de "Giriş yap" düğmesi yok; oturumsuz panel yalnız "Ana sayfaya dön" diyor.
- `/ogrenme` alt bandındaki "Giriş yap" ölü `/#login` anchor'ına gidiyor.
- Sonuç: OAuth **çalışıyor ama kurguda yeri yok**. Kullanıcı "üye olmadan" başlıyor, üye olmanın ne kazandırdığını yalnız ders içinde bir cümlede görüyor.

### 2.6 Seviye testi sonucundan rotaya geçiş

- Ana sayfada 4 soruluk yerel mini test, `/seviye-testi`'nde 20 soruluk kaydedilebilir test var; ikisi de "seviyeni ölç" diye sunuluyor.
- 20 soruluk testin sonucu her durumda `/ogrenme?level=A1`'e gidiyor: B1 sonucu alan kullanıcıya da A1 öneriliyor ("B1 sonucu için A1 temel patikasını dene"). Bu, dürüst ama motivasyonu düşüren bir cümle; çünkü B1 içeriğinin olmadığını söylemek yerine dolaylı anlatıyor.
- Öğrenci paneli önerisi B1 diyorsa `/ogrenme?level=B1` bağlantısı veriyor; kilit nedeniyle A1'e düşüyor. Öneri ile erişim çelişiyor.
- `phase-0-tracker.md` "Placement metinlerinin `recommendedLevel` sözleşmesiyle hizalanması" maddesini açık bırakıyor; sorun biliniyor ama kurguda çözülmemiş.

### 2.7 "Planned" yüzeylerin çerçevelenmesi

| Yüzey | Bugünkü çerçeve | Değerlendirme |
|---|---|---|
| Topluluk | "Yakında · kontrollü pilot · moderasyonlu" | **İyi örnek**; tıklanabilir hedef yok, `/topluluk` route'u da yok |
| Öğretmen / birebir ders | "A1–C1 arası birebir dersler", "Yerini ayırt", "En kısa sürede ders önerisiyle döneceğim" | **Riskli**: rezervasyon, ödeme, takvim yok; vaat bir insanın geri döneceğine bağlı |
| Ödeme / paket | Görünür değil | Doğru — ama "Yerini ayırt" ödeme iması taşıyor |
| Sertifika | Test sonucunda açıkça "sertifika değildir" deniyor | **İyi örnek** |
| Bülten | Çalışan form gibi | Riskli: `preventDefault` |
| Profil | Navigasyonda "planned", route yok | Doğru çerçeve; ancak 02-ia.md bunu "route var" diye yazıyor (bkz. 2.8) |

### 2.8 Tutarlılık borcu (kurguyu bozan teknik artıklar)

1. **CSS tekrarı:** 231–241 ve 552–562 bayt bayt aynı; ileride biri değişirse hareket davranışı sessizce ayrışır.
2. **404:** Bilinmeyen yol İngilizce "Page Not Found / Go Home" sayfasına düşüyor ve URL `/404` olarak değişiyor; marka diliyle çelişiyor.
3. **SPA fallback:** Her bilinmeyen yol HTTP 200 döndüğü için `smoke:routes` yalnız "sayfa döndü" diyebiliyor, doğru sayfanın döndüğünü doğrulayamıyor; `/profil` ve `/topluluk` manifestte olmadığı için smoke onları hiç denetlemiyor, tarayıcıda ise 200 + İngilizce 404 görünüyor.
4. **Üç ilerleme paydası:** 12 ünite / 20 kart / 13 ders.
5. **İçerik hizası:** ünite 5 ve 6 okuma soruları metinle uyuşmuyor; ünite 6 ve 8 senaryo tekrarı.
6. **Doküman çelişkileri:** `plan.md` içinde "Faz 3 — Ölçme ve CEFR kanıtı" bölümü iki kez var; `docs/agent-reviews/02-ia.md` §2.2 `/profil` ve `/topluluk` route'larını "tanımlı" sayıyor (güncel `App.tsx`'te yok); `docs/implementation-roadmap.md` "gerçek hesap ve kalıcı veri yok" diyor ama OAuth ve `lesson_progress` çalışıyor.
7. **Test boşluğu:** `a1Quality.test.ts` içerik–soru hizasını değil alan varlığını ölçüyor; route smoke DOM doğrulamıyor.

### 2.9 Korunacak güçlü yanlar

- Marka kimliği: Fraunces + DM Sans, lacivert/safran/kiremit/krem; editoryal ton.
- "12 durak" metaforu ve seviye merdiveni görsel dili.
- `LessonDialog` erişilebilirlik sözleşmesi (focus trap, Escape, inert, focus-return).
- Sunucu tarafı ders kataloğu ve ön koşul kontrolü (`canCompleteLesson`), idempotent ilerleme.
- CEFR dürüstlüğü: "sertifika değildir" uyarıları.
- Topluluk bölümünün "Yakında / pilot / moderasyonlu" dili.

---

## 3. Yeni kurgu

### 3.1 Tek cümle ve üç kural

**Tek cümle:** "Türkçeyi gerçek hayatta kullanmak isteyen yetişkinler için, A1'den başlayan, her durağı bir beceri kanıtıyla biten 12 ünitelik çevrim içi Türkçe rotası; giriş yapmadan ilk dersi deneyebilirsin."

**Kural 1 — Tek yolculuk:** Her sayfa altı adımdan birine hizmet eder; hiçbir sayfa iki adımı birden üstlenmez.
**Kural 2 — Tek birincil CTA:** Her ekranda tek dolu düğme; diğer eylemler metin bağlantısı.
**Kural 3 — Etiket gerçeği:** Çalışmayan hiçbir şey çalışan gibi görünmez; her vaat bir etiket taşır.

### 3.2 Etiket sözlüğü (dürüstlük sözleşmesi)

| Etiket | Anlamı | Kullanım kuralı | Örnek |
|---|---|---|---|
| *(etiketsiz)* | Çalışıyor | Uçtan uca test edilmiş akış | A1 örnek dersi, 20 soruluk test, yazma taslağı |
| **Önizleme** | İçerik var, olgun değil | Tek cümlede neyin eksik olduğu yazılır | "Önizleme · görev taslağı; tam ders içeriği hazırlanıyor" |
| **Yakında** | Yüzey yok | Tıklanabilir hedef verilmez; bilgi bölümü olarak kalır | Topluluk, A2–C1 rotaları |
| **Ön kayıt** | Ticari niyet, taahhüt yok | Rezervasyon/ödeme dili kullanılmaz | Öğretmenli ders başvurusu |

**Yasaklı ifadeler (kanıt yoksa):** "4.9/5", "1.200+ öğrenci", "12 ülkeden öğrenciler", "En çok tercih edilen", "Yerini ayırt", "birebir dersler" (rezervasyon yokken), "sertifika", "garanti", "akredite". Bu ifadelerin yerine ürün gerçeği yazılır: "Ücretsiz örnek ders · 12 ünitelik A1 rotası · öz değerlendirmeli yazma".

### 3.3 Öğrenci yolculuğu (altı adım)

| # | Adım | Yüzey | Birincil CTA | Başarı sinyali | Düşüş / fallback | Misafir / üye |
|---|---|---|---|---|---|---|
| 1 | **Keşfet** | `/` | "Örnek dersi aç" | Kullanıcı ders modalını görür | Ders açılamazsa `/ogrenme` listesi + açıklama bandı | Misafir |
| 2 | **Seviyeni ölç** | `/seviye-testi` | "Teste başla" (20 soru) | Sonuç ekranı: seviye + can-do + sonraki adım | Sonuç kaydı başarısızsa "sonucunu not al" + tekrar dene | Misafir; e-posta isteğe bağlı |
| 3 | **Örnek dersi dene** | `/ogrenme?lesson=a1-tanisma&sample=1` | "Örnek dersi başlat" | Ders tamamlanır, "İlerlemeni kaydet" görünür | TTS yoksa transkript açık; tamamlanma engellenmez | Misafir; tamamlanma localStorage'da |
| 4 | **Rotaya başla** | `/ogrenme` | "Devam et" / "A1 rotasına başla" | Ünite 1 tamamlanır, ünite 2 açılır | Giriş yapmadan ilerleme kaydolmaz; "Giriş yap" düğmesi gerçek OAuth başlatır | Üye |
| 5 | **Beceri kanıtı** | Ünite görevi (ders modalı) | "Üniteyi tamamla" | Dinleme + okuma + etkileşim + yazma + can-do işaretlenir | Yazma kriteri tutmazsa hangi alanın eksik olduğu yazılır | Üye |
| 6 | **Tekrar / Devam** | `/ogrenci-paneli` | "Kaldığın yerden devam et" | Tamamlanan üniteler + tekrar listesi + test geçmişi | Veri yüklenemezse boş durum + "Öğrenme alanına git" | Üye |

```mermaid
flowchart LR
  A[Keşfet<br/>Ana sayfa] -->|Örnek dersi aç| C[Örnek dersi dene<br/>a1-tanisma]
  A -->|Seviyeni ölç| B[Seviye testi<br/>20 soru]
  B -->|Sonuç| C
  B -->|Sonuç| D[Rotaya başla<br/>/ogrenme]
  C -->|Tamamla| E{Üye misin?}
  E -->|Hayır| F[İlerlemeni kaydet<br/>OAuth]
  E -->|Evet| D
  F --> D
  D --> G[Beceri kanıtı<br/>Ünite görevi]
  G -->|12 ünite| H[Tekrar / Devam<br/>Öğrenci paneli]
  G -->|Kaldığın yer| D
  H -->|Sonraki ünite| D
```

**Yolculuğun tek cümlelik kuralı:** Kullanıcı hiçbir adımda "şimdi ne olacak?" diye düşünmemeli; her ekran bir sonraki adımı tek düğmeyle göstermeli.

### 3.4 Ünite durum modeli

```mermaid
stateDiagram-v2
  [*] --> Taslak: içerik taslağı
  [*] --> Sirada: içerik hazır
  Taslak --> Sirada: tam ders yayınlandı
  Sirada --> Acik: önceki ünite tamamlandı
  Acik --> Tamamlandi: görev tamamlandı
  Tamamlandi --> Acik: Tekrar aç
```

Uygulamada iki ayrı eksen vardır ve arayüz ikisini ayrı gösterir:

- **Erişim durumu:** Sırada (kilitli) · Şimdi açık · Tamamlandı
- **İçerik derinliği:** Tam ders · Mini ders · Görev taslağı (önizleme)

Kilitli ünite ölü değildir: "Üniteyi incele" düğmesi ünite panelini (tema, hedef, kelime, dil bilgisi, 4 beceri) **salt okunur** açar; görev başlatma kilitli kalır.

### 3.5 Ana sayfanın yeni bölüm sırası

| # | Bölüm | Tek cümlelik işi | Birincil CTA | İkincil | Kaldırılan / birleştirilen |
|---|---|---|---|---|---|
| 1 | Hero | Siteyi ve ilk adımı 10 saniyede anlat | **Örnek dersi aç** | "Seviyeni ölç" (metin) | 4.9/5, sahte avatar, "12 ülke" → ürün gerçekleri |
| 2 | Yolculuk şeridi (6 adım) | İzleyeceği yolu tek bakışta göster | Adım 3'e "Örnek dersi dene" | Adım başına metin bağlantı | Trust strip + "İlk kelimeden akıcı sohbete" 3 kartı buraya emilir |
| 3 | Örnek ders vitrini | Karar vermeden gerçek dersi göster | **Örnek dersi aç** | "Neler var? Dinleme · rol oynama · yazma · can-do" | Yeni bölüm; "Üye olmadan dene" vaadini somutlaştırır |
| 4 | Seviye merdiveni | Nereden başlayacağını göster | **Seviyeni ölç** | "A1 rotasını gör" | A2–C1 "Yakında" etiketi; "Her seviyede yeni bir kapı" iddiası kalkar |
| 5 | A1 rotası özeti (12 durak) | Çekirdek ürünü somutlaştır | **Rotayı aç** | Ünite 1–3 önizleme kartları (derinlik etiketli) | Ders modelleri 3 kartı `/dersler`'e taşınır |
| 6 | Ölçme ve beceri kanıtı | Nasıl ölçtüğümüzü dürüstçe anlat | "Seviyeni ölç" | "Test nasıl çalışır?" | Platform 6 kartı buraya iner; "dinleme kayıtları" → "metin + cihaz sesi" |
| 7 | Topluluk kapısı | Yakında olanı vaat değil kapı olarak göster | "İlgimi kaydet" (onay gerekli) | — | Mevcut dürüst dil korunur |
| 8 | Notlar | Küçük bir değer göster | "Notu oku" | Bülten: "Yakında" | Sahte bülten formu |
| 9 | Kapanış | Tek sonraki adımı ver | **A1 rotasına başla** | "Ön kayıt" (metin) | "Yerini ayırt" / "tanışma seansı" vaadi "ön kayıt"a döner |

**CTA hiyerarşisi (tüm public yüzeyler):**

1. **Birincil (dolu düğme):** misafir → "Örnek dersi dene"; üye → "Devam et".
2. **İkincil (metin/dış çizgi):** "Seviyeni ölç".
3. **Üçüncül (metin bağlantısı, header sağı ve footer):** "Ön kayıt / Başvuru".
4. Sayfa içi birincil CTA'lar 3.7'deki tabloya göre bu sırayı **ezmez**, yalnız o sayfanın görevini öne çıkarır.

### 3.6 `/ogrenme` sayfasının yeniden çerçevelenmesi

**Başlık ve alt metin**

- H1: "A1 rotan: 12 durak." (metafor korunur)
- Alt metin: "Her durak bir beceriyle biter. Şu an 4 durakta ders içeriği var; kalan 8 durak görev taslağı, içerikleri sırayla tam derse dönüşüyor."
- Bu cümle pazarlama dili değil, ürün durumudur; "yakında" etiketiyle birlikte dürüstlük kuralını uygular.

**Durum ve derinlik etiketleri**

| Ünite | Görünen etiket | Kilit davranışı |
|---|---|---|
| Tamamlandı | "Tamamlandı" + check | "Tekrar aç" |
| Şimdi açık | "Şimdi açık" + oynat | "Devam et" |
| Sırada | "Ünite N tamamlanınca açılır" (görünür metin) | Kart tıklanabilir → salt okunur ünite paneli; görev kilitli |
| Tam ders | Rozet: "Tam ders" | — |
| Mini ders | Rozet: "Mini ders · tek pratik" | — |
| Görev taslağı | Rozet: "Önizleme · görev taslağı" | Ders açıldığında üstte bilgi bandı: "Bu görev dinleme metni, okuma, tek soru ve yazma kontrolü içerir; tam ders içeriği hazırlanıyor." |

**Kütüphane düzeni**

- Varsayılan görünüm: **12 durak** (12 ünite kartı). Sayaç "12 durak · X/12 tamamlandı".
- "Diğer seviyeler" katlanır bölüm: A2–C1'deki 5 mini ders + 3 dinleme dersi "Çok yakında · taslak" etiketiyle, kilitli; A1 bitmeden açılmaz. Sayaçlara dahil edilmez.
- İlerleme paydası tek: **12 ünite**. Öğrenci paneli ve `/ogrenme` aynı sayıyı kullanır.

**Dinleme dürüstlüğü**

- Düğme: "Cihaz sesiyle oku" (TTS), yanında "Yazılı alternatif" açık.
- Gerçek kayıt geldiğinde etiket "Kaydı dinle" olur; medya kaynağı `docs/a1-content-provenance.md`'ye yazılır.

**Müfredat bağlantısı**

- `/mufredat` ünite kartlarındaki "Bu üniteye başla" yalnız **açık** ünitede dolu düğme; diğerlerinde "Üniteyi incele" (salt okunur panel). Sessiz yönlendirme yok.

### 3.7 Ortak shell kararı

| Shell | Kullanıldığı yerler | Header | Footer | Birincil CTA |
|---|---|---|---|---|
| **PublicShell** | `/`, `/dersler`, `/seviye-testi`, `/notlar`, `/mufredat`, `/ogrenme`, `/yazma`, `/konusma` | Marka + en fazla 5 hedef + mobil menü + auth durumu | 4 sütun (Öğren · Ölç · Pratik · Kurum), yalnız var olan route'lar | Misafir: "Örnek dersi dene" · Üye: "Devam et" |
| **MemberShell** | `/ogrenci-paneli` | Marka + "Öğrenme alanı" + "Çıkış" | Sade | "Kaldığın yerden devam et" |
| **OperationsShell** | `/yonetim` | Marka + "Yönetici" rozeti + "Çıkış" | Yok | — |

**Navigasyon sözleşmesi**

- Tek kaynak: `client/src/navigation/siteNavigation.ts`. Shell, `audience === "public"` ve `phase !== "planned"` kayıtlarını kullanır; **`App.tsx`'te route'u olmayan kayıt nav'a girmez** (bu kural testle zorlanır).
- Bugünkü durumda nav: `/dersler`, `/seviye-testi`, `/mufredat`, `/ogrenme`, `/notlar` (5 hedef) + birincil CTA. `/yazma` ve `/konusma` footer'da "Pratik" sütununda.
- `/topluluk` ve `/profil` nav'da **görünmez**; topluluk ana sayfadaki kapı bölümünde yaşar, profil P2'ye kadar yoktur.
- Aktif durum `useLocation` ile hesaplanır, `aria-current="page"` ile işaretlenir; elle `className="active"` yazılmaz.
- Mobil menü tüm public sayfalarda aynı: `aria-expanded`, `aria-controls`, Escape, dışarı tıklama, route değişiminde kapanma, odak tuzağı, `body` scroll kilidi.
- Header auth: misafir → "Giriş yap" (`startLogin(currentPath)`), üye → "Panelim" + "Çıkış". `/#login` gibi ölü anchor yok.

**Footer sözleşmesi**

| Sütun | Bağlantılar |
|---|---|
| Öğren | Öğrenme alanı, Müfredat, Dersler |
| Ölç | Seviye testi, Yazma atölyesi, Konuşma pratiği |
| Kurum | Ön kayıt (başvuru formu), Hakkında (P2'de eklenirse) |
| Yasal | Gizlilik (P2'de; o zamana kadar gösterilmez) |

### 3.8 Sayfa sayfa kompozisyon

| Route | Sayfanın tek görevi | Birincil CTA | İkincil | Etiket | Boş/hata durumu | Misafir/üye farkı |
|---|---|---|---|---|---|---|
| `/` | Yolculuğu anlat, örnek derse gönder | Örnek dersi aç | Seviyeni ölç | Topluluk "Yakında", A2–C1 "Yakında" | — | Misafir/üye aynı; üye CTA'sı "Devam et" |
| `/dersler` | Ders modellerini dürüstçe tanıt | "A1 rotasını keşfet" | "Ön kayıt" | Her modelde "Pilot" / "Yakında" | Model yoksa boş durum | Aynı |
| `/seviye-testi` | Seviyeyi ölç, sonraki adımı ver | "Teste başla" | "Sonucu kaydet" | "Sertifika değildir" | Kayıt hatası: "sonucunu not al" | Aynı |
| `/mufredat` | 12 durağın haritasını ver | "A1 rotasını aç" | Ünite incele | Derinlik rozetleri | — | Aynı |
| `/notlar` | Küçük değer göster, e-postaya yönlendir | "Notu oku" | Bülten "Yakında" | Not detayı yoksa "Yakında" | — | Aynı |
| `/ogrenme` | Rotayı yürüt, ilerlemeyi göster | "Devam et" | "Seviyeni ölç" | Derinlik + kilit nedeni | İlerleme hatası: derslere devam edilebilir | Misafir: örnek ders + "İlerlemeni kaydet"; üye: kayıt |
| `/yazma` | Yazma pratiği yaptır | "Metnimi kontrol et" | "Taslağı kaydet" | "Taslak bu tarayıcıda saklanır" | Kelime eşiği uyarısı | Aynı (yerel) |
| `/konusma` | Konuşma provası yaptır | "Kaydı başlat" | "Sıfırla" | "Kayıt yalnız bu tarayıcıda" | Mikrofon reddi mesajı | Aynı (yerel) |
| `/ogrenci-paneli` | Tekrar/devam kararını ver | "Kaldığın yerden devam et" | "Yeni test çöz" | — | Oturumsuz: "Giriş yap" (OAuth) + "Örnek ders" | Üye |
| `/yonetim` | Başvuru ve sonuçları gör | — | "Siteye dön" | — | Yetkisiz: rol mesajı | Yönetici |
| 404 | Kaybolanı geri getir | "Ana sayfaya dön" | "Öğrenme alanı" | — | — | Aynı |

### 3.9 Mobil ve masaüstü davranışı

**Mobil (320–430 px)**

- Header: marka + hamburger; nav içerikleri menüde. Maksimum 5 hedef, 44 px dokunma hedefi.
- Yatay taşma yok: `document.scrollWidth <= viewport + 1` tüm public route'larda test edilir (bugün `/ogrenme` başarısız).
- `/ogrenme` zaman çizelgesi tek sütun; her kartta ünite no, başlık, durum etiketi, derinlik rozeti ve tek CTA.
- Ders modalı tam ekran sayfa (sheet) gibi: üstte başlık + kapat, altta yapışkan "Üniteyi tamamla".
- Ana sayfa bölümleri tek sütun; yolculuk şeridi dikey 6 adım.
- Hero: H1 40–48 px, iki CTA alt alta, kanıt satırı tek satır ürün gerçeği.

**Masaüstü (≥ 1024 px)**

- Editoryal asimetrik akış korunur; hero'da metin + rota illüstrasyonu.
- `/ogrenme` iki kolon: sol zaman çizelgesi, sağ yapışkan ilerleme + "Devam et".
- Modal ortalanmış kart (mevcut `LessonDialog`), maksimum 760 px.

**Kırılma noktaları:** 640 / 800 / 1024 / 1280. Mevcut CSS'teki 700/760/780/800 karışıklığı tek sete indirilir (P0-2).

### 3.10 Erişilebilirlik ve reduced-motion beklentileri

- **Skip link:** "İçeriğe geç" her shell'de ilk odaklanabilir öğe.
- **Tek H1**, mantıklı başlık sırası; bölümler `aria-labelledby`.
- **Dialog sözleşmesi:** `LessonDialog` deseni tüm modallara uygulanır (focus trap, Escape, inert, scroll lock, focus-return, erişilebilir ad).
- **Durum duyuruları:** `role="status"` / `role="alert"`; ilerleme değişimi ve doğrulama mesajları duyurulur.
- **Formlar:** her alan etiketli, hata alanla ilişkili (`aria-describedby`), `required` + görünür hata.
- **Kontrast:** kiremit `#C9674B` krem üzerinde yalnız büyük metin/ikon; gövde metni lacivert.
- **Reduced motion:** `prefers-reduced-motion: reduce` iken `scroll-reveal`, `route-page-enter`, modal animasyonu, hero parallax (`--hero-shift`), ticker ve `scrollTo({behavior:"smooth"})` devre dışı. JS tarafı `matchMedia` ile kontrol eder (bugün hiç yok).
- **Klavye:** zaman çizelgesi kartları gerçek `button`; kilitli kart `aria-disabled` + görünür neden; Tab sırası görsel sırayla aynı.

### 3.11 "Planned" yüzeylerin yeni çerçevesi

| Yüzey | Yeni çerçeve | Yapılmayacak |
|---|---|---|
| Topluluk | "Yakında · kontrollü pilot" + ilgi kaydı (onaylanırsa) | Sahte akış, sahte üye sayısı, "katıl" düğmesi |
| Öğretmenli ders | "Ön kayıt" + neyin ne zaman açılacağı | "Yerini ayırt", "birebir dersler", fiyat, takvim |
| Ödeme | Görünmez (P2 kararı) | "Paket seç", "satın al" |
| Sertifika | "Ön değerlendirme; sertifika değildir" | "CEFR sertifikası", "akredite" |
| Profil | P2'ye kadar yok; nav'da görünmez | Boş profil sayfası |
| A2–C1 | "Yakında" etiketi; içerik yok | "Her seviyede ders" iddiası |

### 3.12 Kurgu–gerçek uyum matrisi (v2 sonrası hedef)

| İddia | Bugün | v2 sonrası |
|---|---|---|
| "Üye olmadan dene" | Kırık bağlantı | `a1-tanisma` örnek dersi açılır, tamamlanınca "İlerlemeni kaydet" |
| "12 durak" | 20 kart, eşit görünen 12 ünite | 12 kart, derinlik rozetli, tek ilerleme paydası |
| "4 beceri" | Ünite 2/10/11 tek MCQ | Rozet gerçek içerikle eşleşir; "Mini ders · tek pratik" |
| "Dinleme kaydı" | TTS | "Cihaz sesiyle oku" + transkript |
| "Birebir dersler" | Başvuru formu | "Ön kayıt" |
| "4.9/5" | Veri yok | Kaldırılır; ürün gerçeği yazılır |
| "A1–C1 dersleri" | A2–C1'de 8 taslak ders | "A1 rotası açık; üst seviyeler yakında" |
| Giriş | Ölü `#login` | Gerçek OAuth düğmesi (header + panel + ders) |
| 404 | İngilizce sayfa | Türkçe markalı 404 + geri dönüş |

### 3.13 Tasarım kimliği (değişmeyecekler)

Fraunces başlık + DM Sans gövde; lacivert `#10253F`, safran `#E7A928`, kiremit `#C9674B`, krem `#F7F3EB`; sol hizalı editoryal akış; ince çizgi, mühür ve nokta motifleri; yavaş ve ölçülü hareket. Yeni kurgu bu dili bozmaz; yalnız sırayı, etiketleri ve CTA ağırlığını değiştirir.

---

## 4. Uygulamaya devir

Bu doküman kararları tanımlar; dosya düzeyi kapsam, kabul kriterleri, testler, efor ve paralellik [plan-v2](./plan-v2.md) içindedir. Uygulama sırası: **P0 güven ve tutarlılık → P1 içerik kapsamı → P2 ürünleşme.** P0 bitmeden P1'e, P1 bitmeden P2'ye geçilmez.

İlgili dokümanlar:

- [plan-v2](./plan-v2.md) — dilimler, kabul kriterleri, riskler, DoD
- [Faz 0 takip kaydı](./phase-0-tracker.md) — mevcut kabul kriterleri ve bilinen sınırlamalar
- [Uygulama planı](../plan.md) — v2 revizyon notu
- [Geliştirme yol haritası](./implementation-roadmap.md) — v2 revizyon notu
- [Bilgi mimarisi incelemesi](./agent-reviews/02-ia.md) — route/shell riskleri (route listesi güncel değil)
