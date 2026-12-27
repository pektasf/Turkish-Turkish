import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Brain, Check, Clock3, FileText, Headphones, MessageCircle, Mic, PenLine, RotateCcw, Route, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { testDefinitions, type TestDefinition } from "@/data/testBanks";
import { startLogin } from "@/const";
import type { TestQuestion } from "@/data/testQuestions";
import PlacementPilot from "@/features/placement/PlacementPilot";
import { SAMPLE_LESSON_ROUTE } from "@/features/learning/learningUrl";

const canDoByLevel = {
  A1: "You can use simple phrases about yourself and people close to you.",
  A2: "You can exchange short information about familiar, routine topics.",
  B1: "You can explain your view on familiar topics and give reasons.",
  B2: "You can follow relationships and nuance in more complex texts.",
};

const testIcon: Record<TestDefinition["icon"], LucideIcon> = { route: Route, grammar: Brain, word: BookOpen, reading: FileText, conversation: MessageCircle, listening: Headphones };

function placementResult(score: number): { level: "A1" | "A2" | "B1" | "B2"; title: string; copy: string } {
  if (score <= 5) return { level: "A1", title: "A good place to begin", copy: "Build a steady foundation with useful phrases, everyday vocabulary, and short introductions." };
  if (score <= 10) return { level: "A2", title: "Your foundations are growing", copy: "Practise everyday conversations and work with past and future forms to build confidence." };
  if (score <= 15) return { level: "B1", title: "You’re moving towards longer conversations", copy: "You can explain ideas and follow texts. Next, practise nuance, expressions, and longer exchanges." };
  return { level: "B2", title: "A strong base for advanced Turkish", copy: "You can follow more complex texts and tones. Explore academic and professional Turkish next." };
}

function genericResult(score: number, total: number, test: TestDefinition) {
  const percentage = Math.round((score / total) * 100);
  const names: Record<TestDefinition["id"], string> = { placement: "Level check", grammar: "Grammar", vocabulary: "Vocabulary", reading: "Reading", conversation: "Conversation", listening: "Listening" };
  const name = names[test.id];
  if (percentage >= 80) return { title: `A strong ${name.toLowerCase()} result`, copy: "You use the main patterns in this area confidently. Try them in longer, more natural contexts next." };
  if (percentage >= 60) return { title: `A good foundation in ${name.toLowerCase()}`, copy: "You recognise the main patterns. Focused review and real-sentence practice can make them more consistent." };
  return { title: `A new path for ${name.toLowerCase()}`, copy: "Your result can help you choose what to practise. Short lessons and regular review are a useful next step." };
}

function placementSection(index: number) {
  if (index < 5) return "Part 1 · Everyday basics";
  if (index < 10) return "Part 2 · Daily life and time";
  if (index < 15) return "Part 3 · Intermediate language and reading";
  return "Part 4 · Advanced language and texts";
}

const testCopy: Record<TestDefinition["id"], { title: string; description: string; detail: string }> = {
  placement: { title: "General level check", description: "A 20-question first look at your current direction from A1 to B2.", detail: "4 parts · grammar · reading" },
  grammar: { title: "Grammar check", description: "See how comfortably you use tenses, suffixes, and sentence patterns.", detail: "6 patterns · A1 to B2" },
  vocabulary: { title: "Vocabulary in context", description: "Check word meanings in everyday and more advanced Turkish contexts.", detail: "Meaning · contrast · context" },
  reading: { title: "Reading comprehension", description: "Find main ideas, cause and effect, and meaning relationships in short texts.", detail: "5 texts · A1 to B2" },
  conversation: { title: "Everyday communication", description: "Choose useful greetings, requests, opinions, and formal expressions.", detail: "Everyday and formal contexts" },
  listening: { title: "Listening comprehension", description: "Listen to original Turkish recordings and find details, reasons, and main ideas.", detail: "4 recordings · A1 to B2" },
};
const skillCopy: Record<string, string> = { "Dil bilgisi": "Grammar", "Kelime": "Vocabulary", "Okuma": "Reading", "Kullanım": "Usage", "Dinleme": "Listening", "Konuşma": "Speaking" };

function TestCard({ test, onSelect }: { test: TestDefinition; onSelect: (test: TestDefinition) => void }) {
  const Icon = testIcon[test.icon];
  const copy = testCopy[test.id];
  return <article className={`test-choice-card choice-${test.tone}`}><div className="test-choice-top"><span className="test-choice-icon"><Icon size={21} /></span><span className="test-choice-number">{String(test.questionCount).padStart(2, "0")} questions</span></div><h2>{copy.title}</h2><p>{copy.description}</p><div className="test-choice-meta"><span><Clock3 size={13} /> {test.duration.replace(" dk", " min")}</span><span>{copy.detail}</span></div><button className="test-choice-button" type="button" onClick={() => onSelect(test)}>Start check <ArrowRight size={15} /></button></article>;
}

function QuestionCard({ test, question, index, answers, onChoose }: { test: TestDefinition; question: TestQuestion; index: number; answers: Record<string, number>; onChoose: (option: number) => void }) {
  const answerCount = Object.keys(answers).length;
  return <section className="test-card"><div className="test-card-top"><div><span className="test-kicker">{test.id === "placement" && `${placementSection(index)} · `}Question {index + 1} / {test.questions.length}</span><span className="skill-pill">{question.level} · {skillCopy[question.skill] ?? question.skill}</span></div><span className="test-time"><Clock3 size={14} /> about {test.duration.replace(" dk", " min")}</span></div><div className="test-progress"><span style={{ width: `${(index / test.questions.length) * 100}%` }} /></div>{test.id === "placement" && <div className="can-do-box"><Sparkles size={15} /><span><b>{question.level} can-do:</b> {canDoByLevel[question.level]}</span></div>}{question.audioUrl && <div className="listening-player"><div><Headphones size={18} /><span>Listen to the recording</span><small>You can listen twice if you like.</small></div><audio controls preload="metadata" src={question.audioUrl}>Audio is unavailable. Continue with the written alternative.</audio><details className="test-transcript"><summary>Written transcript</summary><p>{question.transcript ?? "Audio is unavailable. You can answer this question without a written transcript."}</p></details></div>}<p className="full-question">{question.question}</p><div className="full-options">{question.options.map((option, optionIndex) => <button type="button" className={`full-option ${answers[question.id] === optionIndex ? "chosen" : ""}`} key={option} onClick={() => onChoose(optionIndex)}><span>{String.fromCharCode(65 + optionIndex)}</span>{option}<ArrowRight size={17} /></button>)}</div><div className="test-footnote"><span><Sparkles size={14} /> Guessing is okay; this result is only a starting point.</span><span>{answerCount} / {test.questions.length} answered</span></div></section>;
}

export default function LevelTest() {
  const [pilotMode, setPilotMode] = useState(false);
  const [activeTest, setActiveTest] = useState<TestDefinition | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);
  const [contact, setContact] = useState("");
  const saveAttempt = trpc.testAttempts.create.useMutation();
  const question = activeTest?.questions[index];
  const score = useMemo(() => activeTest?.questions.reduce((total, item) => total + (answers[item.id] === item.answer ? 1 : 0), 0) || 0, [activeTest, answers]);
  const placement = activeTest?.id === "placement" ? placementResult(score) : null;
  const generic = activeTest ? genericResult(score, activeTest.questions.length, activeTest) : null;

  const startTest = (test: TestDefinition) => { setActiveTest(test); setIndex(0); setAnswers({}); setFinished(false); setContact(""); saveAttempt.reset(); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const choose = (option: number) => {
    if (!activeTest || !question || answers[question.id] !== undefined) return;
    setAnswers(current => ({ ...current, [question.id]: option }));
    window.setTimeout(() => { if (index === activeTest.questions.length - 1) setFinished(true); else setIndex(current => current + 1); }, 260);
  };
  const resetToCenter = () => { setActiveTest(null); setIndex(0); setAnswers({}); setFinished(false); setContact(""); };
  const submitResult = (event: React.FormEvent) => {
    event.preventDefault();
    if (!contact || !activeTest) return;
    saveAttempt.mutate({ email: contact, testType: activeTest.id, score, totalQuestions: activeTest.questions.length, level: placement?.level ?? "SKILL", answers: Object.entries(answers).map(([questionId, answer]) => ({ questionId, answer })) });
  };

  if (pilotMode) return <div className="subpage test-page"><header className="subpage-header test-header"><div className="container test-heading"><p className="eyebrow light"><span className="eyebrow-line" /> Explore your Turkish from different angles</p><h1>More than a score,<br /><em>a clearer next step.</em></h1><p>A1–B2 pilot · 70 minutes · answers stay in this browser</p></div></header><main className="container test-main"><PlacementPilot onBack={()=>setPilotMode(false)}/></main></div>;

  return <div className="subpage test-page"><header className="subpage-header test-header"><div className="container test-heading"><p className="eyebrow light"><span className="eyebrow-line" /> Explore your Turkish from different angles</p><h1>More than a score,<br /><em>a clearer next step.</em></h1><p>A general level check and focused Turkish skill checks</p></div></header><main className={`container test-main ${!activeTest ? "test-center-main" : ""}`}>{!activeTest ? <><section className="test-center-intro"><div><p className="eyebrow">Practice checks</p><h2>Which skill would you<br /><em>like to explore?</em></h2></div><p>Take a 20-question first look or focus on one skill. Each result suggests a practical next step; it is not a certificate.</p></section><section className="test-choice-grid">{testDefinitions.filter(test=>test.id!=="placement").map(test => <TestCard key={test.id} test={test} onSelect={startTest} />)}<article className="test-choice-card choice-navy"><div className="test-choice-top"><span className="test-choice-icon"><Route size={21}/></span><span className="test-choice-number">70 min</span></div><h2>Extended level check · A1–B2 pilot</h2><p>A fixed pilot with 36 original multiple-choice items and writing or independent speaking tasks. It is not adaptive.</p><div className="test-choice-meta"><span><Clock3 size={13}/> 70 min</span><span>Saved locally · no teacher assessment</span></div><button className="test-choice-button" type="button" onClick={()=>setPilotMode(true)}>Open the pilot <ArrowRight size={15}/></button></article></section><section className="production-practice"><div><p className="eyebrow">Writing and speaking</p><h2>Turn your result into<br /><em>practice.</em></h2><p>Alongside multiple-choice checks, practise writing and speaking with level-based prompts.</p></div><div className="production-links"><a href="/yazma"><span><PenLine size={20} /></span><div><b>Writing practice</b><small>A1–C1 prompts · word targets · local draft</small></div><ArrowRight size={16} /></a><a href="/konusma"><span><Mic size={20} /></span><div><b>Speaking practice</b><small>A1–C1 prompts · timed practice · local recording</small></div><ArrowRight size={16} /></a></div></section><div className="test-center-note"><Sparkles size={18} /><span>These checks help you plan your learning. They are not an official certificate or CEFR endorsement.</span></div></> : !finished && question ? <><button className="test-back-center" onClick={resetToCenter}><ArrowLeft size={14} /> Back to all checks</button><QuestionCard test={activeTest} question={question} index={index} answers={answers} onChoose={choose} /></> : <section className="result-card"><div className="result-medal"><Check size={27} /></div><p className="eyebrow">{testCopy[activeTest.id].title} complete</p><h2>{placement ? placement.title : generic?.title}</h2><div className="score-line"><strong>{score} / {activeTest.questions.length}</strong><span>score: <b>{Math.round((score / activeTest.questions.length) * 100)}%</b></span></div><p>{placement ? placement.copy : generic?.copy}</p>{placement && <div className="result-breakdown">{["A1", "A2", "B1", "B2"].map(level => <span key={level} className={level === placement.level ? "current" : ""}>{level}<i>{activeTest.questions.filter(q => q.level === level && answers[q.id] === q.answer).length}/{activeTest.questions.filter(q => q.level === level).length}</i></span>)}</div>}{activeTest.id === "placement" && <p className="cefr-disclaimer">This is a starting suggestion aligned to CEFR levels, not an official certificate or Council of Europe endorsement. Speaking, listening, and writing require teacher assessment.</p>}<div className="result-next-step"><p className="eyebrow">Your suggested next step</p><h3>{placement ? (placement.level === "A1" ? "Explore the A1 starting path" : `Try the A1 foundation path after your ${placement.level} result`) : `Build your ${testCopy[activeTest.id].title.toLowerCase()} skill in the A1 path`}</h3><p>You can try the first A1 lesson without signing in. Create an account later if you want your progress saved.</p><div className="result-next-actions"><a className="button button-primary" href={SAMPLE_LESSON_ROUTE}>Try the A1 sample lesson <ArrowRight size={16} /></a><button className="button button-light" type="button" onClick={() => startLogin(SAMPLE_LESSON_ROUTE)}>Sign in to save progress <ArrowRight size={16} /></button></div></div><form className="result-form" onSubmit={submitResult}><label>Email my result <span>(optional)</span><small>Your address is used only to save this result.</small><input type="email" value={contact} onChange={event => setContact(event.target.value)} placeholder="you@example.com" /></label><button className="button button-primary" type="submit" disabled={!contact || saveAttempt.isPending}>Save my result <ArrowRight size={16} /></button></form>{saveAttempt.isSuccess && <p className="saved-message"><Check size={14} /> Your result was saved.</p>}{saveAttempt.isError && <p className="admin-alert" role="alert">We couldn’t save your result. Check your details and try again.</p>}<div className="result-actions"><button className="button button-light" onClick={resetToCenter}>Choose another check <ArrowRight size={16} /></button><button className="restart-button" onClick={() => startTest(activeTest)}><RotateCcw size={14} /> Try again</button></div></section>}</main></div>;
}
