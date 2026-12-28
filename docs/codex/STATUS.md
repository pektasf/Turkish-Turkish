# Türkçe Akademi — ortak ilerleme durumu

**28 Aralık 2026 — A00 tamamlandı, A01 planı onay bekliyor.** Çalışma dizini proje kökünden `.academy-integration`, dal `integration/a00-local`. Bu dosya ve WORKLOG kökte de devir için eşlendi. Yeni oturumda entegrasyon kopyasını esas al. [Ekip, görevler ve kararlar](PLAN.md) · [Denetim](WORKLOG.md) · [Envanter](A00-inventory.tsv)

| Aşama | Durum | Mevcut kanıt / gereken |
|---|---|---|
| Önceki araştırma | Raporlar mevcut | `docs/research-historical/`; önceki modelle yeni ürün yönü çelişirse kanonik belge geçerli |
| A00 Kaynak sabitleme | PASS | main 98bc3056321799c95d38c297c65508dd65c2dd34, 308 kaynak, 53 yerel fark indekste. Kontroller WORKLOG içinde. |
| A01 Ürün/UX sözleşmesi | ONAY BEKLİYOR | PLAN.md v1. Statik UX incelemesi yapıldı. Tarayıcı kabulü NOT RUN. |
| A02 Kimlik/??renme | IN PROGRESS | Mevcut parçalar var; gerçek backend kabulü yok |
| A03 İçerik/stüdyo | NOT STARTED (yeni sözleşme) | A1 deneyimi var; yayın kalite kapısı ve CMS eksik/inceleme gerekir |
| A04 Topluluk | NOT STARTED (yeni sözleşme) | Sınırlı kanal, rapor, moderasyon kodu; uçtan uca gerçek pilot yok |
| A05 Kulüpler | NOT STARTED | Gerçek program, rezervasyon, host/kapasite akışı doğrulanmadı |
| A06 Öğretmen | NOT STARTED | Atama temeli var;tam öğretmen çalışma alanı ve erişim kontrolü kabulü eksik |
| A07 Ticaret | BLOCKED — dış koşullar | Sağlayıcı ve iş koşulları doğrulanmadan canlı ödeme yok |
| A08 Pilot | NOT STARTED | Staging, A1 yayın, moderasyon, e2e ve gerçek pilot |
| A09 Büyüme | NOT STARTED | A1 doğrulaması sonrası A2/B1 ve diğer seviyeler |

**Sonraki iş** — Plan onayını kaydet, Sol ile A02-01'i başlat. İzole hesap ve DB erişimi gerektiren kabul ayrı izlenir. Üretim, dış hizmet, gerçek veri, geri döndürülemez işlem ve GitHub yayını için sahip kararı gerekir.
