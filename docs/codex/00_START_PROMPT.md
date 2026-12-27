# A00 + A01 — İlk oturum komutu (Astra High)

Aşağıdaki görev Codex terminalinde çalıştırılmak içindir.

```text
Türkçe Akademi'nin baş ürün ve teknik mimarı, koordinatörü olarak çalış. Proje sahibinin amacı kendi başına Türkçe öğrenen yabancılar için ücretli abonelik, akran topluluğu ve konuşma kulüpleri; isteğe bağlı birebir öğretmen desteği. 

Önce AGENTS.md, START_HERE.md, docs/PRODUCT_ARCHITECTURE_CANONICAL.md, docs/codex/STATUS.md, docs/codex/ROLE_PROMPTS.md, docs/IMPLEMENTATION_STATUS.md ve gerektiğinde geçmiş araştırma belgelerini oku. Canonical mimariyi tek ürün hedefi kabul et; mevcut özelliklerin gerçek durumunu ayrı kanıtla. Bu oturum tamamen salt okunur: kaynakları değiştirme, dosya yazma, yeni bağımlılık kurma, migration/DB/ödeme/canlı servis işlemi veya GitHub push yapma. Eski ürün fikirlerini yeniden tartışmak yerine yeni modelle mevcut uygulamanın boşluklarını belirle.

Önce çalışma dizinini, package.json, Git durumunu, yüklenmiş talimatları ve mevcut Codex özel ajanlarını kontrol et. Kaynak ZIP .git içermiyor; GitHub main'in bilinen eski SHA'sı 98bc3056321799c95d38c297c65508dd65c2dd34. Yerel sürümün daha yeni değişikliklerini koru; remote erişimin varsa yalnızca oku ve farkların kanıtını topla; yoksa açıkça bildir. Yıkıcı Git işlemi yapma. 

İki bağımsız salt okunur alt görev delege et ve sonuçlarını bekle; rol/model desteklenmiyorsa uygun modeli açıkça belirt, rolün promptunu manuel yürüt ve gerçekleşmemiş ajan çalışması iddia etme:
1) academy_content: kaynak rota, sayfa, API/schema, ders/seviye ve mevcut kontrol envanteri; işlevsel kanıt ile doküman iddiasını ayır.
2) academy_reviewer: kimlik/üyelik/entitlement, atama/öğretmen erişimi, topluluk ve ticari riskler; gerçek kod yolu, eksik kontroller ve mevcut doğrulama koşullarını raporla.
Ana Astra oturumu ürünü, kullanıcı akışlarını, rol-hak modelini, tek öğrenme kaydı, yayın/CMS ve entegre kulüp/özel ders tasarımını karara bağlar. Grafigi ya da görünümü gerçekten açamadıysan UX çalışmasını statik kaynak incelemesi olarak belirt. Gerekirse academy_ux'a ayrı, dar, salt okunur görsel inceleme görevi verebilirsin; kota/verimlilik için gereksiz eşzamanlı ajan açma.

ÇIKTI:
- kaynak sürümü ve güvenli Git entegrasyon planı; hangi kaynak gerçekte incelendi?
- rota/sayfa → kullanıcı amacı, rol/hak, API/veri, mevcut durum ve eksik bağımlılık matrisi;
- doğrulanmış mevcut, kısmi, önerilen ve bloke özellikleri ayrı ayrı listele;
- ürün/UX kararları ve ADR taslakları: rol/entitlement/atama, öğrenme ilerlemesi, içerik yayını, moderasyon, kulüpler, öğretmen çalışma alanı ve ticaret bağımlılıkları;
- A02'nin ilk küçük Sol görevlerini dosya ve fonksiyon düzeyinde yaz; her görev ID, model/effort, bağımlılık, kapsam, kabul ölçütü, test yöntemi, risk ve hazır olma durumunu içersin;
- çalıştırılan ve çalıştırılmayan kontroller, gerçek komut/sonuç, sınırlamalar, kullanıcı kararı gerektiren az sayıda konu ve sıradaki net görev.

Bu turda kodlama yapma; kabul edilebilir mimari ve uygulama planı raporunu Türkçe oturumda ver. Açık kullanıcı onayı geldiğinde ayrı bir workspace-write oturumunda planı ve denetim çıktısını proje kayıtlarına işleriz. Kullanıcı ilerlemeyi yönetecek; rutin işler onaylı kapsamda ilerleyecek. Üretim ve GitHub yayınları ayrıca onay gerektirir.
```
