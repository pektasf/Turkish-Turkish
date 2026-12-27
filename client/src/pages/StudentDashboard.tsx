import { ArrowRight, BookOpen, CheckCircle2, Clock3, FileText, LogOut, MessageCircle, PenLine, Route, UserRound } from "lucide-react";
import { useAuth } from "../_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { curriculum, curriculumEnglish } from "@/data/curriculum";
import { lessons } from "@/data/lessonContent";
import { a1Units } from "@/data/a1Curriculum";
import { readLocalLearningProgress } from "@/features/learning/localProgress";

const testNames: Record<string, string> = { placement: "General level check", grammar: "Grammar", vocabulary: "Vocabulary", reading: "Reading", conversation: "Communication", listening: "Listening" };
const levelOrder = ["A1", "A2", "B1", "B2", "C1"] as const;
const skillNames = ["Grammar", "Speaking", "Reading", "Listening"] as const;
const skillTypes: Record<(typeof skillNames)[number], string> = { Grammar: "Dil bilgisi", Speaking: "Konuşma", Reading: "Okuma", Listening: "Dinleme" };

function routeRecommendation(attempts: Array<{ testType: string; level: string; score: number; totalQuestions: number }>) {
  const placement = attempts.find((attempt) => attempt.testType === "placement");
  if (!placement) return { level: "A1", title: "Find your starting point", copy: "Take the short level check to get a suggested first step. You can also start the A1 sample lesson now." };
  const percentage = Math.round((placement.score / placement.totalQuestions) * 100);
  const currentIndex = Math.max(0, levelOrder.indexOf(placement.level as (typeof levelOrder)[number]));
  const target = percentage >= 80 ? levelOrder[Math.min(currentIndex + 1, levelOrder.length - 1)] : levelOrder[currentIndex];
  if (percentage < 60) return { level: target, title: `Strengthen your ${target} foundations`, copy: "Build confidence with everyday vocabulary, short listening activities, and useful sentence patterns." };
  if (percentage < 80) return { level: target, title: `Bring your ${target} skills together`, copy: "Connect grammar and vocabulary with reading, listening, and practical conversation." };
  return { level: target, title: `Get ready for ${target}`, copy: "Try longer texts, natural listening, and speaking or writing tasks as your next step." };
}

export default function StudentDashboard() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const attempts = trpc.testAttempts.mine.useQuery(undefined, { enabled: isAuthenticated, retry: false });
  const progress = trpc.lessonProgress.mine.useQuery(undefined, { enabled: isAuthenticated, retry: false });
  if (loading) return <div className="dashboard-loading" role="status">Preparing your learning space…</div>;
  if (!isAuthenticated) return <div className="dashboard-loading"><p>Sign in to open your learning dashboard.</p><a className="button button-primary" href="/">Back to the home page <ArrowRight size={16} /></a></div>;

  const recentAttempts = attempts.data?.slice(0, 5) ?? [];
  const recommendation = routeRecommendation(attempts.data ?? []);
  const completedLessonIds = new Set((progress.data ?? []).map((item) => item.lessonId));
  const isUnitComplete = (unit: (typeof a1Units)[number]) => completedLessonIds.has(unit.id) || unit.lessonIds.some((id) => completedLessonIds.has(id));
  const completedLessons = a1Units.filter(isUnitComplete).length;
  const completionPercent = Math.round((completedLessons / a1Units.length) * 100);
  const localProgress = readLocalLearningProgress();
  const lastVisitedUnit = localProgress.lastLessonId ? a1Units.find((unit) => unit.id === localProgress.lastLessonId || unit.lessonIds.includes(localProgress.lastLessonId!)) : undefined;
  const resumeUnit = (lastVisitedUnit && !isUnitComplete(lastVisitedUnit) ? lastVisitedUnit : undefined) ?? a1Units.find((unit) => !isUnitComplete(unit)) ?? a1Units[a1Units.length - 1];
  const resumeLessonId = resumeUnit.lessonIds[0] ?? resumeUnit.id;
  const repeatLessons = lessons.filter((lesson) => completedLessonIds.has(lesson.id)).slice(0, 3);
  const skillSummary = skillNames.map((skill) => {
    const lessonType = skillTypes[skill];
    return { skill, total: lessons.filter((lesson) => lesson.type === lessonType).length, completed: lessons.filter((lesson) => lesson.type === lessonType && completedLessonIds.has(lesson.id)).length };
  });

  return <div className="dashboard-shell">
    <header className="dashboard-header"><div className="container dashboard-nav"><a className="brand" href="/" aria-label="Turkish Akademi home"><span className="brand-mark">ü</span><span className="brand-name">Türkçe <b>Akademi</b></span></a><nav aria-label="Student navigation"><a href="/ogrenme">Learn</a><a href="/uyelik">Membership</a><a href="/topluluk">Community</a><a href="/profil">Profile</a></nav><div className="dashboard-user"><span className="user-avatar"><UserRound size={16} /></span><span>{user?.name || user?.email || "Learner"}</span><button onClick={() => logout()} aria-label="Sign out"><LogOut size={16} /></button></div></div></header>
    <main className="container dashboard-main">
      <div className="dashboard-welcome"><div><p className="eyebrow">Your learning space</p><h1>A small step in<br /><em>Turkish today.</em></h1><p>Pick up where you left off, revisit a phrase, or choose your next practice.</p></div><div className="progress-ring"><strong>{completionPercent}%</strong><span>of the A1 path</span></div></div>
      {progress.isError && <p className="learning-status learning-status-error" role="alert">We couldn’t load saved progress. Your learning path is still available; try refreshing later.</p>}
      <section className="dashboard-grid" aria-label="Learning overview">
        <article className="dash-card dash-progress"><div className="dash-card-head"><span>Your learning path</span><a href="/ogrenme">Open lessons <ArrowRight size={14} /></a></div><h2>{completedLessons ? "Keep your rhythm" : "Start your first lesson"}</h2><p>{completedLessons} of {a1Units.length} units complete</p><div className="dash-progress-bar"><span style={{ width: `${completionPercent}%` }} /></div><a className="dash-next" href={`/ogrenme?level=A1&unit=${resumeUnit.id}&lesson=${resumeLessonId}`}><CheckCircle2 size={18} /><div><b>Continue: Unit {resumeUnit.number} · {resumeUnit.title}</b><small>{resumeUnit.target}</small></div><ArrowRight size={17} /></a></article>
        <article className="dash-card dash-stat"><Clock3 size={20} /><strong>{completedLessons}</strong><span>units completed</span><small>12-unit A1 path</small></article>
        <article className="dash-card dash-stat dash-production"><PenLine size={20} /><strong>2</strong><span>ways to practise</span><small><a href="/yazma">Writing</a> · <a href="/konusma">Speaking</a></small></article>
      </section>
      <section className="dashboard-recommendation"><Route size={22} /><div><p className="eyebrow">A suggested next step</p><h2>{recommendation.title}</h2><p>{recommendation.copy}</p></div><a className="button button-primary" href={`/ogrenme?level=${recommendation.level}`}>Explore {recommendation.level} <ArrowRight size={15} /></a></section>
      <section className="dashboard-insights"><div className="dash-section-title"><div><p className="eyebrow">Skill snapshot</p><h2>How are your skills progressing?</h2></div></div><div className="skill-summary-grid">{skillSummary.map((item) => <div className="skill-summary" key={item.skill}><span>{item.skill}</span><strong>{item.completed}/{item.total}</strong><div><i style={{ width: `${item.total ? (item.completed / item.total) * 100 : 0}%` }} /></div></div>)}</div><div className="repeat-panel"><div><p className="eyebrow">Review list</p><h3>Bring familiar phrases back</h3><p>Reopen completed lessons for a quick review.</p></div>{repeatLessons.length === 0 ? <a href="/ogrenme">Choose your first lesson <ArrowRight size={14} /></a> : <div className="repeat-links">{repeatLessons.map((lesson) => <a href={`/ogrenme?lesson=${lesson.id}`} key={lesson.id}><span>{lesson.level}</span>{lesson.title}<ArrowRight size={14} /></a>)}</div>}</div></section>
      <section className="dashboard-history"><div className="dash-section-title"><div><p className="eyebrow">Your assessment history</p><h2>Recent results</h2></div><a href="/seviye-testi">Take a level check <ArrowRight size={15} /></a></div>{attempts.isLoading ? <p className="history-empty" role="status">Loading your results…</p> : recentAttempts.length === 0 ? <div className="history-empty"><FileText size={18} /><span>No test results are linked to your account yet. Try a short check to get a suggested starting point.</span><a href="/seviye-testi">Open the level check <ArrowRight size={14} /></a></div> : <div className="history-list">{recentAttempts.map((attempt) => <div className="history-row" key={attempt.id}><span className="history-icon"><FileText size={15} /></span><div><b>{testNames[attempt.testType] || "Turkish practice check"}</b><small>{attempt.level === "SKILL" ? "Skill result" : `${attempt.level} suggestion`} · {new Date(attempt.createdAt).toLocaleDateString("en-US")}</small></div><strong>{attempt.score}/{attempt.totalQuestions}<small>{Math.round((attempt.score / attempt.totalQuestions) * 100)}%</small></strong></div>)}</div>}</section>
      <section className="dashboard-courses"><div className="dash-section-title"><div><p className="eyebrow">Learning paths</p><h2>What would you like to practise?</h2></div><a href="/mufredat">Explore the curriculum <ArrowRight size={15} /></a></div><div className="dash-levels">{curriculum.slice(0, 3).map((item) => { const copy = curriculumEnglish[item.level]; return <a className={`dash-level dash-level-${item.color}`} href="/ogrenme" key={item.level}><span>{item.level}</span><div><b>{copy.title}</b><small>{copy.modules.length} modules · conversation + reading</small></div><ArrowRight size={16} /></a>; })}</div></section>
      <section className="dashboard-callout"><BookOpen size={20} /><div><b>Want a teacher’s help with your next step?</b><p>Tell us your level and what you want to practise. We’ll reply with options; this is not a booking.</p></div><a className="button button-primary" href="/#apply">Ask about lessons <ArrowRight size={15} /></a></section>
      <section className="dashboard-callout dashboard-writing-callout"><MessageCircle size={20} /><div><b>Practise with other learners.</b><p>See how level-based speaking clubs and community access are planned.</p></div><a className="button button-light" href="/topluluk">Explore community <ArrowRight size={15} /></a></section>
      <section className="dashboard-callout dashboard-writing-callout"><PenLine size={20} /><div><b>Try a short writing task.</b><p>Write in Turkish and review your own text with a clear checklist.</p></div><a className="button button-light" href="/yazma">Open writing practice <ArrowRight size={15} /></a></section>
    </main>
  </div>;
}
