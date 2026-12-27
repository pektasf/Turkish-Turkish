# Türkçe Akademi — VS Code ve Codex başlangıcı

**Devir tarihi:** 28 Aralık 2026. Bu paket güncel yerel kaynak kopyasını, proje belgelerini ve Codex çalışma düzenini içerir. Ürün henüz canlı ödeme/üye operasyonu için hazır değildir.

## 1. Windows'ta aç ve önizle

ZIP'i boş bir klasöre çıkart. Tek proje klasörü `TurkceAkademi`'dir; içinde `package.json`, `AGENTS.md`, `client/`, `server/`, `drizzle/` vardır. Bu klasörü VS Code'da **File > Open Folder** ile aç. Terminal > New Terminal (PowerShell):

```powershell
Get-Location
Test-Path .\package.json
Test-Path .\AGENTS.md
corepack pnpm install --frozen-lockfile
corepack pnpm dev:static
```

İki `Test-Path` sonucu da `True` olmalıdır. Önizleme: http://localhost:3000 (terminal açık kalsın). Port kullanımda ise önce hangi süreç olduğunu tespit et; bilinmeyen bir süreci kapatma. `corepack` yoksa mevcut Node/pnpm kurulumunu kontrol et; paket yöneticisi sürümü `package.json` içinde sabit `pnpm@10.18.0`. Statik build: `corepack pnpm build:static`, çıktı `dist/public`. Bu, gerçek backend, hesap veya ödeme testi değildir.

## 2. Codex'i başlat

VS Code'da **ikinci** terminali aç; aynı proje kökünde olduğunu doğrula. Daha önce kullandığın Codex CLI üzerinden:

```powershell
codex --version
codex --sandbox read-only --ask-for-approval on-request
```

CLI'nin istediği normal proje güveni/giriş akışını kullan; parola, API key veya ödeme bilgisi belgeye yazılmaz. İlk oturum salt okunur denetim içindir. ZIP bir Git çalışma kopyası değildir. Başlangıç sürümün Git olmadan çalışmayı reddederse önce `codex --help` ile davranışı doğrula, Git geçmişi uydurma; gerekiyorsa doğru GitHub klonuyla ayrı bir çalışma dalı hazırlamak için proje sahibine rapor ver. `AGENTS.md` dosyasının kendiliğinden okunabilmesi için Codex'i doğrudan proje kökünden çalıştır.

Codex içinde `/model` ile **GPT-6.3 Astra — High** seç. Model listesi hesap ve CLI sürümüne göre değişir. Astra yoksa mevcut güçlü modelle başlayıp kullanılan modeli belirt. `/status` ile model ve izinleri kontrol et. Sonra `docs/codex/00_START_PROMPT.md` içeriğini tek mesaj olarak Codex'e gönder veya şu kısa tetikleyiciyle aynı görevi iste:

> AGENTS.md ve docs/codex/00_START_PROMPT.md dosyalarını oku. İlk görevi eksiksiz başlat; belirtilen alt ajanları kullan; salt okunur kal.

Bu ilk işte rapor terminalde döner; kaynaklara dokunulmaz. Onay sonrası normal `workspace-write` izinli yeni bir geliştirme oturumu açılabilir; mevcut güvenlik/approval ayarlarını devre dışı bırakma. Gerçek `main` ile yerel kaynak farklarını güvenli şekilde birleştirmeden geliştirme geçmişini başlatma.

## 3. Ekip dosyaları

| Dosya | Amaç |
|---|---|
| `AGENTS.md` | Kalıcı çalışma kuralları, ürün hedefi, yetki ve kalite kapıları |
| `.codex/config.toml` | En fazla 3 eşzamanlı alt ajan; global ayarlara dokunmaz |
| `.codex/agents/academy_architect.toml` | Astra High: mimari ve ürün kararı |
| `.codex/agents/academy_builder.toml` | Sol Medium: uygulama; karmaşık işte Sol High |
| `.codex/agents/academy_ux.toml` | Terra Medium: gerçek ekran ve UX incelemesi |
| `.codex/agents/academy_content.toml` | Luna High: hızlı ve dar kapsamlı görevler |
| `.codex/agents/academy_reviewer.toml` | Astra High: bağımsız kalite ve güvenlik incelemesi |
| `docs/PRODUCT_ARCHITECTURE_CANONICAL.md` | Onaylanacak ürün/mimari modeli ve A00–A09 geliştirme sırası |
| `docs/codex/ROLE_PROMPTS.md` | Hazır aşama, inceleme, uygulama, devir ve yayın komutları |
| `docs/codex/STATUS.md`, `WORKLOG.md` | Oturumlar arası ortak takip ve kanıt |
| `docs/research-historical/` | Önceki denetim, pazar/UX ve doğrulama raporları; yeni model öncelikli |

Projeye özel alt ajan dosyaları güncel resmi Codex TOML şemasına göre hazırlanmıştır. Gerçek yerel CLI'de keşif ve model erişimi henüz denenmedi. Codex başlatıldığında roller görünür/yüklenir mi kontrol et; `/subagents` aktif ajanları gösterir. Model veya rol desteklenmiyorsa `ROLE_PROMPTS.md` bölümünü eşdeğer bir modelle ana oturumda veya ayrı kontrollü oturumda kullan. Özellikle Terra CLI seçicide yoksa Sol Medium ile UX rolü uygulanabilir. Kod yazabilen ajana salt okunur talimat vermek tek başına teknik güvenlik sınırı değildir: ana oturum izinleri geçerlidir.

Luna'nın önceki mimari belgedeki Low/Light önerisi kavramsal maliyet önerisiydi; güncel Codex subagent rehberindeki başlangıç ayarı High olduğundan rol dosyası buna göre yapılandırıldı. Luna'yı dar kapsamda tutarak kullanım sınırını koru. Ayrı ajanlar ek model çalışması olduğundan kota tüketimi artabilir.

## 4. Devam etme

A00/01 denetim raporu hazır olduğunda önce kaynak ve ürün sözleşmesi doğrulanır. Onaylı uygulama dilimlerinde Sol ana yürütücü, Astra mimari/inceleme, Terra ekran kontrolü, Luna dar kapsamlı destek olur. Her aşamada kanıt ve kalan işi kayıt altına al. Yeni oturumda `STATUS.md` ve `WORKLOG.md` dosyaları bağlamı geri kurar.

## 5. Git ve hazır olmayanlar

Kaynak kopyası, önceki GitHub incelemesindeki `98bc3056321799c95d38c297c65508dd65c2dd34` commit'inden sonra yerel değişiklikler içeriyor. Bu arşiv `.git` içermez; güncel remote ayrıca kontrol edilir. GitHub'a hiçbir şey gönderilmedi. Mevcut yereli koru, ayrı git klonunda karşılaştır ve kullanıcı onayından sonra korunacak değişiklikleri doğru Git geçmişine aktar.

MySQL ve kimlik/oturum altyapısı yapılandırılmadan full-stack kabulü tamamlanmış sayılmaz. Kaynakta README'nin önceki `.env.example` yönlendirmesiyle eşleşen dosya yoktu; gerçek ortam değişkenleri ve Windows full-stack komutu A00'da koddan doğrulanacak. Ödeme sağlayıcısı, satış koşulları, canlı kulüp zamanları ve gerçek pilot dış bağımlılıklardır. Statik önizleme işlevsel demo olarak değerlendirilir, ticari canlı ürün olarak değil.

## Resmi CLI başvuru belgeleri

- https://learn.chatgpt.com/docs/agent-configuration/agents-md
- https://learn.chatgpt.com/docs/agent-configuration/subagents
- https://learn.chatgpt.com/docs/developer-commands?surface=cli

28 Aralık 2026 tarihinde şema ve komutlar doğrulandı. Sonuçlar kullanıcı bilgisayarındaki CLI sürümüne bağlıdır.
