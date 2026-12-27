import { ArrowRight, Check, Clock3, MessageCircle, Play, Sparkles } from "lucide-react";

const courseTracks = [
  {
    title: "A1 Türkçe rotası",
    level: "A1 · Ücretsiz",
    duration: "Kendi hızında",
    tone: "navy",
    description: "Yayımlanmış A1 dersleri, kısa notlar ve pratik görevlerle Türkçeye başla.",
    items: ["Ücretsiz örnek ders ve A1 öğrenme alanı", "Ders içi mini pratikler, konuşma ve yazma görevleri", "Hesap açınca kaydedilen ders ilerlemesi"],
    href: "/ogrenme?level=A1",
    cta: "A1 öğrenme alanını aç",
  },
  {
    title: "Öğretmen desteği",
    level: "Pilot hazırlığında",
    duration: "Satışa açık değil",
    tone: "terra",
    description: "Canlı ders ve kişisel geri bildirim hizmetlerini hazırlıyoruz. Bu sayfa şu anda ücretli hizmet satın alma yeri değildir.",
    items: ["Hizmet kapsamı ve öğretmen kapasitesi doğrulanıyor", "Başvuru kesin ders veya yer rezervasyonu değildir", "Tarih ve ücret, pilot kapsamı netleşince duyurulacak"],
    href: "/#apply",
    cta: "Ders için bilgi iste",
  },
  {
    title: "Yaşayan Türkçe",
    level: "B1 — C1 · Hazırlanıyor",
    duration: "İçerik geliştirme",
    tone: "mustard",
    description: "Kültür ve ileri seviye iletişim rotası üzerinde çalışıyoruz; bu program henüz satın alınabilir durumda değil.",
    items: ["Müfredat hedefleri ve temalar geliştiriliyor", "Özgün, lisans koşulları uygun materyaller hazırlanacak", "Yayın tarihi ve hizmet sözü henüz verilmedi"],
    href: "/mufredat",
    cta: "Müfredat taslağını incele",
  },
] as const;

export default function Courses() {
  return <div className="subpage"><header className="subpage-header"><div className="container inner-hero"><p className="eyebrow"><span className="eyebrow-line" /> Ders modelleri</p><h1>İhtiyacın neyse,<br /><em>dersin orada.</em></h1><p>Türkçeyi yalnızca bilmek değil, hayatın içinde kullanmak için tasarlanmış üç farklı öğrenme yolu.</p></div></header><main>
    <section className="container course-intro-grid"><div><p className="eyebrow">Nasıl çalışıyoruz?</p><h2>Tek bir yöntem yok.<br /><em>Senin yöntemin var.</em></h2></div><p>Her öğrencinin öğrenme amacı, ana dili, günlük hayatı ve zamanı farklı. Bu yüzden dersleri hazır bir kalıba sığdırmak yerine seviyeni ve hedefini birlikte okuyup sana uygun bir rota kuruyoruz.</p></section>
    <section className="container track-grid">{courseTracks.map((track, index) => <article className={`track-card track-${track.tone}`} key={track.title}><div className="track-top"><span className="track-number">0{index + 1}</span><span>{track.level}</span></div><h2>{track.title}</h2><p>{track.description}</p><ul>{track.items.map(item => <li key={item}><Check size={15} />{item}</li>)}</ul><a className="arrow-link" href={track.href}>{track.cta} <ArrowRight size={15} /></a></article>)}</section>
    <section className="container method-section"><div className="method-panel"><div className="method-play"><Play size={21} fill="currentColor" /></div><div><p className="eyebrow">Ders deneyimi</p><h2>Her derste biraz<br /><em>daha çok sen.</em></h2><p>İlk beş dakikada hedefimizi belirler, derste gerçek bir metin ya da konuşma üzerinden çalışır, son bölümde öğrendiklerini kendi cümlelerinle kullanırsın.</p></div><div className="method-stats"><span><strong>50</strong> dk ders</span><span><strong>1:1</strong> kişisel tempo</span><span><strong>100%</strong> gerçek içerik</span></div></div></section>
    <section className="container bottom-cta"><Sparkles size={22} /><div><h2>Hangi rota sana uygun?</h2><p>Mini seviye testini çöz, nereden başlayacağını birlikte görelim.</p></div><a className="button button-primary" href="/seviye-testi">Testi başlat <ArrowRight size={16} /></a></section>
  </main></div>;
}
