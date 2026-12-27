import { ArrowRight, BookOpen, Check, GraduationCap, MessageCircle, UsersRound } from "lucide-react";
import { SAMPLE_LESSON_ROUTE } from "../features/learning/learningUrl";
import styles from "./ProductExperience.module.css";

const levels = [
  {
    level: "A1", title: "First connections", label: "Free starting point", status: "Available now",
    description: "Introduce yourself, ask simple questions, and talk about everyday needs in short sentences.",
    outcomes: ["Greet someone and introduce yourself", "Communicate at a café and in everyday situations", "Build short, useful sentences"],
    tone: "free", href: SAMPLE_LESSON_ROUTE, cta: "Start the free lesson",
  },
  {
    level: "A2", title: "Everyday communication", label: "Level course", status: "In development",
    description: "Practice shopping, transport, neighbourhood conversations, and familiar everyday topics.",
    outcomes: ["Exchange information in routine situations", "Talk about recent events and plans", "Understand the main idea in short texts"],
    tone: "course", href: "/mufredat", cta: "Explore A2 goals",
  },
  {
    level: "B1", title: "Longer conversations", label: "Level course", status: "In development",
    description: "Share experiences and opinions in more detail, and explain your view on familiar topics.",
    outcomes: ["Describe an experience in sequence", "Explain an opinion with reasons", "Follow the main idea on familiar topics"],
    tone: "course", href: "/mufredat", cta: "Explore B1 goals",
  },
  {
    level: "B2", title: "Fluent, flexible expression", label: "Level course", status: "In development",
    description: "Follow more complex texts and conversations and express contrast, conditions, and nuance.",
    outcomes: ["Take part in longer discussions", "Explain abstract and concrete topics clearly", "Compare different points of view"],
    tone: "course", href: "/mufredat", cta: "Explore B2 goals",
  },
  {
    level: "C1", title: "Advanced and professional Turkish", label: "Level course", status: "In development",
    description: "Use Turkish for academic, professional, and cultural contexts, adapting to your purpose and audience.",
    outcomes: ["Interpret long and demanding texts", "Express ideas clearly and in detail", "Adapt your style to the context"],
    tone: "course", href: "/mufredat", cta: "Explore C1 goals",
  },
] as const;

export default function Courses() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>A Turkish learning path from A1 to C1</p>
          <h1>Choose a goal.<br /><em>Use Turkish.</em></h1>
          <p className={styles.lead}>Start with a free A1 sample lesson. Each level has practical goals, and paid courses will open only after their content has been reviewed.</p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href={SAMPLE_LESSON_ROUTE}>Start the free sample lesson <ArrowRight size={17} /></a>
            <a className={styles.textLink} href="/seviye-testi">Check my starting level</a>
          </div>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="course-catalog-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>Choose a level</p><h2 id="course-catalog-title">Every level has a<br /><em>real-life goal.</em></h2></div>
            <p>A level name alone is not a promise. These “I can” goals show what you will practice. Selected A1 lessons are open; paid courses will be offered after content review.</p>
          </div>
          <div className={styles.levelCatalog}>
            {levels.map((course) => (
              <article key={course.level} className={`${styles.levelCourseCard} ${styles[course.tone]}`}>
                  <div className={styles.levelCourseHeader}><span className={styles.levelCourseBadge}>{course.level}</span><span className={styles.status}><i aria-hidden="true" />{course.status}</span></div>
                <p className={styles.courseLabel}>{course.label}</p>
                <h3>{course.title}</h3>
                <p className={styles.levelCourseDescription}>{course.description}</p>
                <ul>{course.outcomes.map((item) => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
                {course.level === "A1"
                  ? <a className={styles.cardAction} href={course.href}>{course.cta} <ArrowRight size={16} /></a>
                  : <a className={styles.sectionLink} href={course.href}>{course.cta} <ArrowRight size={15} /></a>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.valueSection} aria-labelledby="course-model-title">
        <div className={styles.container}>
          <div className={styles.valueIntro}>
            <p className={styles.eyebrow}>Courses and membership</p>
            <h2 id="course-model-title">Lessons, practice, and<br /><em>human support.</em></h2>
            <p>Choose a one-time level course, a membership that brings community and speaking practice together, or one-to-one support with a teacher.</p>
          </div>
          <div className={styles.valueList}>
            <article><GraduationCap size={20} aria-hidden="true" /><div><b>One-time level course</b><p>Access to the goals and materials for one level. A2–C1 courses are not open for purchase yet.</p></div></article>
            <article><UsersRound size={20} aria-hidden="true" /><div><b>Academy membership</b><p>Published courses, review and progress tools, and clearly defined community or club access.</p></div></article>
            <article><MessageCircle size={20} aria-hidden="true" /><div><b>Speaking club and private lessons</b><p>Small group sessions or one-to-one packages, with schedule and cancellation terms shown.</p></div></article>
          </div>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>Learn in small steps</p><h2>Use what you learn<br /><em>in real life.</em></h2></div>
            <p>The goal is more than finishing a grammar topic. Prepare to do something in Turkish, then use what you learned with another person.</p>
          </div>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href="/uyelik">Compare ways to learn <ArrowRight size={16} /></a>
            <a className={styles.sectionLink} href="/topluluk">Explore speaking clubs</a>
          </div>
        </div>
      </section>
    </main>
  );
}
