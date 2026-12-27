import { ArrowRight, BookOpen, ChevronDown, Clock3, Headphones, LockKeyhole, Mic2, PenLine, Target } from "lucide-react";
import { curriculum, curriculumEnglish } from "@/data/curriculum";
import { a1Units } from "@/data/a1Curriculum";
import { a1UnitEnglish } from "@/data/a1UnitEnglish";

function UnitDetails({ unit }: { unit: (typeof a1Units)[number] }) {
  const copy = a1UnitEnglish[unit.id];
  return <div className="a1-unit-details"><div className="a1-detail-grid"><div><b>Theme</b><p>{copy.theme}</p></div><div><b>Goal</b><p>{copy.target}</p></div><div><b>Turkish word set</b><p>{unit.vocabulary}</p></div><div><b>Grammar focus</b><p>{copy.grammar}</p></div></div>
    <div className="a1-skills-grid"><div><Headphones size={16} /><b>Listening</b><p>{copy.listening}</p></div><div><Mic2 size={16} /><b>Speaking</b><p>{copy.speaking}</p></div><div><BookOpen size={16} /><b>Reading</b><p>{copy.reading}</p></div><div><PenLine size={16} /><b>Writing</b><p>{copy.writing}</p></div></div>
    <div className="a1-unit-footer"><span><b>Culture:</b> {copy.culture}</span><span><b>Task:</b> {copy.task}</span><span><b>What you can do:</b> {copy.assessment}</span></div>
    <a className="button button-primary a1-start-button" href={`/ogrenme?level=A1&unit=${unit.id}`}>Start this unit <ArrowRight size={15} /></a>
  </div>;
}

export default function Curriculum() {
  return <div className="subpage"><header className="subpage-header curriculum-header"><div className="container inner-hero"><p className="eyebrow"><span className="eyebrow-line" /> A1–C1 learning map</p><h1>One step closer<br /><em>to a real conversation.</em></h1><p>Each level builds useful things you can do in Turkish, from first introductions to confident professional communication.</p></div></header>
    <main><section className="container curriculum-intro"><div className="curriculum-legend"><span><i className="dot dot-open" /> Open learning material</span><span><i className="dot dot-course" /> Planned course path</span></div><p>The A1 path has 12 short units. Each stop combines listening, speaking, reading, writing, a cultural note, and a practical task. Turkish word examples stay in Turkish; the learning guidance is in English.</p></section>
      <section className="container a1-path-section"><div className="a1-path-heading"><div><p className="eyebrow">A1 learning path</p><h2>Your first words<br /><em>for everyday Turkish.</em></h2></div><div className="a1-path-meta"><Target size={18} /><span><b>12 units</b><small>learn at your pace</small></span><Clock3 size={18} /><span><b>12–16 weeks</b><small>suggested pace</small></span></div></div>
        <div className="a1-unit-list">{a1Units.map((unit) => { const copy = a1UnitEnglish[unit.id]; return <details className="a1-unit" key={unit.id} open={unit.number === 1}><summary><span className="a1-unit-number">{String(unit.number).padStart(2, "0")}</span><span className="a1-unit-title"><b>{copy.title}</b><small>{copy.theme}</small></span><span className="a1-unit-target">{copy.target}</span><ChevronDown size={18} /></summary><UnitDetails unit={unit} /></details>; })}</div>
      </section>
      <section className="container curriculum-list other-levels"><div className="other-levels-heading"><p className="eyebrow">Next levels</p><h2>After A1,<br /><em>keep building.</em></h2></div>{curriculum.filter((item) => item.level !== "A1").map((item, index) => { const copy = curriculumEnglish[item.level]; return <article className={`curriculum-row curriculum-${item.color}`} key={item.level}><div className="curriculum-level"><strong>{item.level}</strong><span>0{index + 2}</span></div><div className="curriculum-main"><h2>{copy.title}</h2><p>{copy.description}</p><div className="module-list">{copy.modules.map((module, moduleIndex) => <div key={module}><span>{moduleIndex + 1}</span>{module}<ChevronDown size={14} /></div>)}</div></div><div className="curriculum-side"><BookOpen size={20} /><span>4 modules</span><small>about {item.level === "C1" ? "12" : "8"} weeks</small></div></article>; })}</section>
      <section className="container curriculum-callout"><LockKeyhole size={20} /><div><h2>Start with the open A1 path.</h2><p>Explore the units, try the sample lesson, and track your progress in your learning space.</p></div><a className="button button-primary" href="/ogrenme?level=A1">Open A1 learning <ArrowRight size={16} /></a></section>
    </main>
  </div>;
}
