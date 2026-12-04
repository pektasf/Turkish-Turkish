import { ArrowRight, BookOpen, Clock3 } from "lucide-react";
import { useState } from "react";
import { a1LearningNotes } from "../data/a1LearningNotes";
import styles from "./NotesA1.module.css";

type Practice = (typeof a1LearningNotes)[number]["practice"];

function NotePractice({ noteId, practice }: { noteId: string; practice: Practice }) {
  const [selected, setSelected] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const groupName = `practice-${noteId}`;

  return (
    <form className={styles.practice} onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
      <fieldset>
        <legend>Mini pratik: {practice.prompt}</legend>
        {practice.options.map((option, index) => {
          const optionId = `${groupName}-option-${index}`;
          return <label key={option} htmlFor={optionId}><input id={optionId} type="radio" name={groupName} value={option} required checked={selected === option} onChange={() => { setSelected(option); setSubmitted(false); }} /> {option}</label>;
        })}
      </fieldset>
      <button className="button button-primary" type="submit">Kontrol et</button>
      {submitted && <div role="status" aria-live="polite">
        <p>{selected === practice.answer ? "Doğru!" : "Yanlış."}</p>
        <p className={styles.answer}>Cevap: {practice.answer}</p>
        <p>{practice.feedback}</p>
      </div>}
    </form>
  );
}

export default function Notes() {
  return (
    <div className={`subpage ${styles.page}`}>
      <header className={`subpage-header notes-page-header ${styles.hero}`}>
        <div className={`container inner-hero ${styles.heroInner}`}>
          <p className="eyebrow"><span className="eyebrow-line" /> Öğrenme notları · A1</p>
          <h1>Bugün biraz<br /><em>Türkçe okuyalım.</em></h1>
          <p>Kısa açıklamalar, örnekler ve küçük alıştırmalarla Türkçe öğrenin. Her notta cevabı ve kullanılan kaynakları bulabilirsiniz.</p>
        </div>
      </header>
      <main className={styles.content}>
        <p className={styles.intro}>A1 başlangıç notları <span aria-hidden="true">·</span> İstediğiniz konuyu seçip okuyun.</p>
        <section className={styles.grid} aria-label="A1 Türkçe öğrenme notları">
          {a1LearningNotes.map((note) => (
            <article className={styles.note} id={note.id} key={note.id}>
              <div className={styles.meta}><span>{note.level} seviyesi</span><span><Clock3 size={14} aria-hidden="true" /> {note.minutes} dk okuma</span></div>
              <h2><BookOpen size={21} aria-hidden="true" /> {note.title}</h2>
              <p className={styles.summary}>{note.summary}</p>
              {note.sections.map((section) => <section key={section.heading}>
                <h3>{section.heading}</h3>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.examples && <ul className={styles.examples}>{section.examples.map((example) => <li key={example}>{example}</li>)}</ul>}
              </section>)}
              <NotePractice noteId={note.id} practice={note.practice} />
              <h3>Kaynaklar</h3>
              <ul className={styles.sources}>{note.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a> — {source.supports}</li>)}</ul>
            </article>
          ))}
        </section>
      </main>
      <section className="container newsletter"><div><p className="eyebrow">Haftalık kelime mektubu</p><h2>Her hafta posta kutunda<br /><em>bir parça Türkçe.</em></h2></div><form onSubmit={(event) => event.preventDefault()}><input type="email" required placeholder="E-posta adresin" aria-label="E-posta adresin" /><button className="button button-primary" type="submit">Katıl <ArrowRight size={16} /></button><small>Spam yok. Yalnızca yeni notlar ve güzel kelimeler.</small></form></section>
    </div>
  );
}
