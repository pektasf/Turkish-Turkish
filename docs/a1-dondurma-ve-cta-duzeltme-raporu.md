# A1 dondurma öncesi inceleme ve CTA düzeltme raporu

**Tarih:** 4 Aralık 2026
**Kapsam:** `main` dalındaki `0f399b5` sürümünün tarayıcıda uçtan uca incelenmesi, bulunan sorunların düzeltilmesi ve A1 sürümünün dondurulmaya hazır hale getirilmesi.

## Özet

A1 içeriği (12 ünite, Ünite 1 referans dersi, girişsiz örnek akış, seviye testi, mufredat) içerik açısından önceki turlarda kalite kapılarını geçmişti. Bu turda tarayıcıda yapılan incelemede içerikten bağımsız, yayına çıkmadan önce mutlaka düzeltilmesi gereken bir yerleşim hatası bulundu: ders penceresi, başvuru formu ve seviye testi modalı sayfa ortasında, görünüm alanının çok dışında açılıyordu. Hata giderildi; ardından ana sayfadaki girişsiz deneme bağlantısı gerçek ders kimliğine bağlandı. Tüm otomatik kontroller, uçtan uca senaryolar ve erişilebilirlik kontrolleri yeniden koşuldu ve geçti.

## Bulunan sorunlar ve düzeltmeler

### 1. Sabit konumlu pencereler görünüm alanı dışında açılıyordu (kritik)

`client/src/index.css` içindeki `.route-page-enter` animasyonu `transform: translateY(8px)` ile başlayıp `translateY(0)` ile bitiyor ve `animation-fill-mode: both` kullandığı için bitişte de bir `transform` değeri bırakıyordu. Bu değer, alt öğelerdeki `position: fixed` katmanlar için yeni bir containing block oluşturuyor; ders penceresi, başvuru formu ve seviye testi modalı ekranın değil uzun sayfanın ortasına (4787 px yüksekliğindeki ana sayfada yaklaşık 2011 px) yerleşiyordu. Kullanıcı yalnızca bulanıklaştırılmış bir perde görüyor, pencereyi açamıyordu.

Düzeltme: rota geçişi yalnızca opaklık üzerinden çalışan `routeFade` animasyonuna çevrildi (`transform` tamamen kaldırıldı). Doğrulama: 1280×800 dizüstünde ders penceresi `y=20, yükseklik=764`; 375×812 mobilde `y=20`; başvuru formu ve seviye testi modalı görünür.

### 2. Ana stil dosyası iki kez kopyalanmıştı

`client/src/index.css` dosyasındaki tüm stiller ikinci kez tekrar ediyordu (682 satır). İlk kopya ikinci kopyanın birebir alt kümesi olduğu için kaldırıldı; dosya 355 satıra indi. Temizlik sırasında silinen Tailwind `@import` satırları geri eklendi. Dört genişlikte ölçülen bölüm yükseklikleri düzeltme öncesiyle aynı kaldı.

### 3. Ders penceresinde "Kapat" düğmesi puan rozetiyle çakışıyordu

`.a1-lesson-header` sağ iç boşluğu 56 px'e çıkarıldı (mobilde 0), böylece "Kapat ×" düğmesi 0/3 rozetinin üzerine binmiyor.

### 4. "Eşleştir" etkinliğinde doğru cevap ve geri bildirim yoktu

Dördüncü etkinlik "4 · Eşleştir" başlığıyla yönerge vermeden üç seçenek sunuyordu; hangi seçeneğin doğru olduğu tanımlı değildi. Etkinlik "4 · Anlamı eşleştir / İlk karşılaşmada hangi kalıbı kullanırsın?" olarak yeniden yazıldı; doğru ve yanlış cevap için ayrı geri bildirim metni ve yanlış seçenek için terracotta tonlu `.a1-choice-grid button.wrong` stili eklendi.

### 5. Puan rozeti yanlış etiketlenmişti

Rozet "mini test puanı" diyordu ama puan üç etkinliği (eşleştirme, boşluk doldurma, mini test) kapsıyordu. Etiket "ders içi puan" olarak düzeltildi; tamamlanmış derste rozet 3/3 gösteriyor.

### 6. "Bunu yapabilirim" onay kutuları bitişikti

`.a1-cando-section label` satır içi metin olarak akıyor, kutu ve metin birbirine giriyordu. Etiketlere kart düzeni, 44 px dokunma hedefi ve üst boşluk verildi.

### 7. Girişsiz örnek ders kapatılınca `?sample=1` URL'de kalıyordu

`serializeLearningRoute` artık `sample` parametresini yalnızca açık bir ders varken yazıyor. Bunun için "drops the sample marker once no lesson is open" birim testi eklendi.

### 8. Ana sayfadaki "Üye olmadan dene" bağlantısı yanlış ders kimliği kullanıyordu

Bağlantı `/ogrenme?lesson=a1-1&sample=1` adresine gidiyordu; `a1-1` bir **ünite** kimliği, ders kimliği değil. Sonuç olarak öğrenme alanı açılıyor ama ders penceresi açılmıyor, üstelik `sample` parametresi geçersiz ders kimliğiyle birlikte kalıyordu. `learningUrl.ts` içine tek kaynaklı `SAMPLE_LESSON_ROUTE` sabiti eklendi (`/ogrenme?level=A1&unit=a1-1&lesson=a1-tanisma&sample=1`) ve ana sayfa CTA'sı buna bağlandı. Sabitin gerçek ders kimliğini taşıdığını doğrulayan birim testi eklendi.

## Doğrulama kanıtları

| Kontrol | Sonuç |
|---|---|
| `pnpm check` (tsc) | Başarılı |
| `pnpm test` | 7 dosya, 26 test başarılı |
| `pnpm build` | Başarılı |
| `pnpm smoke:routes http://127.0.0.1:3100` | 11 rota HTTP 200 |
| Uçtan uca ders akışı (1280×800 ve 375×812) | Dinleme + transkript, 3 turlu diyalog ve yanlış cevap ipucu, eşleştirme (doğru/yanlış), boşluk doldurma, yazma, onay kutuları, mini test, tamamlama ve `localStorage` kaydı başarılı; sayfa hatası yok |
| Klavye ve erişilebilirlik | `role=dialog` + `aria-label`, odak diyalog içinde, arka plan `inert`, gövde kaydırması kilitli, Escape kapatıyor, odak ders kartına dönüyor, 30 Tab sonrası tuzak korunuyor |
| CTA tıklaması | Dizüstü ve mobilde ders penceresi açılıyor, URL `level=A1&unit=a1-1&lesson=a1-tanisma&sample=1` |
| Görsel regresyon | 7 sayfa × 4 genişlik karşılaştırması; yalnızca dönen başlık animasyonu olan ana sayfada fark, diğer sayfalar birebir aynı |
| Yatay taşma | 1440/1280/375/320 px genişliklerde taşma yok; container 1180/343/288 px |

## A1 dondurma durumu

A1 içeriği ve etkileşimleri bu raporun kapsadığı kontrollerden geçti. Dondurma (sürüm etiketi + `main` dalında değişmezlik notu) için öneri: bu commit `v0.1.0-a1` olarak etiketlensin, A1 içerik dosyaları (`client/src/data/a1Curriculum.ts`, `client/src/data/lessonContent.ts`, `client/src/pages/LearningLibrary.tsx`) için değişiklik yalnızca hata düzeltmesi kuralı uygulansın.

Dondurmayı engelleyen açık bir hata kalmadı. Faz 0 takip kaydındaki iki açık madde şu şekilde güncellendi: tarayıcı dumanı ve erişilebilirlik iskeleti bu turda koşulan Playwright betikleriyle karşılandı; seviye testi metinlerinin `recommendedLevel` ile hizalanması Faz 1 kapsamına bırakıldı.

## Sonraki adımlar

1. A1 sürümünü `v0.1.0-a1` etiketiyle dondurup yalnız hata düzeltmesi kuralını yazılı hale getirmek.
2. Faz 1: katalog ve ders kimliklerini sunucu tarafındaki sürümlenmiş manifeste taşımak; `/ogrenme` filtrelerini bu manifestten beslemek.
3. Seviye testi sonuç metinlerini `recommendedLevel` değeriyle uyumlamak ve ücretsiz deneme akışını bu sonuca bağlamak.
4. Yayına alma kararı ayrı bir adım olarak ele alınmalı; bu rapor yayın veya alan adı değişikliği içermez.
