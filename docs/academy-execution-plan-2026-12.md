# Türkçe Akademi — Onaylı Akademi Uygulama Planı
> **Durum notu (2026-12-27):** Bu belge önceki kapsam kararlarını içerir ve güncel ürün yönünün yerine geçmez. Güncel ürün/abonelik/kurs/topluluk/tasarım kapsamı için [docs/PROJECT_EXECUTION_PLAN.md](PROJECT_EXECUTION_PLAN.md) ve [PRODUCT_STRATEGY.md](../PRODUCT_STRATEGY.md) esas alınmalıdır.


**Tarih:** 2026-12-18  
**Durum:** Uygulamaya geçildi; bu belge aktif yürütme planıdır.

## Ürün tezi

Türkçe Akademi, yabancılara Türkçeyi gerçek hayat bağlamında öğreten, öğrenme rotası merkezli bir çevrim içi akademidir. Sosyal ağ, ödeme ekranı veya öğretmen rezervasyonu ürünün merkezi değildir; bunlar doğrulanmış öğrenme çekirdeğinin üzerine eklenen destek katmanlarıdır.

Ana döngü:

```text
Keşfet → Seviyeni anla → Örnek dersi dene → Rota oluştur →
Beceri çalış → Kanıt üret → İlerlemeni gör → Tekrar et → Gerekirse destek al
```

## Kullanıcı katmanları

1. **Ziyaretçi:** Notları, müfredatı, seviye testini ve girişsiz örnek dersi görür.
2. **Ücretsiz üye:** A1 rotasını, ilerleme kaydını, test geçmişini, temel profilini ve beceri pratiklerini kullanır.
3. **İlerleyen üye:** Ders denemeleri, beceri kanıtları ve tekrar durumuyla rotasını sürdürür. Üst seviye yalnız test puanıyla açılmaz.
4. **Destekli/ücretli üye:** Öğretmen geri bildirimi, atanmış sınıf veya canlı ders gibi açıkça tanımlanmış hizmetleri alır. Ücret, sertifika veya CEFR garantisi değildir.
5. **Öğretmen:** Yalnız atanmış öğrenci/sınıf kapsamını görür; yönetici veya içerik editörü yetkisi taşımaz.
6. **Yönetici/moderatör:** İçerik yayın durumu, operasyon, moderasyon ve audit kapsamına role göre erişir.

## Fazlar ve çıkış kapıları

### P1 — Öğrenme ilerlemesi ve kanıt omurgası

- `profiles`, `learner_progress`, `skill_evidence`, `learning_events` veri sözleşmelerini ekle.
- Ders, etkinlik, deneme, beceri, kriter, rubrik sürümü ve içerik sürümünü ayır.
- Server-owned katalog, idempotent completion ve erişim önkoşullarını koru.
- Profil tercihleri, veri görünürlüğü, export/delete ve guest merge sınırlarını tanımla.
- “Devam et” son etkinliğe, “Tekrar” yeni denemeye bağlansın.

**Çıkış kapısı:** migration statik kontrolü, tRPC input/output testleri, ownership/IDOR testleri, `pnpm check`, `pnpm test`, `pnpm build`, HTTP ve Playwright smoke.

### P2 — A1 beceri rotası ve içerik kalitesi

- A1-1, A1-2, A1-3 ve A1-12’de okuma, dinleme, yazma ve konuşma evidence akışlarını aç.
- Açık uçlu görevlerde otomatik yeterlilik iddiası verme; `needs_review` durumunu kullan.
- A1-5 ve A1-6 içeriklerini aynı ders standardıyla tamamla.
- Kelime kartı ve ilk 1–3–7 günlük tekrar kuyruğunu ekle.

**Çıkış kapısı:** içerik kalite matrisi, telif/lisans kaydı, ses/transkript alternatifi, reduced-motion ve klavye testleri.

### P3 — Profil, gizlilik ve kontrollü davetli topluluk

- Server-side profil tercihleri ve minimal veri yaşam döngüsü.
- Davetli sınıf, kanal içi text-only gönderi ve tek katman yorum.
- Rapor, block, mute, görünürlük ve audit olmadan public feed açma.
- 10–20 davetli kullanıcıyla kapalı pilot.

**Çıkış kapısı:** davetsiz erişim, başka sınıf IDOR, duplicate mutation, role escalation, report-audit ve moderation E2E testleri.

### P4 — Öğretmen görünümü ve destek hizmetleri

- Atanmış sınıf/öğrenci kapsamlı salt-okunur öğretmen görünümü.
- Rubrik geri bildirimi, görev atama, inceleme kuyruğu ve SLA.
- Öğretmen yetkisini admin ve içerik editöründen ayır.

**Çıkış kapısı:** RBAC matrisi, ownership testleri, audit ve öğrenci veri minimizasyonu.

### P5 — Ticari ve canlı eğitim katmanı

- Önce plan/entitlement sözleşmesi, sonra sağlayıcı seçimi.
- Stripe veya eşdeğer ödeme entegrasyonu; webhook idempotency, iade/iptal ve vergi/ülke kararları.
- Canlı ders, takvim, rezervasyon ve hatırlatmalar.
- Ücretsiz öğrenme çekirdeği ücretli erişim olmadan çalışmaya devam eder.

**Çıkış kapısı:** ödeme sandbox, duplicate webhook, entitlement revocation, refund ve erişim matrisi testleri.

### P6 — Uluslararasılaşma ve öğretmen denetimli kişiselleştirme

- Önce tek hedef pazar ve arayüz dili pilotu.
- Dil bazlı içerik/metadata sözleşmesi.
- Öğretmen denetimli öneriler; AI hiçbir zaman resmi seviye veya öğretmen kararının yerine geçmez.

## Değişmez ürün kuralları

- Placement sonucu yalnız `recommendedLevel` başlangıç önerisidir; resmi belge değildir.
- Üst seviye erişimi yalnız test puanına bağlanmaz.
- Public topluluk, moderasyon ve audit hazır olmadan açılmaz.
- Ücretli üyelik daha yüksek CEFR, otomatik sertifika veya garanti edilmiş başarı anlamına gelmez.
- Gerçek olmayan akışlar Preview/pilot/planned olarak etiketlenir.
- Her dilim: kabul kriteri → test → uygulama → check/test/build → manuel/mobil/klavye kontrolü → ayrı commit.

## İlk uygulanacak dilim

Bu planla birlikte P1 veri sözleşmesinin ilk adımı başlatıldı: profil, learner progress, skill evidence ve learning events için migration/schema taslağı; ardından server prosedürleri ve ownership/idempotency testleri gelecektir. Gerçek veritabanına migration uygulaması, statik testler ve güvenli yerel doğrulama tamamlanmadan yapılmayacaktır.
