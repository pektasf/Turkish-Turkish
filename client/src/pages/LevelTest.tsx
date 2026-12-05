import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Brain, Check, Clock3, FileText, Headphones, MessageCircle, Mic, PenLine, RotateCcw, Route, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { testDefinitions, type TestDefinition } from "@/data/testBanks";
import { startLogin } from "@/const";
import type { TestQuestion } from "@/data/testQuestions";
import PlacementPilot from "@/features/placement/PlacementPilot";

const canDoByLevel = {
  A1: "Kendin ve yakın çevren hakkında basit ifadeler kullanabilirsin.",
  A2: "Tanıdık ve rutin konularda kısa bilgi alışverişi yapabilirsin.",
  B1: "Tanıdık konularda görüşlerini açıklayıp nedenlerini belirtebilirsin.",
  B2: "Karmaşık metinlerde anlam ilişkilerini ve nüansları takip edebilirsin.",
};

const testIcon: Record<TestDefinition["icon"], LucideIcon> = { route: Route, grammar: Brain, word: BookOpen, reading: FileText, conversation: MessageCircle, listening: Headphones };

function placementResult(score: number): { level: "A1" | "A2" | "B1" | "B2"; title: string; copy: string } {
  if (score <= 5) return { level: "A1", title: "İlk adımlar için hazırsın", copy: "Temel cümleler, günlük kelimeler ve kendini tanıtma pratikleriyle sağlam bir başlangıç yapabilirsin." };
  if (score <= 10) return { level: "A2", title: "Temelin sağlamlaşıyor", copy: "Günlük konuşmaları daha rahat sürdürebilir, geçmiş ve gelecek zaman üzerine çalışarak akıcılığını artırabilirsin." };
  if (score <= 15) return { level: "B1", title: "Akıcı sohbete yaklaştın", copy: "Fikirlerini açıklayabiliyor ve metinleri takip edebiliyorsun. Şimdi nüans, deyim ve daha uzun konuşmalar zamanı." };
  return { level: "B2", title: "İleri Türkçe için güçlü bir zemin", copy: "Karmaşık metinleri ve farklı ifade tonlarını yakalıyorsun. Akademik ve profesyonel Türkçe üzerine ilerleyebilirsin." };
}

function genericResult(score: number, total: number, test: TestDefinition) {
  const percentage = Math.round((score / total) * 100);
  if (percentage >= 80) return { title: `${test.shortTitle} becerin güçlü`, copy: "Bu alandaki temel yapıları güvenle kullanıyorsun. Şimdi daha uzun ve doğal bağlamlarda pratik yaparak akıcılığını artırabilirsin." };
  if (percentage >= 60) return { title: `${test.shortTitle} için iyi bir temel`, copy: "Temel yapıları tanıyorsun; birkaç hedefli tekrar ve gerçek cümle pratiğiyle daha istikrarlı kullanabilirsin." };
  return { title: `${test.shortTitle} için yeni bir rota`, copy: "Sonuç, hangi konulara odaklanman gerektiğini gösteriyor. Kısa dersler ve düzenli tekrarlarla hızlı ilerleyebilirsin." };
}

function placementSection(index: number) {
  if (index < 5) return "Bölüm 1 · Temel kullanım";
  if (index < 10) return "Bölüm 2 · Günlük yaşam ve zamanlar";
  if (index < 15) return "Bölüm 3 · Orta düzey yapı ve okuma";
  return "Bölüm 4 · İleri düzey yapı ve metin";
}

function TestCard({ test, onSelect }: { test: TestDefinition; onSelect: (test: TestDefinition) => void }) {
  const Icon = testIcon[test.icon];
  return <article className={`test-choice-card choice-${test.tone}`}><div className="test-choice-top"><span className="test-choice-icon"><Icon size={21} /></span><span className="test-choice-number">{String(test.questionCount).padStart(2, "0")} soru</span></div><h2>{test.title}</h2><p>{test.description}</p><div className="test-choice-meta"><span><Clock3 size={13} /> {test.duration}</span><span>{test.detail}</span></div><button className="test-choice-button" onClick={() => onSelect(test)}>Teste başla <ArrowRight size={15} /></button></article>;
}

function QuestionCard({ test, question, index, answers, onChoose }: { test: TestDefinition; question: TestQuestion; index: number; answers: Record<string, number>; onChoose: (option: number) => void }) {
  const answerCount = Object.keys(answers).length;
  return <section className="test-card"><div className="test-card-top"><div><span className="test-kicker">{test.id === "placement" && `${placementSection(index)} · `}Soru {index + 1} / {test.questions.length}</span><span className="skill-pill">{question.level} · {question.skill}</span></div><span className="test-time"><Clock3 size={14} /> yaklaşık {test.duration}</span></div><div className="test-progress"><span style={{ width: `${(index / test.questions.length) * 100}%` }} /></div>{test.id === "placement" && <div className="can-do-box"><Sparkles size={15} /><span><b>{question.level} can-do:</b> {canDoByLevel[question.level]}</span></div>}{question.audioUrl && <div className="listening-player"><div><Headphones size={18} /><span>Kaydı dinle</span><small>İstersen iki kez dinleyebilirsin.</small></div><audio controls preload="metadata" src={question.audioUrl}>Ses oynatılamıyor. Metni okuyarak devam edebilirsin.</audio><details className="test-transcript"><summary>Yazılı alternatif</summary><p>{question.transcript ?? "Ses oynatılamıyor. Bu soruyu yazılı metin olmadan da yanıtlayabilirsin."}</p></details></div>}<p className="full-question">{question.question}</p><div className="full-options">{question.options.map((option, optionIndex) => <button className={`full-option ${answers[question.id] === optionIndex ? "chosen" : ""}`} key={option} onClick={() => onChoose(optionIndex)}><span>{String.fromCharCode(65 + optionIndex)}</span>{option}<ArrowRight size={17} /></button>)}</div><div className="test-footnote"><span><Sparkles size={14} /> Tahmin etmek serbest; sonuç bir başlangıç noktası.</span><span>{answerCount} / {test.questions.length} cevaplandı</span></div></section>;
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

  if (pilotMode) return <div className="subpage test-page"><header className="subpage-header test-header"><div className="container test-heading"><p className="eyebrow light"><span className="eyebrow-line" /> Türkçeni farklı yönleriyle keşfet</p><h1>Tek bir sonuç değil,<br /><em>net bir rota.</em></h1><p>A1–B2 pilot v1 · 70 dakika · yanıtlar yalnızca bu tarayıcıda</p></div></header><main className="container test-main"><PlacementPilot onBack={()=>setPilotMode(false)}/></main></div>;

  return <div className="subpage test-page"><header className="subpage-header test-header"><div className="container test-heading"><p className="eyebrow light"><span className="eyebrow-line" /> Türkçeni farklı yönleriyle keşfet</p><h1>Tek bir sonuç değil,<br /><em>net bir rota.</em></h1><p>Genel seviye tespiti ve beceri odaklı Türkçe testleri</p></div></header><main className={`container test-main ${!activeTest ? "test-center-main" : ""}`}>{!activeTest ? <><section className="test-center-intro"><div><p className="eyebrow">Test merkezi</p><h2>Hangi becerini<br /><em>ölçmek istersin?</em></h2></div><p>Genel yönünü 20 soruluk ön değerlendirmeyle keşfet veya tek bir beceriye odaklan. Her test sonunda sana çalışabileceğin net bir sonraki adımı gösteriyoruz.</p></section><section className="test-choice-grid">{testDefinitions.filter(test=>test.id!=="placement").map(test => <TestCard key={test.id} test={test} onSelect={startTest} />)}<article className="test-choice-card choice-navy"><div className="test-choice-top"><span className="test-choice-icon"><Route size={21}/></span><span className="test-choice-number">70 dk</span></div><h2>Genel yerleştirme · A1–B2 pilot v1</h2><p>36 özgün seçmeli madde ve yazma/bağımsız konuşma görevleri. Sabit, pilot içerik; adaptif değildir.</p><div className="test-choice-meta"><span><Clock3 size={13}/> 70 dk</span><span>Yerel kayıt · insan değerlendirmesi yok</span></div><button className="test-choice-button" onClick={()=>setPilotMode(true)}>Pilotu başlat <ArrowRight size={15}/></button></article></section><section className="production-practice"><div><p className="eyebrow">Üretim becerileri</p><h2>Sonucu pratiğe<br /><em>dönüştür.</em></h2><p>Çoktan seçmeli testlerin yanında, seviyene uygun üretim görevleriyle yazma ve konuşma becerilerini de çalıştır.</p></div><div className="production-links"><a href="/yazma"><span><PenLine size={20} /></span><div><b>Yazma atölyesi</b><small>A1-C1 görevler · kelime hedefi · taslak kaydı</small></div><ArrowRight size={16} /></a><a href="/konusma"><span><Mic size={20} /></span><div><b>Konuşma pratiği</b><small>A1-C1 görevler · süreli prova · ses kaydı</small></div><ArrowRight size={16} /></a></div></section><div className="test-center-note"><Sparkles size={18} /><span>Testler öğrenme rotanı planlamak için hazırlanmış ön değerlendirmelerdir; resmî sertifika veya CEFR onayı değildir.</span></div></> : !finished && question ? <><button className="test-back-center" onClick={resetToCenter}><ArrowLeft size={14} /> Tüm testlere dön</button><QuestionCard test={activeTest} question={question} index={index} answers={answers} onChoose={choose} /></> : <section className="result-card"><div className="result-medal"><Check size={27} /></div><p className="eyebrow">{activeTest.shortTitle} tamamlandı</p><h2>{placement ? placement.title : generic?.title}</h2><div className="score-line"><strong>{score} / {activeTest.questions.length}</strong><span>başarı: <b>{Math.round((score / activeTest.questions.length) * 100)}%</b></span></div><p>{placement ? placement.copy : generic?.copy}</p>{placement && <div className="result-breakdown">{["A1", "A2", "B1", "B2"].map(level => <span key={level} className={level === placement.level ? "current" : ""}>{level}<i>{activeTest.questions.filter(q => q.level === level && answers[q.id] === q.answer).length}/{activeTest.questions.filter(q => q.level === level).length}</i></span>)}</div>}{activeTest.id === "placement" && <p className="cefr-disclaimer">Bu sonuç CEFR seviyeleriyle eşleştirilmiş bir başlangıç önerisidir; resmî sertifika veya Council of Europe onayı değildir. Konuşma, dinleme ve yazma için öğretmen değerlendirmesi gerekir.</p>}<div className="result-next-step"><p className="eyebrow">Sıradaki adımın</p><h3>{placement ? (placement.level === "A1" ? "A1 başlangıç patikasını keşfet" : `${placement.level} sonucu için A1 temel patikasını dene`) : `${activeTest.shortTitle} becerini A1 rotasında pekiştir`}</h3><p>Sonucunu görür görmez giriş yapmadan A1 öğrenme alanına geçebilir, ilk dersi deneyebilirsin.</p><div className="result-next-actions"><a className="button button-primary" href="/ogrenme?level=A1">A1 başlangıç dersini dene <ArrowRight size={16} /></a><button className="button button-light" type="button" onClick={() => startLogin("/ogrenme?level=A1")}>Kayıt ol ve ilerlemeni kaydet <ArrowRight size={16} /></button></div></div><form className="result-form" onSubmit={submitResult}><label>Sonucunu e-posta ile gönder <span>(isteğe bağlı)</span><small>Adresin yalnızca bu sonucu göndermek için kullanılır.</small><input type="email" value={contact} onChange={event => setContact(event.target.value)} placeholder="senin@email.com" /></label><button className="button button-primary" type="submit" disabled={!contact || saveAttempt.isPending}>Sonucumu kaydet <ArrowRight size={16} /></button></form>{saveAttempt.isSuccess && <p className="saved-message"><Check size={14} /> Sonucun kaydedildi.</p>}{saveAttempt.isError && <p className="admin-alert" role="alert">Sonuç kaydedilemedi. Bilgilerini kontrol edip daha sonra tekrar dene.</p>}<div className="result-actions"><button className="button button-light" onClick={resetToCenter}>Başka bir test seç <ArrowRight size={16} /></button><button className="restart-button" onClick={() => startTest(activeTest)}><RotateCcw size={14} /> Yeniden çöz</button></div></section>}</main></div>;
}
