import { ArrowRight, BookOpen, Check, ChevronDown, Clock3, Headphones, LockKeyhole, Mic2, PenLine, Target } from "lucide-react";
import { curriculum } from "@/data/curriculum";
import { a1Units } from "@/data/a1Curriculum";

function UnitDetails({ unit }: { unit: typeof a1Units[number] }) {
  return <div className="a1-unit-details">
    <div className="a1-detail-grid">
      <div><b>Tema</b><p>{unit.theme}</p></div>
      <div><b>Hedef</b><p>{unit.target}</p></div>
      <div><b>Kelime alanı</b><p>{unit.vocabulary}</p></div>
      <div><b>Dil bilgisi odağı</b><p>{unit.grammar}</p></div>
    </div>
    <div className="a1-skills-grid">
      <div><Headphones size={16} /><b>Dinleme</b><p>{unit.listening}</p></div>
      <div><Mic2 size={16} /><b>Konuşma</b><p>{unit.speaking}</p></div>
      <div><BookOpen size={16} /><b>Okuma</b><p>{unit.reading}</p></div>
      <div><PenLine size={16} /><b>Yazma</b><p>{unit.writing}</p></div>
    </div>
    <div className="a1-unit-footer"><span><b>Kültür:</b> {unit.culture}</span><span><b>Görev:</b> {unit.task}</span><span><b>Ölçme:</b> {unit.assessment}</span></div>
    <a className="button button-primary a1-start-button" href={`/ogrenme?level=A1&unit=${unit.id}`}>Bu üniteye başla <ArrowRight size={15} /></a>
  </div>;
}

export default function Curriculum() {
  return <div className="subpage"><header className="subpage-header curriculum-header"><div className="container subpage-nav"><a className="brand" href="/"><span className="brand-mark">ü</span><span className="brand-name">Türkçe <b>Akademi</b></span></a><nav><a href="/dersler">Dersler</a><a className="active" href="/mufredat">Müfredat</a><a href="/ogrenme">Öğrenme alanı</a><a href="/seviye-testi">Seviye testi</a><a className="button button-primary" href="/#apply">Başvur <ArrowRight size={15} /></a></nav></div><div className="container inner-hero"><p className="eyebrow"><span className="eyebrow-line" /> A1 — C1 öğrenme haritası</p><h1>Bir sonraki<br /><em>cümleye.</em></h1><p>Her seviye, gerçek hayatta yapabildiğin şeyleri çoğaltan bir öğrenme rotasına dönüşür.</p></div></header><main>
    <section className="container curriculum-intro"><div className="curriculum-legend"><span><i className="dot dot-open" /> Açık içerik</span><span><i className="dot dot-course" /> Ders rotası</span></div><p>A1 patikası 12 kısa üniteden oluşur. Her durak; dört beceri, kültür, kişisel görev ve ölçülebilir bir “yapabiliyorum” göstergesiyle tamamlanır.</p></section>
    <section className="container a1-path-section"><div className="a1-path-heading"><div><p className="eyebrow">A1 öğrenme patikası</p><h2>İlk kelimeden<br /><em>Türkçe hayat dosyasına.</em></h2></div><div className="a1-path-meta"><Target size={18} /><span><b>12 ünite</b><small>kendi hızında ilerle</small></span><Clock3 size={18} /><span><b>12–16 hafta</b><small>önerilen rota</small></span></div></div><div className="a1-unit-list">{a1Units.map((unit) => <details className="a1-unit" key={unit.id} open={unit.number === 1}><summary><span className="a1-unit-number">{String(unit.number).padStart(2, "0")}</span><span className="a1-unit-title"><b>{unit.title}</b><small>{unit.theme}</small></span><span className="a1-unit-target">{unit.target}</span><ChevronDown size={18} /></summary><UnitDetails unit={unit} /></details>)}</div></section>
    <section className="container curriculum-list other-levels"><div className="other-levels-heading"><p className="eyebrow">Devam eden rotalar</p><h2>A1’den sonra<br /><em>yeni bir kapı.</em></h2></div>{curriculum.filter((item) => item.level !== "A1").map((item, index) => <article className={`curriculum-row curriculum-${item.color}`} key={item.level}><div className="curriculum-level"><strong>{item.level}</strong><span>0{index + 2}</span></div><div className="curriculum-main"><h2>{item.title}</h2><p>{item.description}</p><div className="module-list">{item.modules.map((module, moduleIndex) => <div key={module}><span>{moduleIndex + 1}</span>{module}<ChevronDown size={14} /></div>)}</div></div><div className="curriculum-side"><BookOpen size={20} /><span>4 modül</span><small>yaklaşık {item.level === "C1" ? "12" : "8"} hafta</small></div></article>)}</section>
    <section className="container curriculum-callout"><LockKeyhole size={20} /><div><h2>Önce A1 patikanı keşfet.</h2><p>Üniteleri sırayla aç, dersleri tamamla ve ilerlemeni öğrenme alanında takip et.</p></div><a className="button button-primary" href="/ogrenme?level=A1">A1 derslerine git <ArrowRight size={16} /></a></section>
  </main><footer className="footer"><div className="container footer-inner"><a className="brand" href="/"><span className="brand-mark">ü</span><span className="brand-name">Türkçe <b>Akademi</b></span></a><p>© 2026 Türkçe Akademi</p></div></footer></div>;
}
