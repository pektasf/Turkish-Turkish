import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, BookOpen, CheckCircle2, Globe2, Headphones, Menu, MessageCircle, Sparkles } from 'lucide-react';
import './styles.css';

const features = [
  { icon: BookOpen, title: 'Seviyene uygun dersler', text: 'A1’den ileri seviyelere uzanan, adım adım ilerleyen öğrenme programı.' },
  { icon: Headphones, title: 'Dört beceri, tek yerde', text: 'Dinleme, konuşma, okuma ve yazmayı birlikte geliştiren etkinlikler.' },
  { icon: CheckCircle2, title: 'Gelişimini takip et', text: 'Sınavlar, alıştırmalar ve kişisel ilerleme kayıtların.' },
];

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Türkçe Akademi ana sayfa">
          <span className="brand-mark"><BookOpen size={21} strokeWidth={1.8} /></span>
          <span>türkçe<span className="brand-light">akademi</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Ana menü">
          <a href="#program">Program</a><a href="#yontem">Öğrenme yöntemi</a><a href="#hakkinda">Hakkımızda</a>
        </nav>
        <div className="nav-actions">
          <a className="login-link" href="#kayit">Giriş yap</a>
          <a className="small-cta" href="#kayit">Hemen başla <ArrowRight size={15} /></a>
        </div>
        <button className="mobile-menu" aria-label="Menüyü aç"><Menu size={22} /></button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> TÜRKÇE ÖĞRENME PLATFORMU</div>
            <h1>Yeni bir dil,<br /><em>yeni bir dünya.</em></h1>
            <p className="hero-text">Türkçeyi kendi hızında, gerçek yaşamın içinden ve güvenle öğren. İlk kelimenden akıcı sohbetlere uzanan yolculuğuna başla.</p>
            <div className="hero-actions">
              <a className="primary-cta" href="#kayit">Öğrenmeye başla <ArrowRight size={17} /></a>
              <a className="text-cta" href="#program">Programı keşfet</a>
            </div>
            <div className="hero-note"><Globe2 size={16} /> Dünyanın her yerinden öğrenebilirsin</div>
          </div>
          <div className="hero-art" aria-label="Türkçe öğrenme temalı illüstrasyon">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-card card-back"><span>MERHABA</span><small>Merhaba, nasılsın?</small></div>
            <div className="art-book"><div className="book-spine" /><div className="book-page"><span className="book-kicker">İLK ADIM</span><strong>Merhaba!</strong><i /><i /><i className="short-line" /><div className="book-stamp">TR</div></div></div>
            <div className="floating-chip chip-top"><MessageCircle size={15} /> Günlük konuşmalar</div>
            <div className="floating-chip chip-bottom"><Sparkles size={15} /> Adım adım ilerle</div>
            <span className="art-star star-a">✳</span><span className="art-star star-b">✦</span>
          </div>
        </section>

        <section className="trust-row" id="hakkinda">
          <span>ÖĞRENME YOLCULUĞUNDA</span><b>NET HEDEFLER</b><i /> <b>GERÇEK HAYAT</b><i /> <b>KALICI GELİŞİM</b>
        </section>

        <section className="features section" id="yontem">
          <div className="section-heading"><div><div className="eyebrow">NASIL ÖĞRENİRSİN?</div><h2>Öğrenmek, <em>birlikte</em> daha kolay.</h2></div><p>İhtiyaçlarına göre şekillenen içeriklerle Türkçeyi yalnızca öğrenme, günlük hayatında kullan.</p></div>
          <div className="feature-grid">{features.map(({ icon: Icon, title, text }, index) => <article className="feature-card" key={title}><div className="feature-icon"><Icon size={22} /></div><span className="feature-number">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>

        <section className="start-banner" id="program"><div><div className="eyebrow">İLK DERSİN SENİ BEKLİYOR</div><h2>Türkçe yolculuğuna<br /><em>bugün başla.</em></h2></div><a className="light-cta" href="#kayit">Yakında burada <ArrowRight size={17} /></a></section>
        <section className="signup-placeholder" id="kayit"><span className="eyebrow">ÇOK YAKINDA</span><h2>Öğrenme alanın hazırlanıyor.</h2><p>Kayıt, seviye belirleme ve ders modülleri ilk sürümün sonraki aşamalarında eklenecek.</p></section>
      </main>
      <footer><a className="brand footer-brand" href="#"><span className="brand-mark"><BookOpen size={18} /></span><span>türkçe<span className="brand-light">akademi</span></span></a><span>© 2026 Türkçe Akademi · Öğrenmenin yeni yolu.</span></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);