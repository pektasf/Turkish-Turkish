import { ArrowRight, BookOpen, Clock3 } from "lucide-react";
import { useState } from "react";
import { a1LearningNotes, a1LearningNotesEnglish } from "../data/a1LearningNotes";
import { SAMPLE_LESSON_ROUTE } from "../features/learning/learningUrl";
import styles from "./NotesA1.module.css";

type Practice = (typeof a1LearningNotes)[number]["practice"];
function NotePractice({ noteId, practice, prompt, feedback }: { noteId: string; practice: Practice; prompt: string; feedback: string }) {
  const [selected, setSelected] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const groupName = `practice-${noteId}`;
  return <form className={styles.practice} onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
    <fieldset><legend>Quick practice: {prompt}</legend>{practice.options.map((option, index) => { const optionId = `${groupName}-option-${index}`; return <label key={option} htmlFor={optionId}><input id={optionId} type="radio" name={groupName} value={option} required checked={selected === option} onChange={() => { setSelected(option); setSubmitted(false); }} /> {option}</label>; })}</fieldset>
    <button className="button button-primary" type="submit">Check answer</button>
    {submitted && <div role="status" aria-live="polite"><p>{selected === practice.answer ? "Correct!" : "Not quite yet."}</p><p className={styles.answer}>Answer: {practice.answer}</p><p>{feedback}</p></div>}
  </form>;
}

export default function Notes() {
  return <div className={`subpage ${styles.page}`}>
    <header className={`subpage-header notes-page-header ${styles.hero}`}><div className={`container inner-hero ${styles.heroInner}`}><p className="eyebrow"><span className="eyebrow-line" /> A1 learning notes</p><h1>Read a little<br /><em>Turkish today.</em></h1><p>Short English explanations, Turkish examples, and quick practice to help you understand the language you are learning.</p></div></header>
    <main className={styles.content}><p className={styles.intro}>Four beginner notes <span aria-hidden="true">·</span> Take a few minutes with one topic.</p><section className={styles.grid} aria-label="A1 Turkish learning notes">
      {a1LearningNotes.map((note) => { const english = a1LearningNotesEnglish[note.id]; return <article className={styles.note} id={note.id} key={note.id}>
        <div className={styles.meta}><span>A1 level</span><span><Clock3 size={14} aria-hidden="true" /> {note.minutes} min read</span></div>
        <h2><BookOpen size={21} aria-hidden="true" /> {english.title}</h2><p className={styles.summary}>{english.summary}</p>
        {note.sections.map((section, index) => <section key={section.heading}><h3>{english.sections[index]?.heading ?? section.heading}</h3>{english.sections[index]?.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.examples && <ul className={styles.examples}>{section.examples.map((example) => <li key={example}>{example}</li>)}</ul>}</section>)}
        <NotePractice noteId={note.id} practice={note.practice} prompt={english.practicePrompt} feedback={english.practiceFeedback} />
        <h3>Sources</h3><ul className={styles.sources}>{note.sources.map((source, index) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a> — {english.sourceSupports[index] ?? source.supports}</li>)}</ul>
      </article>; })}
    </section></main>
    <section className="container newsletter"><div><p className="eyebrow">Keep learning</p><h2>Start with one useful<br /><em>Turkish phrase.</em></h2></div><div><p>Try a short lesson with guided English instructions and everyday Turkish examples.</p><a className="button button-primary" href={SAMPLE_LESSON_ROUTE}>Open the free A1 sample lesson <ArrowRight size={16} /></a></div></section>
  </div>;
}
