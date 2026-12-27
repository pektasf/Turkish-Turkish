import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, PenLine, RotateCcw, Save } from "lucide-react";

const prompts = [
  { id: "a1", level: "A1", title: "Introduce yourself", instruction: "Write 4–5 short sentences about your name, country, city, and one thing you do each day.", hint: "Benim adım… (My name is…) · … ülkesinden geliyorum. (I come from…) · Her gün… (Every day…)" , minimum: 25 },
  { id: "a2", level: "A2", title: "Last weekend", instruction: "Write 6–8 sentences about what you did last weekend. Put events in time order.", hint: "Önce… (First…) · Sonra… (Then…) · En sonunda… (Finally…)" , minimum: 45 },
  { id: "b1", level: "B1", title: "Support a suggestion", instruction: "Write a short paragraph explaining why public transport matters in a city. Give reasons.", hint: "Bence… (I think…) · çünkü… (because…) · Bu yüzden… (That is why…)" , minimum: 70 },
  { id: "b2", level: "B2", title: "Compare two viewpoints", instruction: "Compare the benefits and limitations of remote work. Explain your own view at the end.", hint: "Bir yandan… (On the one hand…) · öte yandan… (on the other hand…) · Sonuç olarak… (In conclusion…)" , minimum: 100 },
  { id: "c1", level: "C1", title: "Evaluate an idea", instruction: "Discuss how digital learning is changing language-learning habits. Use examples and cause-and-effect links.", hint: "Öncelikle… (First of all…) · Bununla birlikte… (At the same time…) · Dolayısıyla… (Therefore…)" , minimum: 130 },
] as const;

function countWords(value: string) { return value.trim() ? value.trim().split(/\s+/).length : 0; }
function readDraft(key: string) { try { return localStorage.getItem(key) ?? ""; } catch { return ""; } }

export default function WritingPractice() {
  const [level, setLevel] = useState<(typeof prompts)[number]["level"]>("A1");
  const prompt = useMemo(() => prompts.find((item) => item.level === level) ?? prompts[0], [level]);
  const [text, setText] = useState(() => readDraft("writing-draft-a1"));
  const [saved, setSaved] = useState(false);
  const [checked, setChecked] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const words = countWords(text);
  const canSubmit = words >= prompt.minimum;

  useEffect(() => { setText(readDraft(`writing-draft-${level.toLowerCase()}`)); setSaved(false); setChecked(false); }, [level]);
  const saveDraft = () => { try { localStorage.setItem(`writing-draft-${level.toLowerCase()}`, text); setSaved(true); setStorageError(false); window.setTimeout(() => setSaved(false), 2200); } catch { setStorageError(true); setSaved(false); } };
  const resetDraft = () => { setText(""); setChecked(false); try { localStorage.removeItem(`writing-draft-${level.toLowerCase()}`); setStorageError(false); } catch { setStorageError(true); } };

  return <div className="subpage writing-page">
    <header className="subpage-header writing-header"><div className="container inner-hero writing-hero"><p className="eyebrow"><span className="eyebrow-line" /> Write, review, improve</p><h1>Build your Turkish<br /><em>one short text at a time.</em></h1><p>Choose a level, write in Turkish, then review your own work with a simple checklist.</p></div></header>
    <main className="container writing-main"><section className="writing-intro"><div><p className="eyebrow">Writing practice</p><h2>Make a small text<br /><em>at every level.</em></h2></div><p>The instructions are in English; write your answer in Turkish. Useful Turkish phrases are included as a starting point. These prompts are practice, not a teacher-graded assessment.</p></section>
      <div className="writing-layout"><aside className="writing-prompts" aria-label="Choose a writing prompt"><div className="writing-panel-label">Choose a task</div>{prompts.map((item) => <button type="button" aria-pressed={level === item.level} key={item.id} className={level === item.level ? "writing-prompt active" : "writing-prompt"} onClick={() => setLevel(item.level)}><span className={`lesson-level lesson-${item.level.toLowerCase()}`}>{item.level}</span><span><b>{item.title}</b><small>{item.minimum}+ words</small></span><ArrowRight size={15} /></button>)}</aside>
        <section className="writing-editor" aria-labelledby="writing-title"><div className="writing-editor-head"><div><span className={`lesson-level lesson-${prompt.level.toLowerCase()}`}>{prompt.level}</span><h2 id="writing-title">{prompt.title}</h2></div><span className="writing-count" aria-live="polite">{words} words</span></div><p className="writing-instruction">{prompt.instruction}</p><div className="writing-hint"><PenLine size={16} /><span>{prompt.hint}</span></div><label className="visually-hidden" htmlFor="writing-response">Write your answer in Turkish</label><textarea id="writing-response" value={text} onChange={(event) => { setText(event.target.value); setSaved(false); setChecked(false); }} placeholder="Write your Turkish text here…" /><div className="writing-editor-actions"><button className="button button-light" type="button" onClick={resetDraft}><RotateCcw size={15} /> Clear</button><button className="button button-light" type="button" onClick={saveDraft}><Save size={15} /> {saved ? "Draft saved" : "Save draft on this device"}</button><button className="button button-primary" type="button" disabled={!canSubmit} onClick={() => setChecked(true)}>Review my text <ArrowRight size={15} /></button></div>{!canSubmit && text.length > 0 && <p className="writing-validation" role="status">Write at least {prompt.minimum} words for this task. You have {words} so far.</p>}{storageError && <p className="writing-validation" role="alert">This browser could not save the draft. You can keep working until you leave this page.</p>}{checked && <div className="writing-feedback" role="status"><CheckCircle2 size={20} /><div><b>Time for a self-review</b><p>Before you finish, check: did you answer every part of the prompt, connect your ideas, and review your verb endings and suffixes?</p></div></div>}</section>
      </div>
    </main>
  </div>;
}
