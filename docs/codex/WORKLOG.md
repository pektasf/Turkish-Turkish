# Uygulama kayıt defteri

2026-12-28 — Devir paketi: güncel yerel kaynak, kanonik mimari ve geçmiş araştırma, AGENTS.md, 5 proje ajanı, proje concurrency ayarı, CLI başlangıç ve iş devri komutları eklendi. Ürün kodu değiştirilmedi; üçüncü taraf servis veya ödeme başlatılmadı; GitHub push yapılmadı. Yerelde gerçek Codex model keşfi ve tam-stack kabul henüz yapılmadı.

Sonraki onaylı görevlerde aşağıdaki kayıt şablonunu doldur:

## YYYY-AA-GG — Görev ID / aşama
- Sahibi, gerçekten kullanılan model ve reasoning:
- Hedef ve kabul koşulları:
- Başlangıç kaynak sürümü / branch / değişiklikler:
- Değişen dosyalar ve gerekçe:
- Kontroller (tam komut, gerçek sonuç, kapsam):
- Bağımsız inceleme / bulgular / kanıt:
- Durum: PASS / FAIL / BLOCKED / NOT RUN
- Varsayımlar, kararlar, riskler, sahip onayı gerekenler:
- Sonraki iş ve sorumlu:

## 2026-12-28 — A00 / QA-00 · PASS

GitHub pektasf/Turkish-Turkish main, 98bc3056321799c95d38c297c65508dd65c2dd34. Kaynak ZIP'in geçmişi bilinmiyor. git ls-remote ağ kısıtı nedeniyle başarısız oldu. Yetkili git -c core.autocrlf=false clone --no-checkout --single-branch --branch main https://github.com/pektasf/Turkish-Turkish.git .academy-integration başarılı. Dal integration/a00-local. Farklı Windows sahibi nedeniyle yalnız komut bazında bu klasöre safe.directory verildi.

Git ls-tree, git diff ve Node fs karşılaştırması [envanterde](A00-inventory.tsv). Devir anında 284 GitHub dosyası, 29 M değişik, 24 A yeni, 248 EOL yalnız satır sonu, 7 eşit, 0 eksik. node_modules, .manus-logs ve entegrasyon dizini hariç. Boş .gitkeep ilk doğrulamada yanlış reddedildi. Boş dosyayı geçerli kabul ederek tekrar karşılaştırdık. TSV ilk gruplamada eksik çıktığı için Git listesinden yeniden üretildi. Ayrı Luna High QA-00 53 dosyanın SHA-256 eşitliğini ve iki rota listesinin 15/15 eşliğini doğruladı. Tampon alanındaki 53 kaynak dosyasının git write-tree kimliği 25f85bb7523946592cad11a678e696a98473df44. Bu kimlik denetim belgeleri eklenmeden önceki ağacı gösterir. Değişiklikler yerel indekste, HEAD hâlâ main tabanında. Commit ve push yapılmadı.

### Başlangıç kontrolleri

Entegrasyon dizininde ilk üç pnpm çağrısında yerel çalıştırıcılar bulunamadı. Yalnız süreç PATH başına ../node_modules/.bin eklendi. Kilit dosyası kaynakla eşleşiyor. Temiz bağımlılık kurulumu ayrıca sınanmalı.

| Komut | Durum ve kanıt |
|---|---|
| pnpm.cmd check | PASS, tsc --noEmit çıkış 0 |
| pnpm.cmd test | PASS, Vitest 22 dosya, 75 test. platform.test.ts sırasında OAuth adresi eksik uyarısı çıktı. |
| pnpm.cmd build:static | PASS, Vite 7.3.7. /api/platform/config.js klasik betik uyarısı, gerçek config yanıtı doğrulanmadı. |
| Vite preview 127.0.0.1:4187 ve node scripts/route-smoke.mjs --static http://127.0.0.1:4187 | PASS, 15/15 HTML HTTP 200. Önizleme kapatıldı. |
| pnpm test:e2e, pnpm smoke:routes, gerçek mobil/masaüstü ve tam derleme | NOT RUN. dev/start ve Playwright Windows kabuk uyumu A02-01. |
| MySQL, OAuth, yetki ve hesap izolasyonu | BLOCKED, izole test ortamı doğrulanmadı. Sağlayıcı, canlı ödeme, rezervasyon ve gerçek pilot NOT RUN. |

## 2026-12-28 — A01 / PLAN-01 · ONAY BEKLİYOR

Sol Medium (academy_builder) bağımlılık ve teslim sırasını çıkardı. Önceki Luna envanteri ve bağımsız Sol incelemesi birleştirildi. Görsel inceleme statik kaynakla sınırlı. Bu turda hazırlanan belgeler STATUS.md, WORKLOG.md, PLAN.md ve A00-inventory.tsv. Ürün kodundaki farklar devir paketinden geldi.

| Kanıt | Karar veya risk | Sorumlu ve doğrulama |
|---|---|---|
| client/src/navigation/siteNavigation.ts:16, public/manus-routes.json, server/routers.ts:17 | 15 rota, 9 ana grup ve drizzle/schema.ts içinde 28 tablo tanımı. Free örnek ve talep var. A1 yayın incelemesi açık. | A03 eğitim editörü ve A08 görsel kabul. |
| LearningLibrary.tsx:192–207,300 ve StudentDashboard.tsx:28 | Giriş panele dönerken aktarım yalnız öğrenme sayfasında. Hesaba bağlı olmayan yerel işaret başka oturumda işlenebilir. Yüksek risk. | A02-03–05, sentetik A/B hesapları ve eşzamanlı talep. |
| server/routers.ts:72–110, drizzle/schema.ts:56–98 | Önceki tek tabloya geçiş önerisi daraltıldı. İki ekran lessonProgress.mine kullanıyor. mergeGuestProgress etkinlik kaydı yazıyor. | ADR-02, ders kaydı korunur. Tekrar ve öğretmen özetleri ortak sunucu sonucuna bağlanır. |
| server/db.ts:224,248 ve server/_core/sdk.ts:299 | İkinci oturum ve kısmi hesap silme riski yüksek. OAuth yeniden eşitleme etkisi belirsiz. | A02-06, iki oturum ve saklama kararı. |
| server/db.ts:415,438,464,481 | Yetki filtresinden önce rapor sınırı, atama bitişi ve özel profil kapsamı yüksek risk. | A04 ve A06, sınıf ayrımı ve süre sonu testleri. |
| server/commercePolicy.ts:14 ve server/db.ts:528 | Hak iptali, ödeme tekrarı ve sunucudan içerik kontrolü ticari açılış için kritik. | A07, sağlayıcı test olayları ve erişim kanıtı. |

Sıradaki iş plan onayı sonrası A02-01. Güncel görev kapsamı ve sorumlular [PLAN.md](PLAN.md) içinde. Pilot ve satış kabulü açık.
