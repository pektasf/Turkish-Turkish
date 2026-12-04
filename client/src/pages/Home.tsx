import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Clock3,
  Globe2,
  FileText,
  PenLine,
  Headphones,
  Menu,
  MessageCircle,
  Mic,
  Play,
  Route,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { MOBILE_MENU_ID, mobileMenuButtonLabel, shouldCloseMobileMenuOnKeydown } from "../navigation/mobileMenu";
import { SAMPLE_LESSON_ROUTE } from "../features/learning/learningUrl";

const levels = [
  { label: "A1", title: "İlk adımlar", text: "Kendini tanıt, temel cümlelerle günlük hayatı keşfet.", tone: "mustard" },
  { label: "A2", title: "Güvenli iletişim", text: "Alışverişte, seyahatte ve arkadaş sohbetinde Türkçe kullan.", tone: "terracotta" },
  { label: "B1", title: "Akıcı sohbet", text: "Fikirlerini anlat, hikâyeler kur, daha uzun konuşmalar yap.", tone: "navy" },
  { label: "B2", title: "İnce anlamlar", text: "Deyimleri, haberleri ve farklı konuşma tonlarını yakala.", tone: "olive" },
  { label: "C1", title: "Ustalık", text: "Akademik ve profesyonel Türkçede kendi sesini bul.", tone: "plum" },
];

const heroFrames = [
  { word: "merhaba", pronounce: "/ mer-ha-ba /", meaning: <>Tanışmanın, sohbetin<br />ve yeni başlangıçların sözcüğü.</>, greeting: "hoş geldin", topBadge: "kültür odaklı", bottomBadge: "kendi hızında ilerle", orbitLeft: "konuş", orbitRight: "keşfet", goal: "2 yeni cümle" },
  { word: "sohbet", pronounce: "/ soh-bet /", meaning: <>Günün içinden kelimelerle<br />kurulan sıcak ve doğal iletişim.</>, greeting: "birlikte konuş", topBadge: "yaşayan Türkçe", bottomBadge: "gerçek görevlerle ilerle", orbitLeft: "dinle", orbitRight: "paylaş", goal: "3 yeni ifade" },
  { word: "keşfet", pronounce: "/ keş-fet /", meaning: <>Yeni bir kelimeyi, kültürü<br />ve şehri merakla öğrenmek.</>, greeting: "merak et", topBadge: "şehir ve kültür", bottomBadge: "merakını takip et", orbitLeft: "oku", orbitRight: "öğren", goal: "1 kısa hikâye" },
];

const questions = [
  { question: "‘Merhaba, nasılsın?’ sorusuna en doğal cevap hangisidir?", options: ["İyiyim, teşekkür ederim.", "Ben yarın geldim.", "Saat üçte."] },
  { question: "‘Dün sinemaya …’ cümlesini nasıl tamamlarsın?", options: ["gidiyorum", "gittim", "gideceğim"] },
  { question: "‘Kitabı masanın üstüne koydum.’ cümlesinde kitap nerededir?", options: ["Masanın altında", "Masanın yanında", "Masanın üstünde"] },
  { question: "‘Bence bu film çok etkileyici.’ cümlesi ne anlatır?", options: ["Bir planı", "Kişisel bir görüşü", "Bir ricayı"] },
];

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Türkçe Akademi ana sayfa">
      <span className="brand-mark">ü</span>
      <span className="brand-name">Türkçe <b>Akademi</b></span>
    </a>
  );
}

function ApplyModal({ onClose }: { onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const application = trpc.applications.create.useMutation({
    onSuccess: () => setSent(true),
  });
  if (sent) {
    return (
      <div className="modal-backdrop" role="dialog" aria-modal="true">
        <div className="modal success-modal">
          <button className="icon-button modal-close" onClick={onClose} aria-label="Kapat"><X size={20} /></button>
          <div className="success-icon"><Check size={24} /></div>
          <p className="eyebrow">Başvurun alındı</p>
          <h2>Birlikte güzel bir rota çizelim.</h2>
          <p>Bilgilerini aldım. En kısa sürede sana uygun ders önerisiyle geri döneceğim.</p>
          <button className="button button-dark" onClick={onClose}>Tamam, teşekkürler <ArrowRight size={16} /></button>
        </div>
      </div>
    );
  }
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Ders başvuru formu">
      <div className="modal">
        <button className="icon-button modal-close" onClick={onClose} aria-label="Kapat"><X size={20} /></button>
        <p className="eyebrow">İlk adım</p>
        <h2>Ders için tanışalım.</h2>
        <p className="modal-lede">Birkaç kısa bilgi bırak; sana en uygun çalışma planını birlikte bulalım.</p>
        <form onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          application.mutate({
            name: String(form.get("name") || ""),
            email: String(form.get("email") || ""),
            level: String(form.get("level") || ""),
            goal: String(form.get("goal") || ""),
            note: String(form.get("note") || ""),
          });
        }}>
          <div className="form-grid">
            <label>Adın soyadın<input name="name" required placeholder="Örn. Elena Rossi" /></label>
            <label>E-posta adresin<input name="email" required type="email" placeholder="elena@email.com" /></label>
          </div>
          <div className="form-grid">
            <label>Türkçe seviyen<select name="level" required defaultValue=""><option value="" disabled>Seçiniz</option><option>A1 — Yeni başlıyorum</option><option>A2 — Temel</option><option>B1 — Orta</option><option>B2 — İyi</option><option>C1 — İleri</option></select></label>
            <label>Ders hedefin<select name="goal" required defaultValue=""><option value="" disabled>Seçiniz</option><option>Konuşma pratiği</option><option>Günlük Türkçe</option><option>Akademik Türkçe</option><option>Sınav / iş Türkçesi</option></select></label>
          </div>
          <label>Bize biraz kendinden bahset<textarea name="note" rows={3} placeholder="Türkçeyi neden öğreniyorsun?" /></label>
          <button className="button button-primary full-width" type="submit" disabled={application.isPending}>{application.isPending ? "Gönderiliyor..." : "Başvuruyu gönder"} <ArrowRight size={17} /></button>
          {application.isError && <p className="form-error">Başvuru gönderilemedi. Lütfen tekrar deneyin.</p>}
          <p className="form-note">Bilgilerin yalnızca ders planlaması için kullanılır.</p>
        </form>
      </div>
    </div>
  );
}

function LevelTest({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const finished = step >= questions.length;
  const finishLevel = score >= 3 ? "B1’e güzel bir yakınlık var" : score >= 2 ? "A2 temelin sağlam" : "A1’den güçlü bir başlangıç";
  const choose = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    window.setTimeout(() => {
      if (index === (step === 0 ? 0 : step === 1 ? 1 : step === 2 ? 2 : 1)) setScore((current) => current + 1);
      setSelected(null);
      setStep((current) => current + 1);
    }, 350);
  };
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Seviye tespit testi">
      <div className="modal test-modal">
        <button className="icon-button modal-close" onClick={onClose} aria-label="Kapat"><X size={20} /></button>
        {!finished ? <>
          <div className="test-top"><div><p className="eyebrow">Mini seviye testi</p><h2>Türkçe rotanı keşfet.</h2></div><span className="step-count">0{step + 1} / 04</span></div>
          <div className="progress"><span style={{ width: `${((step) / questions.length) * 100}%` }} /></div>
          <p className="test-question">{questions[step].question}</p>
          <div className="test-options">{questions[step].options.map((option, index) => <button key={option} className={`test-option ${selected === index ? "selected" : ""}`} onClick={() => choose(index)}><span>{String.fromCharCode(65 + index)}</span>{option}<ArrowRight size={16} /></button>)}</div>
          <p className="test-hint">İçgüdüne güven — bu bir sınav değil, başlangıç noktası.</p>
        </> : <div className="test-result"><div className="result-orbit"><Sparkles size={28} /></div><p className="eyebrow">Mini test sonucu</p><h2>{finishLevel}</h2><p>Günlük konuşma kalıpları ve geçmiş zaman üzerine çalışarak kısa sürede daha rahat ifade kurabilirsin.</p><button className="button button-primary" onClick={onClose}>Ders seçeneklerini gör <ArrowRight size={16} /></button></div>}
      </div>
    </div>
  );
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return <div className="scroll-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const [testOpen, setTestOpen] = useState(false);
  const [heroFrameIndex, setHeroFrameIndex] = useState(0);
  const heroFrame = heroFrames[heroFrameIndex];

  useEffect(() => {
    const timer = window.setInterval(() => setHeroFrameIndex((current) => (current + 1) % heroFrames.length), 5200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = applyOpen || testOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [applyOpen, testOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (shouldCloseMobileMenuOnKeydown(event)) setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".scroll-reveal");
    const observer = new IntersectionObserver((entries) => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), { threshold: 0.12, rootMargin: "0px 0px -45px" });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell" id="top">
      <ScrollProgress />
      <div className="announcement"><span>Yeni dönem kayıtları açık</span><span className="announcement-dot" /> <span>A1 — C1 arası birebir dersler</span><a href="#apply" onClick={(event) => { event.preventDefault(); setApplyOpen(true); }}>Yerini ayırt <ArrowRight size={14} /></a></div>
      <header className="navbar container">
        <Brand />
        <button className="mobile-menu" onClick={() => setMenuOpen((open) => !open)} aria-label={mobileMenuButtonLabel(menuOpen)} aria-expanded={menuOpen} aria-controls={MOBILE_MENU_ID}>{menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
        <nav id={MOBILE_MENU_ID} className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Birincil navigasyon">
          <a href="/dersler" onClick={() => setMenuOpen(false)}>Dersler</a><a href="/ogrenme" onClick={() => setMenuOpen(false)}>Öğrenme alanı</a><a href="/mufredat" onClick={() => setMenuOpen(false)}>Müfredat</a><a href="/notlar" onClick={() => setMenuOpen(false)}>Ücretsiz notlar</a><a className="nav-login" href="/seviye-testi">Seviyeni ölç <ArrowRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Yabancılar için Türkçe</p>
            <h1>Türkçeyi <em>hayatın</em> içinde öğren.</h1>
            <p className="hero-lede">A1’den başlayarak konuşma, kültür ve gerçek hayat odaklı derslerle ilk kelimeden akıcı sohbete uzanan kişisel rotanı birlikte çizelim.</p>
            <div className="hero-actions"><a className="button button-primary" href={SAMPLE_LESSON_ROUTE}>Üye olmadan dene <ArrowRight size={17} /></a><a className="text-button" href="/seviye-testi"><span className="play-icon"><Play size={13} fill="currentColor" /></span> Seviyeni ölç</a></div>
            <div className="hero-proof"><div className="avatar-stack"><span>EL</span><span>MA</span><span>JK</span></div><p><strong>4.9 / 5</strong><br /><span>öğrenci deneyimi</span></p></div>
            <div className="hero-features"><span><Check size={14} /> Gerçek hayat Türkçesi</span><span><MessageCircle size={14} /> Konuşma odaklı</span><span><Globe2 size={14} /> A1 — C1 rota</span></div>
          </div>
          <div className="hero-art" aria-label="Türkçe öğrenme rotası illüstrasyonu">
            <div className="hero-badge badge-top"><Sparkles size={14} /><span key={`top-${heroFrameIndex}`} className="hero-copy-cycle">{heroFrame.topBadge}</span></div>
            <div className="hero-badge badge-bottom"><Check size={14} /><span key={`bottom-${heroFrameIndex}`} className="hero-copy-cycle">{heroFrame.bottomBadge}</span></div>
            <div className="art-paper"><div className="paper-stamp">TR<br /><span>01</span></div><p className="paper-kicker">Bugünün kelimesi</p><p key={heroFrame.word} className="paper-word hero-word-cycle">{heroFrame.word}</p><p key={`pronounce-${heroFrameIndex}`} className="paper-pronounce hero-copy-cycle">{heroFrame.pronounce}</p><div className="paper-divider" /><p key={`meaning-${heroFrameIndex}`} className="paper-meaning hero-copy-cycle">{heroFrame.meaning}</p><div key={`greeting-${heroFrameIndex}`} className="paper-scribble hero-copy-cycle">{heroFrame.greeting}</div></div>
            <div className="hero-mini-card"><span>Bugünün hedefi</span><strong key={`goal-${heroFrameIndex}`} className="hero-copy-cycle">{heroFrame.goal}</strong><small>kullan · hatırla · konuş</small></div>
            <div className="orbit orbit-one"><span className="orbit-dot" /><small key={`left-${heroFrameIndex}`} className="hero-copy-cycle">{heroFrame.orbitLeft}</small></div><div className="orbit orbit-two"><span className="orbit-dot" /><small key={`right-${heroFrameIndex}`} className="hero-copy-cycle">{heroFrame.orbitRight}</small></div><div className="hero-sun" /><div className="doodle-star">✦</div>
          </div>
          <div className="hero-scroll-cue"><span>İlk kelimeden akıcı sohbete</span><span className="scroll-line" /><span>keşfet</span><ArrowRight size={14} /></div>
        </section>

        <section className="trust-strip scroll-reveal"><div className="container trust-inner"><span>Türkçe öğrenme yolculuğunda</span><span className="trust-rule" /><span><Globe2 size={16} /> 12 ülkeden öğrenciler</span><span className="trust-rule" /><span><MessageCircle size={16} /> konuşma odaklı yöntem</span></div></section>

        <section className="how-section scroll-reveal"><div className="container"><div className="how-heading"><div><p className="eyebrow">Nasıl ilerlersin?</p><h2>İlk kelimeden<br /><em>akıcı sohbete.</em></h2></div><p>Türkçe Akademi, seviyeni ölçmekten günlük pratik yapmaya kadar bütün öğrenme yolculuğunu tek bir akışta birleştirir.</p></div><div className="how-steps"><div className="how-step"><span className="how-number">01</span><span className="how-icon"><FileText size={19} /></span><h3>Seviyeni keşfet</h3><p>20 soruluk genel sınav veya beceri testleriyle nereden başlaman gerektiğini gör.</p><a href="/seviye-testi">Test merkezine git <ArrowRight size={14} /></a></div><div className="how-step"><span className="how-number">02</span><span className="how-icon"><Route size={19} /></span><h3>Rotanı seç</h3><p>A1’den C1’e müfredatı ve seviyene uygun dersleri incele.</p><a href="/mufredat">Müfredatı incele <ArrowRight size={14} /></a></div><div className="how-step"><span className="how-number">03</span><span className="how-icon"><Sparkles size={19} /></span><h3>Pratikle ilerle</h3><p>Dinleme, yazma ve konuşma alanlarında öğrendiğini gerçek görevlerle kullan.</p><a href="/ogrenme">Öğrenmeye başla <ArrowRight size={14} /></a></div></div></div></section><section className="section intro container scroll-reveal" id="dersler"><div className="section-heading"><p className="eyebrow">Dersler</p><h2>İhtiyacın neyse,<br /><em>dersin orada.</em></h2></div><div className="intro-copy"><p>Tek bir kalıba sığmayan öğrenme deneyimi. Hedefine, seviyene ve günlük hayatına göre şekillenen derslerle Türkçeyi gerçekten kullanmaya başla.</p><a className="arrow-link" href="#apply" onClick={(event) => { event.preventDefault(); setApplyOpen(true); }}>Ders modelini keşfet <ArrowRight size={16} /></a></div></section>
        <section className="course-grid container scroll-reveal"><article className="course-card course-card-featured"><div className="card-icon"><MessageCircle size={22} /></div><p className="card-index">01 / En çok tercih edilen</p><h3>Konuşma<br />kulübü</h3><p>Günlük hayat, deyimler, küçük sohbetler. Kendini ifade etmek için güvenli bir alan.</p><a href="#apply" onClick={(event) => { event.preventDefault(); setApplyOpen(true); }}>Detayları gör <ArrowRight size={15} /></a><div className="card-circle" /></article><article className="course-card"><div className="card-icon icon-saffron"><BookOpen size={22} /></div><p className="card-index">02 / Yapı ve anlam</p><h3>Temelden<br />akademiye</h3><p>A1’den C1’e, dil bilgisini ezber değil örnekler ve metinler üzerinden öğren.</p><a href="#apply" onClick={(event) => { event.preventDefault(); setApplyOpen(true); }}>Detayları gör <ArrowRight size={15} /></a></article><article className="course-card"><div className="card-icon icon-terracotta"><Headphones size={22} /></div><p className="card-index">03 / Türkçe + kültür</p><h3>Yaşayan<br />Türkçe</h3><p>Filmler, şarkılar, hikâyeler ve şehirler üzerinden dili bağlamıyla keşfet.</p><a href="#apply" onClick={(event) => { event.preventDefault(); setApplyOpen(true); }}>Detayları gör <ArrowRight size={15} /></a></article></section>

        <section className="route-section scroll-reveal"><div className="container route-layout"><div className="route-copy"><p className="eyebrow light">Öğrenme rotası</p><h2>Her seviyede<br /><em>yeni bir kapı.</em></h2><p>Bir sonraki adımını bilmek, öğrenmeyi kolaylaştırır. Rotanı birlikte belirleyelim; sen ilerledikçe içeriklerin de seninle birlikte büyüsün.</p><button className="button button-light" onClick={() => setTestOpen(true)}>Rotanı bul <ArrowRight size={17} /></button></div><div className="level-list">{levels.map((level, index) => <div className={`level-row level-${level.tone}`} key={level.label}><div className="level-badge">{level.label}</div><div className="level-text"><h3>{level.title}</h3><p>{level.text}</p></div><span className="level-number">0{index + 1}</span></div>)}</div></div></section>

        <section className="platform-section scroll-reveal"><div className="container"><div className="platform-heading"><div><p className="eyebrow">Türkçe Akademi platformu</p><h2>İhtiyacın olan her şey<br /><em>tek bir rotada.</em></h2></div><p>Önce seviyeni keşfet, sonra seviyene uygun derslerle ilerle. Her beceri için ayrı bir çalışma alanına istediğin zaman geç.</p></div><div className="platform-grid"><a className="platform-card platform-card-main" href="/seviye-testi"><span className="platform-icon"><FileText size={21} /></span><div><b>Test merkezi</b><p>Genel seviye ve beceri testleriyle nereden başlayacağını gör.</p></div><ArrowRight size={17} /></a><a className="platform-card" href="/ogrenme"><span className="platform-icon"><BookOpen size={21} /></span><div><b>Öğrenme alanı</b><p>A1-C1 dersleri, dinleme kayıtları ve mini pratikler.</p></div><ArrowRight size={17} /></a><a className="platform-card" href="/yazma"><span className="platform-icon"><PenLine size={21} /></span><div><b>Yazma atölyesi</b><p>Seviyene uygun görevlerle metin üret ve taslağını sakla.</p></div><ArrowRight size={17} /></a><a className="platform-card" href="/konusma"><span className="platform-icon"><Mic size={21} /></span><div><b>Konuşma pratiği</b><p>Süreli görevlerle prova yap ve sesini tekrar dinle.</p></div><ArrowRight size={17} /></a><a className="platform-card" href="/mufredat"><span className="platform-icon"><Sparkles size={21} /></span><div><b>Müfredat</b><p>A1’den C1’e hedefleri, modülleri ve öğrenme yolunu incele.</p></div><ArrowRight size={17} /></a></div></div></section><section className="community-section scroll-reveal"><div className="container"><div className="community-heading"><div><p className="eyebrow light"><span className="eyebrow-line" /> Yakında: öğrenme topluluğu</p><h2>Dili yalnız değil,<br /><em>birlikte kullan.</em></h2></div><p>Türkçe Akademi yalnızca ders izlenen bir yer olmayacak. Seviyene uygun gruplar, soru-cevap alanları ve güvenli konuşma pratikleriyle dili hayatın içine taşıyacağız.</p></div><div className="community-grid"><article className="community-card"><span className="community-card-icon"><Users size={19} /></span><b>Seviye grupları</b><p>A1’den C1’e, aynı hedefteki öğrencilerle küçük öğrenme çevreleri.</p><span className="community-status">kontrollü pilot</span></article><article className="community-card community-card-featured"><span className="community-card-icon"><MessageCircle size={19} /></span><b>Soru-cevap akışı</b><p>Bir kelimeyi, ifadeyi veya cümleyi bağlamıyla birlikte tartış.</p><span className="community-status">moderasyonlu</span></article><article className="community-card"><span className="community-card-icon"><Mic size={19} /></span><b>Konuşma eşleşmeleri</b><p>Güvenli görevlerle konuş, dinle ve geri bildirim kültürünü geliştir.</p><span className="community-status">yakında</span></article></div><div className="community-ticker" aria-hidden="true"><span>dinle</span><i>·</i><span>yaz</span><i>·</i><span>konuş</span><i>·</i><span>paylaş</span><i>·</i><span>öğren</span><i>·</i><span>dinle</span><i>·</i><span>yaz</span></div></div></section><section className="section notes-section container scroll-reveal" id="notlar"><div className="notes-header"><div><p className="eyebrow">Ücretsiz notlar</p><h2>Bugün biraz<br /><em>Türkçe okuyalım.</em></h2></div><a className="arrow-link" href="#notlar">Tüm notları gör <ArrowRight size={16} /></a></div><div className="notes-grid"><article className="note-card note-main"><div className="note-meta"><span>Günlük Türkçe</span><span>6 dk okuma</span></div><h3>“Elinize sağlık” ne zaman söylenir?</h3><p>Türkçenin en güzel tarafı: Bazen tek bir cümle, kocaman bir kültür taşır.</p><a href="#notlar">Okumaya başla <ArrowRight size={15} /></a></article><article className="note-card"><div className="note-meta"><span>A2 seviyesi</span><span><Clock3 size={13} /> 4 dk</span></div><h3>Gününü anlatmak için 12 kullanışlı fiil</h3><a href="#notlar">Oku <ArrowRight size={15} /></a></article><article className="note-card note-saffron"><div className="note-meta"><span>Kültür</span><span><Clock3 size={13} /> 5 dk</span></div><h3>Bir fincan kahvenin kırk yıllık hatırı</h3><a href="#notlar">Oku <ArrowRight size={15} /></a></article></div></section>

        <section className="cta-section container scroll-reveal" id="apply"><div className="cta-inner"><div><p className="eyebrow">Hazırsan başlayalım</p><h2>Türkçede kendi<br /><em>sesini bul.</em></h2></div><div className="cta-action"><p>İlk görüşme, hedeflerini ve sana uygun çalışma şeklini konuştuğumuz kısa bir tanışma seansı.</p><button className="button button-primary" onClick={() => setApplyOpen(true)}>Başvuru formunu aç <ArrowRight size={17} /></button></div><div className="cta-decor">ü</div></div></section>
      </main>

      <footer className="footer"><div className="container footer-inner"><Brand /><div className="footer-links"><a href="/dersler">Dersler</a><a href="/ogrenme">Öğrenme alanı</a><a href="/seviye-testi">Test merkezi</a><a href="/notlar">Notlar</a><a href="#apply">Başvuru</a></div><p>© 2026 Türkçe Akademi</p></div></footer>
      {applyOpen && <ApplyModal onClose={() => setApplyOpen(false)} />}{testOpen && <LevelTest onClose={() => setTestOpen(false)} />}
    </div>
  );
}
