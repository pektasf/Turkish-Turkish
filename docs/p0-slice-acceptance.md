# P0 dilimi — kabul ve takip notu

## Kabul sonucu

P0 öğrenme akışı dilimi geçmiştir. İstemci URL durumu, deep-link, Back/Forward ve Escape/Kapat davranışı; erişilebilir lesson dialog; rota sırasından `nextLesson`; server-owned lesson allowlist, sıralı A1 önkoşulu ve idempotent tamamlanma uygulandı. Public `applications.create` ve `testAttempts.create` mutation’ları için payload limiti, IP/route rate limit ve exact payload duplicate suppression eklendi.

## Değişen ana dosyalar

- `client/src/pages/LearningLibrary.tsx`
- `client/src/features/learning/LessonDialog.tsx`
- `client/src/features/learning/learningNavigation.ts`
- `client/src/features/learning/learningNavigation.test.ts`
- `server/learningCatalog.ts`
- `server/learningCatalog.test.ts`
- `server/routers.ts`
- `server/db.ts`
- `server/_core/index.ts`
- `TODO.md`

## Testler ve sonuçlar

- `pnpm check` — geçti.
- `pnpm test` — geçti: 5 test dosyası, 17 test.
- `pnpm build` — geçti. Vite’in mevcut module-script ve chunk-size uyarıları hata değildir.
- `GET /api/health` — HTTP 200.
- `GET /manus-routes.json` — HTTP 200.
- `GET /ogrenme` — HTTP 200.

## Bilinen sınırlamalar

- Modal arka planının modal dışı kardeşleri açılışta `inert` ve `aria-hidden` yapılıyor, kapanışta önceki değerleri geri yükleniyor. Otomatik axe/Playwright klavye matrisi henüz eklenmedi.
- Public mutation rate-limit bellekte tutuluyor; çoklu instance/kalıcı dağıtık limit için ileride merkezi store gerekir.
- Duplicate suppression istemci IP’si ve normalize edilmemiş istek gövdesinin hash’ine dayanır; kalıcı idempotency anahtarı sözleşmesi sonraki backend dilimidir.
- Gerçek hesap, kalıcı kullanıcı ürünü, ödeme, öğretmen hizmetleri ve Supabase kapsam dışıdır; çalışan özellik gibi sunulmamıştır.

## Sonraki adım

P0 geçmeden A1 Ünite 5–6 içerik kodlamasına başlanmayacağı kuralı korunmuştur. Sonraki dilim, Ünite 5–6 içerik envanteri ve telif/ses/kelime sözleşmeleri için önce kabul kriteri ve test planının hazırlanmasıdır.
