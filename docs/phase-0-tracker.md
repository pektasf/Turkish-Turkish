# Faz 0 takip kaydı

## Amaç

Yeni profil, topluluk, ödeme veya öğretmen özelliği açmadan ortak navigasyon sözleşmesini, kanonik öğrenme URL davranışını ve kalite kapısının ilk testlerini kurmak.

## Route / CTA / auth / faz matrisi

| Route | Katman | Auth | Faz | Primary CTA |
|---|---|---:|---|---|
| `/` | public | Hayır | live | Üye olmadan dene |
| `/dersler`, `/seviye-testi`, `/mufredat`, `/notlar` | public | Hayır | live | İçeriği keşfet / teste başla |
| `/ogrenme` | member | Hayır (guest örnek akış) | live | Kaldığın yerden devam et |
| `/yazma`, `/konusma` | member | Hayır | live | Görev/pratiğe başla |
| `/ogrenci-paneli` | member | Evet | live | Kaldığın yerden devam et |
| `/profil` | member | Evet | planned | Faz 0'da aktif navigasyona eklenmez |
| `/topluluk` | public | Hayır | preview | Yalnız yaklaşımı gösterir |
| `/topluluk/sinif/:id` | member | Evet | planned | Davetli sınıf modeli ayrıca onaylanır |
| `/yonetim` | operations | Evet | live | Kullanıcı navigasyonundan ayrı |

Kaynak sözleşme: `client/src/navigation/siteNavigation.ts`.

## Canonical `/ogrenme` sözleşmesi

`client/src/features/learning/learningUrl.ts` query sırasını `level → unit → lesson → sample` olarak sabitler. Geçersiz seviye `Tümü` değerine normalize edilir; boş değerler atılır; `sample=1` yalnız açık olduğunda yazılır. Browser geçişleri mevcut sayfadaki `pushState`, filtre değişimindeki `replaceState` ve `popstate` akışını korur.

## Açık kararlar

- Seviye testi yalnız `recommendedLevel` üretir; resmi belge veya otomatik üst seviye entitlement vermez.
- Katalog ve ders kimlikleri server-owned, versioned manifest kararı P1 veri/API işi olarak saklanır.
- Guest merge yalnız A1 örnek ders ilerlemesi için kullanılabilir.
- Gerçek ödeme sağlayıcısı ve öğretmen hizmet sözleşmesi seçilmeden ücretli entitlement açılmaz.
- Topluluk davetli, text-only, tek katman yorum ve moderasyon/audit hazır olduğunda açılır.

## Bu dilimde değişen dosyalar

- `client/src/navigation/siteNavigation.ts`: route metadata ve public/member/operations filtreleri.
- `client/src/features/learning/learningUrl.ts`: parse/serialize/normalize yardımcıları.
- `client/src/features/learning/learningUrl.test.ts`: canonical URL birim testleri.
- `client/src/pages/LearningLibrary.tsx`: merkezi URL serializer'a bağlandı.

## Kabul kriterleri

- [x] Aktif navigation dışında planned profil/topluluk sınıfı rotaları tutuluyor.
- [x] `/ogrenme` URL parametreleri deterministik serialize ediliyor.
- [x] Geçersiz seviye güvenli `Tümü` durumuna normalize ediliyor.
- [x] Home mobil menü Escape, `aria-expanded`, `aria-controls` ve route kapanış sözleşmesi.
- [x] HTTP route smoke scripti.
- [x] GitHub Actions CI: her push ve pull request'te `pnpm check`, `pnpm test`, `pnpm build`.
- [x] Playwright browser smoke ve accessibility/viewport iskeleti (bkz. `docs/a1-dondurma-ve-cta-duzeltme-raporu.md`).
- [ ] Placement metinlerinin `recommendedLevel` sözleşmesiyle hizalanması.

## Test durumu

- `pnpm check`: başarılı.
- `pnpm test -- --run`: başarılı; 7 test dosyası, 26 test.
- `pnpm build`: başarılı. Mevcut uyarılar korunuyor: platform config scriptinin module olmaması ve yaklaşık 658 KB minified client bundle.
- `pnpm smoke:routes http://127.0.0.1:3100`: başarılı; `/api/health` ve manifestteki 10 aktif sayfa rotası, toplam 11 rota HTTP 200 döndürdü.

Guest deneme CTA'sı `SAMPLE_LESSON_ROUTE` sabiti üzerinden gerçek `a1-tanisma` dersine bağlandı; `a1-1` yalnızca ünite kimliği olarak kullanılıyor. Tarayıcı dumanı, tam ders akışı, klavye tuzağı ve dört genişlikte yatay taşma kontrolleri Playwright ile doğrulandı.

`.github/workflows/ci.yml` Node 22 ve pnpm 10.18 üzerinde tip denetimi, birim testleri ve üretim derlemesini çalıştırır; ilk çalışma 35 saniyede başarıyla tamamlandı.

## Bilinen sınırlamalar

Bu dilim URL sözleşmesini merkezileştirir; henüz tüm route'lar runtime'da bu metadata'dan render edilmiyor. Bu bilinçli olarak düşük riskli bir geçiştir; sonraki dilimde Home navigasyonu metadata ile uyumlanırken görsel/ürün kapsamı genişletilmeyecek.

İkinci dilimde mobil menü `aria-expanded`/`aria-controls` ile kontrol edilebilir hale getirildi, Escape ile kapanma davranışı eklendi ve `/404` gerçek uygulama rotası olmadığı için aktif route manifestlerinden çıkarıldı. `/404` artık smoke kapsamına alınmıyor; bilinmeyen yolların 404 davranışı ayrı negatif HTTP testi olarak ele alınacak.
