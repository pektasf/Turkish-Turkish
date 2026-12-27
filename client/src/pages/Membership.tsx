import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  CircleDollarSign,
  GraduationCap,
  MessageCircle,
  ShieldCheck,
  UserRound,
  UsersRound,
} from "lucide-react";
import { SAMPLE_LESSON_ROUTE } from "../features/learning/learningUrl";
import styles from "./ProductExperience.module.css";

const offers = [
  {
    eyebrow: "Free · start anytime",
    title: "First steps",
    status: "Free content available",
    description: "See a suggested starting point, try a sample lesson, and reach your first small Turkish milestone.",
    features: ["Starting-level guidance", "Sample lesson and open learning notes", "Selected published lessons from the A1 path"],
    tone: "free",
    icon: BookOpen,
    payment: "Free",
    cta: "Start a sample lesson",
    href: SAMPLE_LESSON_ROUTE,
  },
  {
    eyebrow: "One-time · level based",
    title: "Level course",
    status: "In development",
    description: "Follow a learning path built around A1, A2, B1, B2, or C1 goals at your own pace.",
    features: ["Units and goals shown before purchase", "Lessons, practice, and review materials", "A defined scope for each level"],
    tone: "course",
    icon: GraduationCap,
    payment: "One-time per course",
    cta: "Explore course plans",
    href: "/dersler",
  },
  {
    eyebrow: "Membership · regular progress",
    title: "Academy membership",
    status: "Plan details in design",
    description: "Bring published learning paths, progress and review tools, and a level-based community together.",
    features: ["Membership access to published courses", "Personal progress and review plan", "Limited club access to be tested in a pilot"],
    tone: "membership",
    icon: UsersRound,
    payment: "Monthly or term-based model",
    cta: "Explore the membership idea",
    href: "/topluluk",
  },
  {
    eyebrow: "Live small group · per session",
    title: "Speaking club",
    status: "Schedule not open",
    description: "Practice Turkish around a clear topic with a small group at a similar level.",
    features: ["Level, topic, and duration shown in advance", "Host and group size made clear", "Single session or limited membership credits"],
    tone: "club",
    icon: MessageCircle,
    payment: "Per session / limited membership access",
    cta: "Explore the club format",
    href: "/topluluk",
  },
  {
    eyebrow: "One-to-one · with a teacher",
    title: "Private lesson package",
    status: "Bookings not open",
    description: "Work with a teacher on your goal; choose a single lesson or a package after an introductory conversation.",
    features: ["Personal goal and learning plan", "Teacher feedback", "Schedule, cancellation, and lesson scope made clear"],
    tone: "teacher",
    icon: UserRound,
    payment: "Single lesson / 4- or 8-lesson package",
    cta: "Explore teacher support",
    href: "/#apply",
  },
] as const;

export default function Membership() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Start free · continue in the way that fits you</p>
          <h1>Learn Turkish.<br /><em>Use it in your life.</em></h1>
          <p className={styles.lead}>Try a free lesson first. Then choose a self-paced course, regular membership, small speaking group, or teacher support when you’re ready.</p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href={SAMPLE_LESSON_ROUTE}>Try a free sample lesson <ArrowRight size={17} /></a>
            <a className={styles.textLink} href="/seviye-testi">Check my starting level</a>
          </div>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="offers-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>Five ways to learn</p><h2 id="offers-title">Choose the way<br /><em>that fits you.</em></h2></div>
            <p>Free learning, level courses, membership, speaking clubs, and private lessons serve different needs. Paid services are clearly marked while they are still being prepared.</p>
          </div>
          <div className={styles.offerGrid}>
            {offers.map((offer) => {
              const Icon = offer.icon;
              return (
                <article key={offer.title} className={`${styles.offerCard} ${styles[offer.tone]}`}>
                  <div className={styles.offerTop}><span>{offer.eyebrow}</span><span className={styles.status}><i aria-hidden="true" />{offer.status}</span></div>
                  <span className={styles.offerIcon}><Icon size={20} aria-hidden="true" /></span>
                  <h3>{offer.title}</h3>
                  <p>{offer.description}</p>
                  <ul>{offer.features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul>
                  <p className={styles.paymentModel}><CircleDollarSign size={15} aria-hidden="true" /><span><b>Proposed payment format</b>{offer.payment}</span></p>
                  {offer.tone === "free"
                    ? <a className={styles.cardAction} href={offer.href}>{offer.cta} <ArrowRight size={16} /></a>
                    : <a className={styles.sectionLink} href={offer.href}>{offer.cta} <ArrowRight size={16} /></a>}
                </article>
              );
            })}
          </div>
          <p className={styles.priceNote}><ShieldCheck size={17} aria-hidden="true" /> Price, renewal, refund, access period, and lesson cancellation terms will be shown here before any purchase opens.</p>
        </div>
      </section>

      <section className={styles.valueSection} aria-labelledby="value-title">
        <div className={styles.container}>
          <div className={styles.valueIntro}><p className={styles.eyebrow}>What membership should offer</p><h2 id="value-title">Beyond lessons:<br /><em>progress and practice.</em></h2><p>A subscription makes sense when it provides published learning material, regular review, and a moderated community. Live sessions will have limited places based on teacher capacity.</p></div>
          <div className={styles.valueList}>
            <article><BookOpen size={20} aria-hidden="true" /><div><b>Published learning paths</b><p>Each course will show its goals, duration, and content scope before purchase.</p></div></article>
            <article><CalendarDays size={20} aria-hidden="true" /><div><b>Planned speaking practice</b><p>Level, date, time zone, group size, and cancellation terms will be visible.</p></div></article>
            <article><UsersRound size={20} aria-hidden="true" /><div><b>A community of learners</b><p>The first pilot will start with level-based groups and reporting and moderation tools.</p></div></article>
          </div>
        </div>
      </section>
    </main>
  );
}
