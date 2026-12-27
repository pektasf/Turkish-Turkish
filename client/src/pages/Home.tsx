import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import { BookOpen, Check, Globe2, MessageCircle, Sparkles, Users, X } from "lucide-react";
import { SAMPLE_LESSON_ROUTE } from "../features/learning/learningUrl";
import styles from "./HomeLanding.module.css";

const miniQuestion = {
  prompt: "Someone says “Hoş geldin!” What is a natural reply?",
  choices: ["Günlerden salı.", "Hoş bulduk, teşekkür ederim.", "Yarın saat beşte."],
  correct: 1,
};

function ApplicationModal({ onClose }: { onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const application = trpc.applications.create.useMutation({ onSuccess: () => setSent(true) });

  useEffect(() => {
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => { document.body.style.overflow = oldOverflow; window.removeEventListener("keydown", onKeyDown); };
  }, [onClose]);

  return (
    <div className={styles.backdrop} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="application-title" aria-describedby="application-description">
        <button className={styles.close} type="button" onClick={onClose} aria-label="Close application form"><X size={20} /></button>
        {sent ? <>
          <p className={styles.eyebrow}>Thank you</p>
          <h2 id="application-title">Your note is with us.</h2>
          <p id="application-description">We’ll review your goal and get back to you with a suitable next step. This is an enquiry, not a booking or payment.</p>
          <button className={styles.primaryButton} type="button" onClick={onClose}>Close</button>
        </> : <>
          <p className={styles.eyebrow}>A first conversation</p>
          <h2 id="application-title">Tell us what you want to practice.</h2>
          <p id="application-description">Share a few details. We’ll use them to understand whether a speaking club or private lesson fits your goal.</p>
          <form className={styles.form} onSubmit={(event) => {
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
            <label>Your name<input name="name" autoComplete="name" required /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
            <div className={styles.formRow}>
              <label>Your Turkish level<select name="level" defaultValue="" required><option value="" disabled>Choose a level</option><option>A1 — Beginner</option><option>A2 — Elementary</option><option>B1 — Intermediate</option><option>B2 — Upper-intermediate</option><option>Not sure yet</option></select></label>
              <label>Your main goal<select name="goal" defaultValue="" required><option value="" disabled>Choose a goal</option><option>Speak with family or a partner</option><option>Everyday life in Türkiye</option><option>Join a speaking club</option><option>Private lessons</option><option>Another goal</option></select></label>
            </div>
            <label>Anything else you’d like us to know?<textarea name="note" rows={3} placeholder="A situation where you would like to feel more confident…" /></label>
            <button className={styles.primaryButton} type="submit" disabled={application.isPending}>{application.isPending ? "Sending…" : "Send my enquiry"}</button>
            {application.isError && <p className={styles.error} role="alert">We couldn’t send that just now. Please try again later.</p>}
            <p className={styles.formNote}>No payment is taken and no lesson is booked by sending this form.</p>
          </form>
        </>}
      </section>
    </div>
  );
}

function MiniPractice() {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <div className={styles.practiceCard}>
      <div className={styles.practiceTop}><div><span className={styles.practiceLabel}>A short sample</span><h3>At the door</h3></div><span className={styles.levelTag}>A1</span></div>
      <p className={styles.question}>{miniQuestion.prompt}</p>
      <div className={styles.answerList} role="group" aria-label="Choose a Turkish reply">
        {miniQuestion.choices.map((choice, index) => <button key={choice} className={styles.answer} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{choice}</button>)}
      </div>
      <p className={styles.feedback} role="status" aria-live="polite">{selected === null ? "Choose an answer to see a helpful note." : selected === miniQuestion.correct ? "That’s right. “Hoş bulduk” is a warm response when someone welcomes you." : "Not quite. Try “Hoş bulduk, teşekkür ederim” to respond warmly."}</p>
    </div>
  );
}

export default function Home() {
  const [applicationOpen, setApplicationOpen] = useState(false);

  useEffect(() => {
    if (window.location.hash === "#apply") setApplicationOpen(true);
  }, []);

  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.container + " " + styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span aria-hidden="true" /> Turkish for real life</p>
            <h1 id="hero-title">Feel closer in <em>Turkish.</em></h1>
            <p className={styles.lede}>Practice the conversations that matter to you — with practical lessons, welcoming speaking clubs, and teacher guidance that helps you keep going.</p>
            <div className={styles.actions}>
              <a className={styles.primaryButton} href="#mini-lesson">Try a free mini lesson</a>
              <a className={styles.secondaryButton} href="#speaking-clubs">Explore speaking clubs</a>
            </div>
            <p className={styles.microcopy}>Start with a few minutes. No payment details needed to try the sample.</p>
            <div className={styles.proof}><span aria-hidden="true"><Check size={17} /></span><p><b>Begin for free</b><br /><small>Choose paid support only if it fits your goals.</small></p></div>
          </div>
          <div className={styles.heroVisual} aria-label="Example Turkish conversation">
            <article className={styles.phraseCard}>
              <div className={styles.phraseTop}><span>Real-life Turkish · 01</span><span className={styles.levelTag}>A1–A2</span></div>
              <h2>Hoş geldin!</h2>
              <p className={styles.pronunciation}>Welcome! · A warm way to greet someone</p>
              <div className={styles.translation}><b>Try it in a conversation</b><p>“Hoş geldin. Çay ister misin?”</p><span>Welcome. Would you like some tea?</span></div>
            </article>
            <div className={styles.replyBubble}><small>At the family table</small>“Evet, teşekkür ederim.”</div>
            <div className={styles.heroStamp} aria-hidden="true">ü</div>
          </div>
        </div>
      </section>

      <section className={styles.trustStrip} aria-label="What you can expect"><div className={styles.container + " " + styles.trustItems}><span><BookOpen size={17} /> Practical lessons</span><span><Users size={17} /> Small groups</span><span><MessageCircle size={17} /> Teacher guidance</span><span><Globe2 size={17} /> Beginner friendly</span></div></section>

      <section className={styles.section} aria-labelledby="how-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>A simple learning rhythm</p><h2 id="how-title">Learn a little.<br /><em>Use it out loud.</em></h2></div><p>Start with a real situation, practice the words you need, then use them with other learners in a supportive space.</p></div>
          <div className={styles.steps}>
            <article><span className={styles.stepNumber}>01</span><span className={styles.stepIcon}><Sparkles size={20} /></span><h3>Choose a moment</h3><p>Meet your partner’s family, order at a café, or make conversation with a neighbour.</p></article>
            <article><span className={styles.stepNumber}>02</span><span className={styles.stepIcon}><BookOpen size={20} /></span><h3>Prepare with a guide</h3><p>Use a short dialogue, useful phrases, and one clear speaking goal before the club.</p></article>
            <article><span className={styles.stepNumber}>03</span><span className={styles.stepIcon}><MessageCircle size={20} /></span><h3>Speak, then build</h3><p>Try the conversation in a small group and take away a few notes for next time.</p></article>
          </div>
        </div>
      </section>

      <section className={styles.clubSection} id="speaking-clubs" aria-labelledby="club-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading + " " + styles.lightHeading}><div><p className={styles.eyebrow}>Practice together</p><h2 id="club-title">A speaking club<br />with room for <em>everyone.</em></h2></div><p>Small, guided sessions make it easier to take your turn, try a phrase, and learn without needing perfect Turkish.</p></div>
          <div className={styles.clubGrid}>
            <article className={styles.clubCard}>
              <div className={styles.clubMeta}><span>A1–A2 · beginner friendly</span><span>4–6 learners</span><span>50 minutes</span></div>
              <h3>Meeting your partner’s family</h3><p>Practice introductions, polite questions, and small replies that keep a conversation moving.</p>
              <div className={styles.prompt}><small>Conversation prompt</small><p>“Ailenle hafta sonu ne yaparsınız?”</p><span>What do you usually do with your family at the weekend?</span></div>
              <button className={styles.lightButton} type="button" onClick={() => setApplicationOpen(true)}>Ask about the pilot</button>
            </article>
            <aside className={styles.sessionCard}><p className={styles.eyebrow}>A guided session</p><h3>Practice at your pace.</h3><ol><li>A gentle warm-up</li><li>Useful phrases and a teacher example</li><li>Guided pair practice</li><li>Friendly feedback and one next step</li></ol><p className={styles.note}>Pilot dates and pricing are not open yet. We’ll share them before registration.</p></aside>
          </div>
        </div>
      </section>

      <section className={styles.section + " " + styles.lessonSection} id="mini-lesson" aria-labelledby="lesson-title">
        <div className={styles.container + " " + styles.lessonGrid}>
          <div className={styles.lessonCopy}><p className={styles.eyebrow}>Try a free mini lesson</p><h2 id="lesson-title">A first phrase<br />you can <em>use today.</em></h2><p>Choose a natural reply. This short practice connects a useful phrase with an everyday situation.</p><a className={styles.textLink} href={SAMPLE_LESSON_ROUTE}>Open the full A1 sample lesson</a></div>
          <MiniPractice />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="offers-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Choose your next step</p><h2 id="offers-title">Free to begin.<br /><em>Support when you need it.</em></h2></div><p>Try a useful lesson first. If you want more structure, choose a teacher-led group or a focused one-to-one plan.</p></div>
          <div className={styles.offerGrid}>
            <article className={styles.offerCard}><span className={styles.offerEyebrow}>Start here</span><h3>Free learning</h3><p>Try the teaching style and build your first small habit.</p><ul><li>Free mini lesson</li><li>Sample learning materials</li><li>Beginner learning path</li></ul><a className={styles.secondaryButton} href={SAMPLE_LESSON_ROUTE}>Try a lesson</a></article>
            <article className={styles.offerCard + " " + styles.offerFeatured}><span className={styles.offerEyebrow}>Pilot idea</span><h3>Speaking club</h3><p>Practice regularly with a small group and a teacher host.</p><ul><li>Weekly guided conversation</li><li>Theme card and preparation notes</li><li>Useful feedback after the session</li></ul><button className={styles.primaryButton} type="button" onClick={() => setApplicationOpen(true)}>Get pilot updates</button></article>
            <article className={styles.offerCard}><span className={styles.offerEyebrow}>Personal support</span><h3>Private lessons</h3><p>Work on a specific goal that needs individual attention.</p><ul><li>A personal learning goal</li><li>Flexible lesson focus</li><li>Limited teacher availability</li></ul><button className={styles.darkButton} type="button" onClick={() => setApplicationOpen(true)}>Ask about lessons</button></article>
          </div>
          <p className={styles.priceNote}>Pilot prices, booking terms, and cancellation details will be shared before registration. No paid service is presented as available yet.</p>
        </div>
      </section>

      <section className={styles.communitySection} aria-labelledby="community-title">
        <div className={styles.container + " " + styles.communityBox}>
          <div><p className={styles.eyebrow}>A kind place to keep going</p><h2 id="community-title">Learn alongside people who are figuring it out too.</h2><p>Ask a question, share a small win, or join a weekly practice prompt. The community is being planned with clear levels, helpful moderation, and room for beginners.</p><a className={styles.darkButton} href="/topluluk">See the community plan</a></div>
          <div className={styles.communityArt} aria-hidden="true"><span>merhaba</span><span>sohbet</span><span>birlikte</span></div>
        </div>
      </section>

      <section className={styles.finalCta} id="apply" aria-labelledby="final-title"><div className={styles.container + " " + styles.finalInner}><div><p className={styles.eyebrow}>Your next conversation starts here</p><h2 id="final-title">Let’s find your<br /><em>next Turkish step.</em></h2></div><div><p>Tell us about your level and what you want to practice. We’ll help you choose between a speaking club and private lessons.</p><button className={styles.primaryButton} type="button" onClick={() => setApplicationOpen(true)}>Tell us your goal</button></div></div></section>

      {applicationOpen && <ApplicationModal onClose={() => setApplicationOpen(false)} />}
    </main>
  );
}
