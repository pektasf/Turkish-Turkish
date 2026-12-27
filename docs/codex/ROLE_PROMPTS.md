# Codex ekip yönetimi — yeniden kullanılabilir görev komutları

Bu dosyadaki metinler terminalde doğrudan görev olarak kullanılır. Belirli görev ID, kapsam ve kabul ölçütlerini gerçek A00/01 raporundan al; yer tutucuları doldur. Bir önceki onaylanmış kapı tamamlanmadan sonraki aşamaya atlama. `.codex/agents/` dosyaları mevcutsa Codex'e rolü açıkça ata; keşfedilmiyorsa aynı metni seçilen modelle manuel kullan. Hiçbir model adı tek başına erişim hakkı değildir.

## Model ve ekip organizasyonu

| Rol | Ajan | Önerilen model | Görev | Yetki |
|---|---|---|---|---|
| Koordinatör | Ana oturum | Astra High (planlama), Sol Medium/High (uygulama) | Plan, kapsam, görev dağıtımı, tutarlılık, rapor | İş aşamasına göre |
| Ürün/teknik mimar | `academy_architect` | Astra High | Mimari, öğrenme, veri, üyelik, kritik karar/ADR | Salt okunur |
| Ana geliştirici | `academy_builder` | Sol Medium; zor entegrasyonda Sol High | İçi dolu ekran/API/akış, küçük kod değişiklikleri | Kapsamı açıkça verilen dosyalar |
| UX kalite | `academy_ux` | Terra Medium; erişilemezse Sol Medium | Gerçek ekran/akış, erişilebilirlik, görsel kalite | Salt okunur |
| İçerik/operasyon | `academy_content` | Luna High | Envanter, standartlaştırma, küçük veri/doküman işleri | Varsayılan salt okunur |
| Bağımsız inceleme | `academy_reviewer` | Astra High | Güvenlik, RBAC, erişim, yarış, test ve yayın riskleri | Salt okunur |

Kurallar: bir ana yazıcı; paralel yalnız bağımsız okuma veya ayrılmış dosya alanları. Kapsam tamamlandığında tüm ajanlardan bulguyu topla. Aynı işi beş kez inceletme; ek ajan kullanımının kotaya etkisi vardır. Kritik özel işte Astra'nın daha yüksek reasoning seviyesi, varsa, ana oturum `/model` üzerinden seçilir. CLI'de `/subagents` ile başlayan işleri takip et. Her oturum sonunda gerçekleşen model/rol ve sonuçları raporla. Özel model sabitlemesi TOML'de bulunur; model değişirse kullanılabilir seçim ve mevcut CLI desteği doğrulanır. Yeni global izin/skill/MCP kurma.

## A00/01 — Başlat (Astra)

`00_START_PROMPT.md` dosyasını gönder. Salt okunur kal.

## A02–A07 — Onaylı bir iş dilimini uygula (Sol)

```text
AGENTS.md, docs/PRODUCT_ARCHITECTURE_CANONICAL.md, docs/codex/STATUS.md ve son denetim/ADR'yi oku. [GÖREV-ID] onaylıdır. İş: [hedef ve kabul kriterleri]. Kapsam: [doğrulanmış dosyalar/modül]. Ön koşul: [önceki PASS kapısı].
Ana yazıcı olarak mevcut kodu incele, küçük ve güvenli çözümü uygula. Sadece bu görev için gerekli kaynakları değiştir; davranışı, API/rol/yetki, boş/hata/yükleniyor durumlarını koru. Mimari çelişki çıkarsa uygulamayı durdur ve academy_architect'a salt okunur inceleme ver. Karmaşık işte Sol High; basit işte Sol Medium. Bağımsız ek inceleme gerekiyorsa academy_reviewer'a diff ve kabul ölçütlerini ver, dosya yazma yetkisi verme.
Görev için uygun kontrol ve onaylı sentetik senaryoları çalıştır. Status ve Worklog'a gerçek sonuç/komut, diff, kabul durumu, risk ve sonraki görev ID'sini kaydet. Kullanıcı onayı olmadan push, üretim, canlı ödeme, veri silme, gerçek DB migration yapma. Sonuç raporu Türkçe.
```

Aşama 02: kimlik/öğrenme ve tek ilerleme kaynağı; 03: A1 pedagojik yayın ve stüdyo; 04: topluluk/rapor/engel; 05: kulüp ve eşzamanlı kapasite; 06: öğretmen atama/ödev/feedback; 07: ticaret/hak/sona erme. Tam aşama kabulünü tek bir alt görevin bitmesiyle karıştırma.

## Araştırma ve ürün kararı (Astra)

```text
academy_architect rolünü görevlendir. [soru/çelişki] için gerçek kaynak dosyalarını, kanonik mimariyi ve gerekiyorsa resmi teknik belgeleri incele. Mevcut davranış/öneri farkı, varsayımlar ve riskleri belirt. Tek bir öneri, gerekçesi, alternatifin kısa reddi, ADR taslağı, bağımlılık, kabul kriterleri ve etkilenebilecek dosyalar döndür. Kod değiştirme.
```

## UX/erişilebilirlik kontrolü (Terra veya Sol)

```text
academy_ux rolünü görevlendir. [URL/rotalar/akış] için 360–390 px mobil ve gerçek masaüstü görünümünü, klavye/focus ve form durumlarını gözden geçir. Tarayıcı/ekran görüntüsü erişimi varsa gerçek render'ı kullan; yoksa kaynak incelemesi ile sınırlı olduğunu belirt. Öğrencinin ilk başarısı, öğrenmeye dönmesi, akran pratiği ve ücretli geçişte açıklık üzerine odaklan. Dosya değiştirme; her bulguya rota, adım, etki, önem, kanıt ve önerilen kabul kontrolü ekle. Uygulama değişiklikleri Sol'a devredilsin.
```

## İçerik ve matris desteği (Luna)

```text
academy_content rolünü görevlendir. Yalnız [belirli küçük veri/rota/metin/ünite grubu] kapsamını incele. Şablon [format], kaynak referansı, çelişki veya eksik metadata ve doğrulanması gereken dili listele. Akademi derslerinin gerçek yaşam/CEFR hedefi, açıklama, örnek, pratik, geri bildirim, tekrar ve üretim açısından tutarlılığını göz önünde bulundur. İçerik taslağını yayımlanmış ders olarak sunma. Açıkça belirtilmedikçe hiçbir dosyayı yazma. Sonucu kısa tablo olarak dön.
```

## Bağımsız güvenlik/kalite inceleme (Astra)

```text
academy_reviewer'a [görev ID], [değişiklik/diff], [kabul ölçütleri] ver. Sadece oku. Erişim ihlali, veri sızıntısı, rol ve entitlement ayrımı, atanmış öğrenci dışı erişim, atama/abonelik sona ermesi, moderasyon, eşzamanlı rezervasyon, yanıltıcı ticaret, test boşluğu, hata durumlarını ara. Her bulguda önem, dosya/satır, gerçek yürütme yolu, yeniden üretme koşulu ve önerilen düzeltme. Geçen, kalan, çalıştırılmayan kontrolleri ayrı ver. Düzeltmeyi yapan ajan olma. Ana koordinatör bulguları birleştirip gerekli onaylı düzeltmeleri Sol'a verir.
```

## A08 — Pilot ve yayın adayı kabulü

```text
A00–A07 için kanıtlı kabul durumlarını ve eksik dış bağımlılıkları topla. academy_ux ile gerçek mobil/masaüstü öğrenci akışlarını, academy_reviewer ile auth/üyelik/öğretmen/topluluk/ödeme sınırlarını gözden geçir. Sadece onaylı staging/test verisi. Gerçek kaydı ve uçtan uca sonuçları kontrol et; fiyat, canlı kulüp, ödeme, moderasyon veya E2E çalışmadıysa BLOCKED/NOT RUN. A1 içerik yayın onayı, operasyon sahibi, gizlilik/şartlar ve pilot hazırlığının varlığını kontrol et. Düzeltme ve pilot ölçüm listesini çıkar. Canlı yayına geçme veya GitHub push yapma; sahibi için onay gerektiren noktaları belirt.
```

## Yeni oturum / limit sonrası devam

```text
AGENTS.md'yi, docs/PRODUCT_ARCHITECTURE_CANONICAL.md'yi, docs/codex/STATUS.md ve WORKLOG.md'yi oku. Git durumu, devam eden iş, kapsam, en son kontrol ve bir sonraki görev ID'sini doğrula. Mevcut değişiklikleri koru, aynı görevi baştan üretme. [görev-ID] için son gerçek kanıttan devam et; onaysız yayın/harici entegrasyon yapma. Gereken modeli seç veya rolü delege et. Çıktı ve kayıtları güncelle.
```

## Devir şablonu (ana ajanın alt ajana verdiği görev)

- Görev ID ve aşama:
- Ajan adı / model / reasoning (gerçekte seçileni doğrula):
- Amaç ve okunacak dosyalar:
- İzinli düzenleme alanı veya salt okunur:
- Bağımlılıklar, kapsam dışı, yasaklar:
- Kabul ölçütleri / doğrulama:
- Dönüş: bulgular, dosya/satır kanıtları, değişiklik, kontrol durumu, risk, önerilen sonraki adım.
