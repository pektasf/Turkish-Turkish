import React, { useEffect, useState } from 'react';
import Workspace from './workspace.jsx';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, BookOpen, Check, ChevronDown, Globe2, Headphones,
  Menu, MessageCircle, Mic2, PenLine, Play, Sparkles, X
} from 'lucide-react';
import './styles.css';

const skills = [
  { icon: Headphones, name: 'Dinleme', detail: 'Türkçenin sesine ve ritmine alış.' },
  { icon: MessageCircle, name: 'Konuşma', detail: 'Günlük hayatta kendini ifade et.' },
  { icon: BookOpen, name: 'Okuma', detail: 'Metinlerle kelime dünyanı genişlet.' },
  { icon: PenLine, name: 'Yazma', detail: 'Düşüncelerini Türkçe anlat.' },
];

const benefits = [
  { number: '01', title: 'Sana uygun bir başlangıç', text: 'Seviyeni ve hedeflerini merkeze alan, adım adım ilerleyen bir öğrenme deneyimi.' },
  { number: '02', title: 'Dört beceri, bir bütün', text: 'Dinleme, konuşma, okuma ve yazmayı birbirinden koparmadan geliştir.' },
  { number: '03', title: 'Gerçek hayata yakın', text: 'Günlük ifadeler, anlamlı alıştırmalar ve iletişim odaklı öğrenme.' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPlatform, setIsPlatform] = useState(() => window.location.hash === '#platform');
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const syncRoute = () => setIsPlatform(window.location.hash === '#platform');
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  const backToHome = () => {
    window.location.hash = '';
    setIsPlatform(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isPlatform) return <Workspace onBack={backToHome} />;

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Türkçe Akademi ana sayfa" onClick={closeMenu}>
          <span className="brand-symbol"><BookOpen size={21} strokeWidth={1.8} /></span>
          <span className="brand-name">Türkçe<span>Akademi</span></span>
        </a>
        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Ana menü">
          <a href="#program" onClick={closeMenu}>Program</a>
          <a href="#yontem" onClick={closeMenu}>Öğrenme yöntemi</a>
          <a href="#hakkinda" onClick={closeMenu}>Hakkımızda</a>
          <a href="#platform" onClick={closeMenu}>Platformu keşfet</a>
          <a className="mobile-nav-cta" href="#platform" onClick={closeMenu}>Platform ön izlemesi <ArrowRight size={16} /></a>
        </nav>
        <div className="header-actions">
          <a className="header-login" href="#platform">Giriş yap</a>
          <a className="button button-dark button-small" href="#platform">Ön izlemeyi aç <ArrowRight size={15} /></a>
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-line" /> TÜRKÇE ÖĞRENME DENEYİMİ</div>
            <h1>Bir dil öğren.<br /><em>Yeni bir dünyaya</em><br />kapı aç.</h1>
            <p className="hero-description">Türkçeyi ezberleyerek değil, yaşayarak öğren. Kendi hedeflerine uygun bir yolculukla ilk kelimenden özgüvenli sohbetlere ilerle.</p>
            <div className="hero-buttons">
              <a className="button button-accent" href="#platform">Platformu keşfet <ArrowRight size={17} /></a>
              <a className="button button-play" href="#yontem"><span><Play size={13} fill="currentColor" /></span> Nasıl öğrenirsin?</a>
            </div>
            <div className="hero-footnote"><Globe2 size={16} /> Nerede olursan ol, Türkçe seninle.</div>
          </div>

          <div className="learning-visual" aria-label="Türkçe öğrenme alanını temsil eden görsel">
            <div className="visual-glow" />
            <div className="visual-topline"><span className="live-dot" /> ÖĞRENME YOLCULUĞUN</div>
            <div className="lesson-card">
              <div className="lesson-card-top"><span className="lesson-label">BUGÜNÜN KELİMESİ</span><span className="language-pill">TR <ChevronDown size={12} /></span></div>
              <div className="word-title">Merhaba<span>.</span></div>
              <div className="word-pronunciation">/ mer-ha-ba / <span>•</span> hello</div>
              <div className="word-divider" />
              <div className="example-row"><span className="example-icon"><MessageCircle size={17} /></span><div><small>GÜNLÜK KULLANIM</small><p>Merhaba, nasılsın?</p></div><span className="sound-icon"><Headphones size={17} /></span></div>
              <div className="lesson-footer"><span><Sparkles size={14} /> Küçük adımlar, kalıcı öğrenme</span><span className="card-check"><Check size={14} /></span></div>
            </div>
            <div className="floating-note note-one"><span className="note-icon"><Mic2 size={16} /></span><span><b>Konuşmaya hazır</b><small>Her gün biraz daha</small></span></div>
            <div className="floating-note note-two"><span className="note-icon note-icon-light"><BookOpen size={16} /></span><span><b>Yeni bir kelime</b><small>Kelime dağarcığını büyüt</small></span></div>
            <div className="visual-decoration decoration-one">✳</div>
            <div className="visual-decoration decoration-two">✦</div>
          </div>
          <div className="hero-side-label">ÖĞREN · KEŞFET · KONUŞ</div>
        </section>

        <section className="skill-strip" id="program">
          <div className="skill-intro"><span className="eyebrow">DİLİN DÖRT ANAHTARI</span><p>Türkçeyi her yönüyle keşfet.</p></div>
          {skills.map(({ icon: Icon, name, detail }, index) => (
            <article className="skill-item" key={name}>
              <span className="skill-icon"><Icon size={19} /></span>
              <div><h3>{name}</h3><p>{detail}</p></div>
              <span className="skill-index">0{index + 1}</span>
            </article>
          ))}
        </section>

        <section className="method-section section" id="yontem">
          <div className="section-heading">
            <div><div className="eyebrow">ÖĞRENMEYE YENİ BİR BAKIŞ</div><h2>Türkçe, hayatın<br /><em>içinde öğrenilir.</em></h2></div>
            <p>Bir dili bilmek, yalnızca kurallarını öğrenmek değildir. Kendini anlatabilmek, anlayabilmek ve yeni bağlar kurabilmektir.</p>
          </div>
          <div className="benefit-grid">
            {benefits.map((item) => (
              <article className="benefit-card" key={item.number}>
                <span className="benefit-number">{item.number}</span>
                <div className="benefit-mark"><Check size={17} /></div>
                <h3>{item.title}</h3><p>{item.text}</p>
                <span className="benefit-arrow"><ArrowRight size={17} /></span>
              </article>
            ))}
          </div>
        </section>

        <section className="quote-band" id="hakkinda">
          <div className="quote-mark">“</div>
          <p>Her yeni kelime, dünyayı biraz daha<br /><em>anlamanın başka bir yolu.</em></p>
          <span>TÜRKÇE AKADEMİ</span>
          <div className="quote-orbit" />
        </section>

        <section className="closing-section" id="kayit">
          <div className="closing-copy"><div className="eyebrow"><span className="eyebrow-line" /> İLK ADIMINI AT</div><h2>Türkçe yolculuğun<br /><em>burada başlıyor.</em></h2><p>Öğrenci, öğretmen ve yönetici çalışma alanlarını incele; öğrenme deneyiminin nasıl ilerleyeceğini keşfet.</p></div>
          <div className="closing-action"><div className="closing-icon"><Sparkles size={24} /></div><h3>Öğrenme alanını keşfet</h3><p>İç sayfaların ön izlemesini açarak öğrenci, öğretmen ve yönetici ekranlarını incele.</p><a className="button button-accent" href="#platform">Platformu aç <ArrowRight size={16}/></a></div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#"><span className="brand-symbol"><BookOpen size={19} /></span><span className="brand-name">Türkçe<span>Akademi</span></span></a>
        <span className="footer-note">© 2026 Türkçe Akademi. Öğrenmenin yeni yolu.</span>
        <a className="back-top" href="#">Yukarı dön ↑</a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
