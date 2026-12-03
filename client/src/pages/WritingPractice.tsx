import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, PenLine, RotateCcw, Save } from "lucide-react";

const prompts = [
  { id: "a1", level: "A1", title: "Kendini tanıt", instruction: "Adını, ülkəni, yaşadığın şehri ve günlük yaptığın bir şeyi 4-5 cümleyle anlat.", hint: "Benim adım... / ... ülkesinden geliyorum. / Her gün...", minimum: 25 },
  { id: "a2", level: "A2", title: "Geçen hafta sonu", instruction: "Geçen hafta sonu ne yaptığını zaman sırasına dikkat ederek 6-8 cümleyle yaz.", hint: "Önce... Sonra... Daha sonra... En sonunda...", minimum: 45 },
  { id: "b1", level: "B1", title: "Bir öneriyi savun", instruction: "Şehir içi ulaşımda toplu taşımanın neden önemli olduğunu gerekçeleriyle açıklayan kısa bir paragraf yaz.", hint: "Bence... çünkü... Buna ek olarak... Bu yüzden...", minimum: 70 },
  { id: "b2", level: "B2", title: "İki görüşü karşılaştır", instruction: "Uzaktan çalışmanın avantajlarını ve sınırlılıklarını karşılaştır. Sonunda kendi görüşünü gerekçelendir.", hint: "Bir yandan... öte yandan... Buna rağmen... Sonuç olarak...", minimum: 100 },
  { id: "c1", level: "C1", title: "Akademik değerlendirme", instruction: "Dijital öğrenmenin dil öğrenme alışkanlıklarını nasıl değiştirdiğini neden-sonuç ilişkileri ve örneklerle değerlendir.", hint: "Öncelikle... Bununla birlikte... Nitekim... Dolayısıyla...", minimum: 130 },
] as const;

function countWords(value: string) {
  return value.trim() ? value.trim().split(/\s+/).length : 0;
}

export default function WritingPractice() {
  const [level, setLevel] = useState<(typeof prompts)[number]["level"]>("A1");
  const prompt = useMemo(() => prompts.find(item => item.level === level) ?? prompts[0], [level]);
  const [text, setText] = useState(() => localStorage.getItem("writing-draft-a1") ?? "");
  const [saved, setSaved] = useState(false);
  const [checked, setChecked] = useState(false);
  const words = countWords(text);
  const canSubmit = words >= prompt.minimum;

  useEffect(() => {
    setText(localStorage.getItem(`writing-draft-${level.toLowerCase()}`) ?? "");
    setSaved(false);
    setChecked(false);
  }, [level]);

  const saveDraft = () => {
    localStorage.setItem(`writing-draft-${level.toLowerCase()}`, text);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  };

  const resetDraft = () => {
    setText("");
    setChecked(false);
    localStorage.removeItem(`writing-draft-${level.toLowerCase()}`);
  };

  return <div className="subpage writing-page"><header className="subpage-header writing-header"><div className="container subpage-nav"><a className="brand" href="/"><span className="brand-mark">ü</span><span className="brand-name">Türkçe <b>Akademi</b></span></a><nav><a href="/dersler">Dersler</a><a href="/ogrenme">Öğrenme alanı</a><a className="active" href="/yazma">Yazma atölyesi</a><a className="button button-primary" href="/seviye-testi">Seviyeni bul <ArrowRight size={14} /></a></nav></div><div className="container inner-hero writing-hero"><p className="eyebrow"><span className="eyebrow-line" /> Üret, gözden geçir, geliştir</p><h1>Türkçeni<br /><em>yazıyla güçlendir.</em></h1><p>Seviyene uygun görevi seç, düşüncelerini Türkçe yaz ve kendi metnini kontrol ederek ilerle.</p></div></header><main className="container writing-main"><section className="writing-intro"><div><p className="eyebrow">Yazma atölyesi</p><h2>Her seviyede<br /><em>bir metin üret.</em></h2></div><p>Yazma becerisi, bildiğin kelimeleri doğru bağlamda kullanmayı ve düşüncelerini düzenlemeyi gerektirir. Aşağıdaki görevler A1’den C1’e doğru kademeli olarak zorlaşır.</p></section><div className="writing-layout"><aside className="writing-prompts"><div className="writing-panel-label">Görev seç</div>{prompts.map(item => <button key={item.id} className={level === item.level ? "writing-prompt active" : "writing-prompt"} onClick={() => setLevel(item.level)}><span className={`lesson-level lesson-${item.level.toLowerCase()}`}>{item.level}</span><span><b>{item.title}</b><small>{item.minimum}+ kelime</small></span><ArrowRight size={15} /></button>)}</aside><section className="writing-editor"><div className="writing-editor-head"><div><span className={`lesson-level lesson-${prompt.level.toLowerCase()}`}>{prompt.level}</span><h2>{prompt.title}</h2></div><span className="writing-count">{words} kelime</span></div><p className="writing-instruction">{prompt.instruction}</p><div className="writing-hint"><PenLine size={16} /><span>{prompt.hint}</span></div><textarea value={text} onChange={event => { setText(event.target.value); setSaved(false); setChecked(false); }} placeholder="Metnini buraya yaz..." aria-label={`${prompt.level} yazma görevi`} /><div className="writing-editor-actions"><button className="button button-light" onClick={resetDraft}><RotateCcw size={15} /> Temizle</button><button className="button button-light" onClick={saveDraft}><Save size={15} /> {saved ? "Taslak kaydedildi" : "Taslağı kaydet"}</button><button className="button button-primary" disabled={!canSubmit} onClick={() => setChecked(true)}>Metnimi kontrol et <ArrowRight size={15} /></button></div>{!canSubmit && text.length > 0 && <p className="writing-validation">Bu görev için en az {prompt.minimum} kelime yaz. Şu an {words} kelimedesin.</p>}{checked && <div className="writing-feedback"><CheckCircle2 size={20} /><div><b>Öz değerlendirme zamanı</b><p>Metnini göndermeden önce aşağıdaki üç noktayı kontrol et: görevdeki tüm soruları yanıtladın mı, bağlaçlarla cümleleri ilişkilendirdin mi, zaman ve ek uyumunu gözden geçirdin mi?</p></div></div>}</section></div></main></div>;
}
