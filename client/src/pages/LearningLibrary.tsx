import { useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, ArrowRight, BookOpen, Check, CheckCircle2, ChevronRight, Clock3, Headphones, Lightbulb, Lock, LockKeyhole, MessageCircle, Pause, PlayCircle, RotateCcw, Sparkles, Square, Volume2 } from "lucide-react";
import { lessonLevels, lessons, type Lesson } from "@/data/lessonContent";
import { a1UnitById, a1UnitMaterials, a1UnitReadingChecks, a1UnitWritingCriteria, a1Units } from "@/data/a1Curriculum";
import { a1UnitEnglish } from "@/data/a1UnitEnglish";
import { getA1LessonDesign, a1LessonDesigns } from "@/data/a1LessonDesigns";
import { trpc } from "@/lib/trpc";
import { startLogin } from "@/const";
import { getNextAvailableLesson, getUnitTaskLesson } from "../features/learning/learningNavigation";
import { clearLegacyGuestSample, hasLegacyGuestSample, useGuestTransfer } from "@/features/learning/guestTransfer";
import { parseLearningRoute, serializeLearningRoute } from "../features/learning/learningUrl";
import { useAuth } from "../_core/hooks/useAuth";
import { readLocalLearningProgress, writeVisitedLesson } from "../features/learning/localProgress";

const typeIcon = { "Konuşma": MessageCircle, "Dil bilgisi": BookOpen, "Okuma": Lightbulb, "Dinleme": Headphones, "Ünite görevi": Sparkles };
const normalizeTurkish = (value: string) => value.toLocaleLowerCase("tr-TR").replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
const keywordMatches = (sentence: string, keyword: string) => {
  const text = normalizeTurkish(sentence);
  const term = normalizeTurkish(keyword);
  if (term.includes(".")) return text.includes(term);
  if (term.includes(" ")) return text.includes(term);
  const tokens = text.split(/[^a-zçğıöşü0-9']+/).filter(Boolean);
  return tokens.some((token) => term.length >= 4 ? token.startsWith(term) : token === term);
};
const groupMatchesSentence = (sentence: string, group: string[]) => group.some((keyword) => keywordMatches(sentence, keyword));

function LessonCard({ lesson, completed, locked, onOpen }: { lesson: Lesson; completed: boolean; locked?: boolean; onOpen: (lesson: Lesson) => void }) {
  const Icon = typeIcon[lesson.type];
  const translated = a1UnitEnglish[lesson.id] ?? (lesson.id === "a1-tanisma" ? a1UnitEnglish["a1-1"] : undefined);
  const typeLabels: Record<string, string> = { "Konuşma": "Speaking", "Dil bilgisi": "Grammar", "Okuma": "Reading", "Dinleme": "Listening", "Ünite görevi": "Unit task" };
  const title = translated?.title ?? lesson.title;
  return <article className={`lesson-card ${locked ? "lesson-card-locked" : ""}`} aria-disabled={locked}><div className="lesson-card-top"><span className={`lesson-level lesson-${lesson.level.toLowerCase()}`}>{lesson.level}</span><span className="lesson-type"><Icon size={14} /> {typeLabels[lesson.type] ?? lesson.type}</span></div><h1 tabIndex={-1}>{title}</h1><p>{translated?.target ?? lesson.summary}</p><div className="lesson-meta"><span><Clock3 size={14} /> {lesson.duration.replace(" dk", " min")}</span><span>{lesson.vocabulary.length} Turkish words</span></div><button className="lesson-open" disabled={locked} onClick={() => { if (!locked) onOpen(lesson); }} aria-disabled={locked} aria-label={locked ? `${title} is locked. Complete the earlier A1 steps first.` : `${completed ? "Review" : "Start"} ${title}`}>{locked ? <><Lock size={15} /> Complete the earlier step</> : completed ? <><CheckCircle2 size={15} /> Completed</> : <>Start lesson <ArrowRight size={15} /></>}</button></article>;
}

function A1StarterLesson({ completed, guestCompleted, isAuthenticated, onComplete, onNext, onSaveProgress, onClose }: { completed: boolean; guestCompleted: boolean; isAuthenticated: boolean; onComplete: () => void; onNext: () => void; onSaveProgress: () => void; onClose: () => void }) {
  const [answer, setAnswer] = useState<string | null>(null);
  const [fill, setFill] = useState("");
  const [finalSubmitted, setFinalSubmitted] = useState(false);
  const [finalAnswer, setFinalAnswer] = useState<string | null>(null);
  const [roleRound, setRoleRound] = useState(0);
  const [roleChoice, setRoleChoice] = useState<string | null>(null);
  const [roleAnswers, setRoleAnswers] = useState<string[]>([]);
  const [roleFeedback, setRoleFeedback] = useState("");
  const [canDoChecked, setCanDoChecked] = useState(false);
  const [productionChecked, setProductionChecked] = useState(false);
  const roleAdvanceTimer = useRef<number | null>(null);
  const [writing, setWriting] = useState("");
  const [speechStatus, setSpeechStatus] = useState<"idle" | "speaking" | "paused" | "unsupported">("idle");
  const lessonCompleted = completed || guestCompleted;
  const needsFreshCheck = !isAuthenticated && hasLegacyGuestSample();
  const dialogueText = "Deniz: Merhaba! Lina: Merhaba, ben Lina. Senin adın ne? Deniz: Ben Deniz. Memnun oldum. Lina: Ben de memnun oldum.";
  const speakDialogue = () => {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) { setSpeechStatus("unsupported"); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(dialogueText);
    utterance.lang = "tr-TR";
    utterance.rate = 0.82;
    utterance.onstart = () => setSpeechStatus("speaking");
    utterance.onend = () => setSpeechStatus("idle");
    utterance.onerror = () => setSpeechStatus("idle");
    window.speechSynthesis.speak(utterance);
  };
  const pauseDialogue = () => { if (window.speechSynthesis.speaking) { window.speechSynthesis.pause(); setSpeechStatus("paused"); } };
  const resumeDialogue = () => { if (window.speechSynthesis.paused) { window.speechSynthesis.resume(); setSpeechStatus("speaking"); } };
  const stopDialogue = () => { window.speechSynthesis.cancel(); setSpeechStatus("idle"); };
  useEffect(() => () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); if (roleAdvanceTimer.current !== null) window.clearTimeout(roleAdvanceTimer.current); }, []);
  const rawWritingLines = writing.split("\n");
  const writingLines = rawWritingLines.map((line) => line.trim());
  const normalizedWriting = writing.toLocaleLowerCase("tr-TR");
  const [firstWritingLine, secondWritingLine, thirdWritingLine] = writingLines;
  const writingIsValid = rawWritingLines.length === 3 && writingLines.every(Boolean) && /\b(?:benim adım|ben)\s+[a-zçğıöşü]{2,}/.test(firstWritingLine?.toLocaleLowerCase("tr-TR") ?? "") && (/(?:[a-zçğıöşü]{2,}\s+)*[a-zçğıöşü]{2,}[’']?(?:dan|den|tan|ten)\s+geliyorum/.test(secondWritingLine?.toLocaleLowerCase("tr-TR") ?? "") || /[a-zçğıöşü]{3,}(?:lıyım|liyim|luyum|lüyüm|da yaşıyorum|de yaşıyorum)/.test(secondWritingLine?.toLocaleLowerCase("tr-TR") ?? "")) && /(?:memnun\s+oldum|tanıştığımıza?\s+memnun)/.test(thirdWritingLine?.toLocaleLowerCase("tr-TR") ?? "");
  const roleSteps = [
    { prompt: "You meet someone new. You are Lina. What do you say?", options: ["Merhaba, ben Lina.", "İyi geceler.", "Hoşça kal."], correct: "Merhaba, ben Lina." },
    { prompt: "The other person says, ‘I’m Deniz. Nice to meet you.’ What do you say?", options: ["Ben de memnun oldum.", "Ben Berlin’den geliyorum.", "Günaydın."], correct: "Ben de memnun oldum." },
    { prompt: "Lina is leaving and Deniz is staying. What does Lina say?", options: ["Hoşça kal.", "Benim adım Lina.", "Günaydın."], correct: "Hoşça kal." },
  ];
  const roleStep = roleSteps[roleRound];
  const roleHint = roleRound === 0 ? "Think of a greeting used when meeting someone for the first time." : roleRound === 1 ? "Reply politely when someone tells you their name." : "Lina is leaving. Choose a phrase used to say goodbye.";
  const chooseRole = (option: string) => {
    setRoleChoice(option);
    if (option === roleStep.correct) {
      setRoleAnswers(current => [...current.slice(0, roleRound), option]);
      setRoleFeedback(roleRound === roleSteps.length - 1 ? "Great! You completed all three rounds." : "That’s right. Let’s continue the conversation in the next round.");
      if (roleRound < roleSteps.length - 1) {
        if (roleAdvanceTimer.current !== null) window.clearTimeout(roleAdvanceTimer.current);
        roleAdvanceTimer.current = window.setTimeout(() => { setRoleRound((current) => current + 1); setRoleChoice(null); setRoleFeedback(""); roleAdvanceTimer.current = null; }, 500);
      }
    } else {
      setRoleFeedback(`Hint: ${roleHint}`);
    }
  };
  const updateWriting = (value: string) => setWriting(value.split("\n").slice(0, 3).join("\n").slice(0, 160));
  const score = (answer === "Merhaba" ? 1 : 0) + (fill.trim().toLowerCase() === "merhaba" ? 1 : 0) + (finalSubmitted && finalAnswer === "Merhaba" ? 1 : 0);
  return <main className="lesson-page"><div className="a1-lesson-player"><button className="lesson-close" onClick={onClose} aria-label="Close lesson">Close <span>×</span></button><div className="a1-lesson-header"><div><span className="lesson-level lesson-a1">A1 · LEVEL 1</span><h1 tabIndex={-1}>Your first Turkish phrases</h1><p>The alphabet, Turkish sounds, and your first greetings</p><p className="a1-audio-note">English guidance · Turkish examples and speaking practice</p></div><div className="a1-lesson-progress"><strong>{completed ? "Complete" : `${score}/3`}</strong><small>lesson points</small></div></div><div className="a1-lesson-goals"><b>By the end of this lesson, you can</b><span>recognize sounds specific to Turkish</span><span>say hello, good morning, and goodbye</span><span>say your name in a short sentence</span><small><Clock3 size={13} /> Estimated time: 20 minutes</small></div><div className="lesson-stepbar a1-stepbar" aria-label="Lesson sections"><span className="is-current">01 <small>Learn</small></span><span>02 <small>Listen</small></span><span>03 <small>Dialogue</small></span><span>04 <small>Practise</small></span><span>05 <small>Create</small></span><span>06 <small>Review</small></span><span>07 <small>Quick check</small></span></div><section className="a1-lesson-section"><p className="eyebrow">1 · Quick introduction</p><h3>Turkish words are usually pronounced as they are written.</h3><p>The Turkish alphabet has 29 letters. <b>ç, ş, ğ, ı, ö, ü</b> harfleri Türkçeye özgü sesleri fark etmemize yardım eder. İlk iletişimde kısa ve nazik kalıplar kullanırız.</p><div className="a1-sound-cards"><div><b>ş</b><span>şimdi</span></div><div><b>ç</b><span>çay</span></div><div><b>ı</b><span>ısırmak</span></div><div><b>ü</b><span>üzüm</span></div></div></section><section className="a1-lesson-section"><p className="eyebrow">2 · Look, listen, repeat</p><h3>Your first greetings</h3><div className="a1-speech-controls" aria-label="Dialogue audio controls"><button className="a1-repeat-button" onClick={speakDialogue}><Volume2 size={16} /> {speechStatus === "speaking" ? "Playing…" : "Play dialogue"}</button>{speechStatus === "speaking" && <button className="a1-speech-control" onClick={pauseDialogue} aria-label="Pause dialogue"><Pause size={15} /> Pause</button>}{speechStatus === "paused" && <button className="a1-speech-control" onClick={resumeDialogue} aria-label="Resume dialogue"><PlayCircle size={15} /> Resume</button>}{speechStatus !== "idle" && speechStatus !== "unsupported" && <button className="a1-speech-control" onClick={stopDialogue} aria-label="Stop dialogue"><Square size={14} /> Stop</button>}<button className="a1-speech-control" onClick={() => setAnswer("repeated")}><Headphones size={15} /> I repeated it</button></div>{speechStatus === "unsupported" && <p className="a1-audio-note" role="status">Your browser does not support text-to-speech. Read the transcript below and continue with the written activities.</p>}<details className="a1-transcript" open><summary>Transcript</summary><div className="a1-dialogue" aria-label="Greeting dialogue transcript"><span><b>Deniz:</b> Merhaba!</span><span><b>Lina:</b> Merhaba, ben Lina. Senin adın ne?</span><span><b>Deniz:</b> Ben Deniz. Memnun oldum.</span><span><b>Lina:</b> Ben de memnun oldum.</span></div></details></section><section className="a1-lesson-section"><p className="eyebrow">3 · Guided dialogue</p><h3>Complete a three-round introduction</h3><p className="a1-role-prompt">{roleStep.prompt}</p><div className="a1-choice-grid">{roleStep.options.map(option => <button className={roleChoice === option ? (option === roleStep.correct ? "chosen" : "wrong") : ""} key={option} onClick={() => chooseRole(option)}>{option}</button>)}</div><p className="a1-feedback" role="status">Tur {roleRound + 1}/3 · {roleFeedback || "Choose a reply. If it is not right, use the hint and try again."}</p></section><section className="a1-lesson-section"><p className="eyebrow">4 · Match the meaning</p><h3>Which phrase would you use when meeting someone?</h3><div className="a1-choice-grid">{["Merhaba", "Hoşça kal", "Günaydın"].map(item => <button className={answer === item ? (item === "Merhaba" ? "chosen" : "wrong") : ""} key={item} onClick={() => setAnswer(item)}>{item}<small>{item === "Merhaba" ? "meeting someone" : item === "Hoşça kal" ? "saying goodbye" : "in the morning"}</small></button>)}</div><p className={`a1-feedback ${answer === "Merhaba" ? "is-correct" : ""}`} role="status">{answer ? (answer === "Merhaba" ? "That’s right: say “Merhaba” when you meet someone." : "Hint: “Hoşça kal” means goodbye, and “Günaydın” means good morning. Choose the general greeting for meeting someone.") : "Choose a phrase to see feedback."}</p></section><section className="a1-lesson-section"><p className="eyebrow">5 · Fill in the blank</p><h3>“_____, ben Ada.”</h3><input className="a1-fill-input" value={fill} onChange={event => setFill(event.target.value)} placeholder="Type a greeting" aria-label="Fill-in-the-blank answer" /><p className={`a1-feedback ${fill && fill.trim().toLowerCase() === "merhaba" ? "is-correct" : ""}`} role="status">{fill ? (fill.trim().toLowerCase() === "merhaba" ? "Doğru: Merhaba, ben Ada." : "Hint: Think of the general greeting used when meeting someone.") : "Your answer is checked as you type."}</p></section><section className="a1-lesson-section"><p className="eyebrow">6 · Speak and write</p><h3>Introduce yourself in three short sentences</h3><div className="a1-production-prompts"><span>1. Merhaba, ben …</span><span>2. …’dan/’den geliyorum. (Örnek: İspanya’dan geliyorum.)</span><span>3. Memnun oldum.</span></div><textarea className="a1-writing-input" rows={3} maxLength={160} value={writing} onChange={event => updateWriting(event.target.value)} placeholder="Write each sentence on a new line…" aria-label="Introduction sentences" /><small>{writing.length}/160 karakter</small><p className={`a1-feedback ${writingIsValid ? "is-correct" : ""}`} role="status">{writingIsValid ? "Ready: you have three introduction sentences." : "Write three short sentences: I am…, I come from…, and nice to meet you."}</p></section><section className="a1-lesson-section a1-cando-section"><p className="eyebrow">7 · I can do this</p><h3>Check your progress</h3><label><input type="checkbox" checked={productionChecked} onChange={event => setProductionChecked(event.target.checked)} /> I completed the speaking prompt or its written alternative.</label><label><input type="checkbox" checked={canDoChecked} onChange={event => setCanDoChecked(event.target.checked)} /> I can greet someone, say my name and where I am from, and say “Memnun oldum.”</label><p className="a1-feedback" role="status">{canDoChecked ? "Great. Repeat this goal to make it stick." : "Check the box when you are ready. Use the button below to repeat the role-play."}</p><button className="button button-light" type="button" onClick={() => { if (roleAdvanceTimer.current !== null) window.clearTimeout(roleAdvanceTimer.current); roleAdvanceTimer.current = null; setRoleRound(0); setRoleChoice(null); setRoleFeedback(""); }}>Repeat the three-round introduction</button></section><section className="a1-final-test"><div><p className="eyebrow light">Quick check</p><h3>Someone says “Merhaba!” Which reply fits best?</h3><p className="a1-final-note">Choose an answer to see feedback.</p></div><div className="a1-final-options">{["Merhaba", "Hoşça kal", "İyi geceler"].map(option => <button className={finalAnswer === option ? "chosen" : ""} key={option} onClick={() => { setFinalAnswer(option); setFinalSubmitted(false); }}>{option}</button>)}</div><button className="button button-light" disabled={!finalAnswer} onClick={() => setFinalSubmitted(true)}>Check answer <Check size={15} /></button>{finalSubmitted && <p className={`a1-final-feedback ${finalAnswer === "Merhaba" ? "is-correct" : ""}`} role="alert">{finalAnswer === "Merhaba" ? "Great! “Merhaba” is a suitable reply to a greeting." : "The best answer here is “Merhaba”. “Hoşça kal” is used when leaving; “İyi geceler” is used to say good night."}</p>}</section><div className="a1-lesson-complete"><div><b>{lessonCompleted ? (isAuthenticated ? "Lesson complete." : "Sample lesson complete.") : "Ready to complete the lesson?"}</b><span>{lessonCompleted ? (isAuthenticated ? "Review the lesson or continue to the next one." : "Sign in to save your progress and continue to the level check.") : "Complete the quick check, three-round dialogue, and three-sentence writing task. Then tick both “I can do this” boxes to finish."}</span></div>{lessonCompleted && !isAuthenticated ? <button className="button button-primary" onClick={onSaveProgress}>Save my progress <ArrowRight size={15} /></button> : <button className="button button-primary" onClick={() => { if (lessonCompleted) onNext(); else onComplete(); }} disabled={(!finalSubmitted || finalAnswer !== "Merhaba" || !writingIsValid || roleRound !== roleSteps.length - 1 || !productionChecked || !canDoChecked) && !lessonCompleted}>{lessonCompleted ? "Next lesson" : "Complete lesson"} <ArrowRight size={15} /></button>}</div></div></main>;
}

function A1UnitTaskLesson({ unit, material, completed, onComplete, onNext, onClose }: { unit: typeof a1Units[number]; material: typeof a1UnitMaterials[string]; completed: boolean; onComplete: () => void; onNext?: () => void; onClose: () => void }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [writing, setWriting] = useState("");
  const [canDoChecked, setCanDoChecked] = useState(false);
  const [productionChecked, setProductionChecked] = useState(false);
  const [listening, setListening] = useState<"idle" | "speaking" | "unsupported">("idle");
  const [qaAnswers, setQaAnswers] = useState<Record<number, string>>({});
  const speakUnitTarget = () => {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) { setListening("unsupported"); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(material.listeningText);
    utterance.lang = "tr-TR"; utterance.rate = 0.82;
    utterance.onstart = () => setListening("speaking"); utterance.onend = () => setListening("idle"); utterance.onerror = () => setListening("idle");
    window.speechSynthesis.speak(utterance);
  };
  useEffect(() => () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); }, []);
  const writingSentences = writing.split(/[\n.!?]+/).map((part) => part.trim()).filter(Boolean);
  const writingCriteria = a1UnitWritingCriteria[unit.id];
  const writingCoverage = writingCriteria.groups.reduce<{ matches: number; usedSentences: number[] }>((coverage, group) => {
    const sentenceIndex = writingSentences.findIndex((sentence, index) => groupMatchesSentence(sentence, group) && (!writingCriteria.requireDistinctGroupSentences || !coverage.usedSentences.includes(index)));
    if (sentenceIndex < 0) return coverage;
    return { matches: coverage.matches + 1, usedSentences: [...coverage.usedSentences, sentenceIndex] };
  }, { matches: 0, usedSentences: [] });
  const writingMatches = writingCoverage.matches;
  const validWriting = writing.trim().length >= writingCriteria.minimumLength && writingMatches >= writingCriteria.minimumGroups && writingSentences.length >= (writingCriteria.minimumSentences ?? 1);
  const validTask = submitted && selected === a1UnitReadingChecks[unit.id].answer && validWriting && canDoChecked && productionChecked;
  const qa = [{q:"Hangi şehirde yaşıyorsun?", a:"…’da / …’de yaşıyorum.", hint:"Ankara’da yaşıyorum."},{q:"Hangi dili biliyorsun?",a:"… biliyorum.",hint:"Türkçe biliyorum."},{q:"Bu kişi Türk mü?",a:"Evet, Türk. / Hayır, Türk değil.",hint:"değil, olumsuzluk bildirir."}];
  const words = [{term:"şehir", meaning:"city", example:"Ankara’da yaşıyorum."},{term:"dil",meaning:"language",example:"Türkçe ve İngilizce biliyorum."},{term:"yaşamak",meaning:"to live",example:"Berlin’de yaşıyorum."},{term:"bilmek",meaning:"to know",example:"Biraz Türkçe biliyorum."},{term:"değil",meaning:"not (for nominal sentences)",example:"Ben öğretmen değilim."},{term:"nerede?",meaning:"where?",example:"Nerede yaşıyorsun?"},{term:"hangi?",meaning:"which / what?",example:"Hangi dili biliyorsun?"},{term:"ne?",meaning:"what?",example:"Bu ne?"}];
  return <main className="lesson-page lesson-page-a1"><div className="lesson-player a1-unit-task-player"><button className="lesson-close" onClick={onClose} aria-label="Dersi kapat">Rotaya dön <span>×</span></button><header className="lesson-masthead"><div><span className="lesson-level lesson-a1">A1 · ÜNİTE {String(unit.number).padStart(2,"0")}</span><p className="eyebrow">Kişisel bilgiler · güvenli iletişim</p><h1 tabIndex={-1}>{unit.title}</h1><p>{a1UnitEnglish[unit.id].target}</p></div><div className="lesson-time-note"><Clock3 size={16}/> 20 dakika <small>4 skills · kendi hızında</small></div></header>
    <div className="lesson-stepbar" aria-label="Ders adımları"><span className="is-current">01 <small>Kelime & kalıp</small></span><span>02 <small>Dinleme</small></span><span>03 <small>Okuma</small></span><span>04 <small>Üretim</small></span><span>05 <small>Kontrol</small></span></div>
    <div className="lesson-workspace"><div className="lesson-content-column"><section className="a1-lesson-section"><p className="eyebrow">01 · Hedefin</p><h3>Şehir ve dil bilgisini paylaş</h3><p>{unit.target} Adını söylemek isteğe bağlı; gerçek kişisel bilgin yerine hayali bir profil seçebilirsin.</p><div className="lesson-vocabulary lesson-vocabulary-rich"><b>Kelime defteri</b>{words.map(w=><div className="lesson-word" key={w.term}><strong>{w.term}</strong><span>{w.meaning}</span><small>{w.example}</small></div>)}</div></section>
    <section className="a1-lesson-section"><p className="eyebrow">02 · Cümle kalıpları</p><h3>Sor, yanıtla, nazikçe paylaş</h3><div className="lesson-phrase-grid"><article><b>Şehir</b><p>Hangi şehirde yaşıyorsun?</p><strong>Berlin’de yaşıyorum.</strong><small>-da / -de: şehirde bulunma</small></article><article><b>Dil</b><p>Hangi dilleri biliyorsun?</p><strong>Türkçe biliyorum.</strong><small>Dil adı + biliyorum</small></article><article><b>Olumsuz yanıt</b><p>Türk müsün?</p><strong>Hayır, Türk değilim.</strong><small>değil + kişi eki</small></article></div></section>
    <section className="a1-lesson-section"><p className="eyebrow">03 · Dinle ve takip et</p><h3>Ece kendini tanıtıyor</h3><p>Önce metni takip et; şehir ve bildiği dilleri yakala.</p><button className="a1-repeat-button" onClick={speakUnitTarget}><Volume2 size={16}/>{listening === "speaking" ? "Tarayıcı sesi çalıyor…" : "Tarayıcı sesiyle dinle"}</button><p className="a1-audio-note">Bu, tarayıcının metinden ürettiği sestir; kayıtlı bir ses dosyası değildir.</p>{listening === "unsupported" && <p className="a1-audio-note" role="status">Tarayıcı seslendirmeyi desteklemiyor; yazılı metni okuyarak ilerleyebilirsin.</p>}<details className="a1-transcript" open><summary>Dinleme metni · yazılı alternatif</summary><p className="a1-dialogue">{material.listeningText}</p></details></section>
    <section className="a1-lesson-section"><p className="eyebrow">04 · Oku ve anlamı bul</p><h3>Profil kartı</h3><div className="lesson-profile"><span>HAYALİ PROFİL · ECE</span><p>{material.readingText}</p><small>{unit.culture}</small></div><div className="lesson-example"><span>Okuduğunu anlama</span><strong>{a1UnitReadingChecks[unit.id].question}</strong><small>Önce metindeki dil adlarını tara; sonra yanıtı seç.</small></div><p className="lesson-objective">{unit.grammar}</p></section>
    <section className="a1-lesson-section"><p className="eyebrow">05 · Kontrollü soru-cevap</p><h3>Günlük konuşmada kullan</h3><div className="lesson-qa-list">{qa.map((item,i)=><div key={item.q}><span>0{i+1}</span><b>{item.q}</b><strong>{item.a}</strong><div className="lesson-qa-options">{[item.a,item.hint].map(option=><button className={qaAnswers[i]===option?"chosen":""} key={option} onClick={()=>setQaAnswers(current=>({...current,[i]:option}))}>{option}</button>)}</div><small>{qaAnswers[i]?"Güzel, kalıbı sesli tekrar et.":"Uygun yanıtı seç veya kendi cümlenle söyle."}</small></div>)}</div><p className="a1-lesson-section-note">Soru sözcükleri: <b>ne</b> (what) · <b>hangi</b> (which) · <b>nerede</b> (where). Kişisel soruları yanıtlamak zorunda değilsin; hayali bir profil uygundur.</p><p>{material.speakingPrompt}</p><div className="practice-options">{[a1UnitReadingChecks[unit.id].answer,a1UnitReadingChecks[unit.id].distractor,"Metinde bulunmayan bir bilgi."].map((option,index)=><button className={selected===option?"chosen":""} key={option} onClick={()=>{setSelected(option);setSubmitted(false)}}><span>{String.fromCharCode(65+index)}</span>{option}</button>)}</div><button className="button button-primary practice-submit" disabled={!selected} onClick={()=>setSubmitted(true)}>Yanıtı kontrol et <Check size={15}/></button>{submitted&&<div className={`practice-feedback ${selected===a1UnitReadingChecks[unit.id].answer?"feedback-correct":"feedback-wrong"}`} role="alert"><b>{selected===a1UnitReadingChecks[unit.id].answer?"Doğru cevap.":"Metni tekrar inceleyelim."}</b><p>{selected===a1UnitReadingChecks[unit.id].answer?"Ece’nin bildiği iki dili doğru buldun.":`İpucu: ${a1UnitReadingChecks[unit.id].answer}`}</p>{selected!==a1UnitReadingChecks[unit.id].answer&&<button onClick={()=>{setSelected(null);setSubmitted(false)}}><RotateCcw size={13}/> Tekrar dene</button>}</div>}</section>
    <section className="a1-lesson-section"><p className="eyebrow">06 · Senin profilin</p><h3>Üç kısa cümle yaz</h3><p>{unit.writing}</p><div className="lesson-writing-example"><b>Örnek · hayali profil</b><span>Bana Lina diyebilirsin.</span><span>Berlin’de yaşıyorum.</span><span>İngilizce biliyorum.</span></div><textarea className="a1-writing-input" rows={4} maxLength={240} value={writing} onChange={event=>setWriting(event.target.value)} placeholder="İstersen hayali bir şehir ve dil kullan…" aria-label={`${unit.title} yazılı kanıtı`}/><small>{writing.length}/240 karakter · {material.writingGuidance}</small><p className={`a1-feedback ${validWriting?"is-correct":""}`} role="status">{validWriting?`Yazılı kanıt hazır (${writingMatches}/${writingCriteria.minimumGroups} içerik alanı).`:`En az ${writingCriteria.minimumLength} karakter ve ${writingCriteria.minimumSentences??1} kısa cümle yaz; şehir ve dil bilgisi yeterlidir.`}</p></section>
    <section className="a1-lesson-section a1-cando-section"><p className="eyebrow">07 · Öğrenme kontrolü</p><label><input type="checkbox" checked={productionChecked} onChange={event=>setProductionChecked(event.target.checked)}/> Konuşma istemini veya yazılı alternatifi tamamladım.</label><label><input type="checkbox" checked={canDoChecked} onChange={event=>setCanDoChecked(event.target.checked)}/> {unit.assessment}</label><p className="a1-feedback" role="status">{canDoChecked?"Hedefi işaretledin; kanıtını tekrar gözden geçirebilirsin.":"Hazır olduğunda hedef kutusunu işaretle."}</p></section>
    <div className="a1-lesson-complete"><div><b>{completed?"Bu ünite görevi tamamlandı.":"Ünite görevini tamamlamaya hazır mısın?"}</b><span>{completed?"İstersen tekrar gözden geçir.":"Okuma, yazma ve iki can-do işaretlemesi gerekir."}</span></div><button className="button button-primary" disabled={!completed&&!validTask} onClick={()=>{if(!completed)onComplete();else onNext?.()}}><Check size={15}/>{completed?(onNext?"Sonraki derse geç":"Tamamlandı"):"Üniteyi tamamla"}</button></div></div>
    <aside className="lesson-support-rail"><div className="lesson-rail-card lesson-privacy-card"><span>GÜVENLİ ÖĞRENME</span><h3>Sen seçersin.</h3><p>Adını, şehrini ya da dilini gerçek bilgilerle paylaşmak zorunda değilsin. Hayali profil de aynı öğrenme hedefini karşılar.</p></div><div className="lesson-rail-card"><span>BU DERSTE</span><ul><li>Şehirde yaşadığını söyle</li><li>Bildiklerini ifade et</li><li>Basit sorular sor</li><li>“değil” ile olumsuzla</li></ul></div><div className="lesson-rail-card lesson-rail-tip"><span>HATIRLA</span><p><b>Ankara’da</b> (in Ankara) · <b>Türkçe biliyorum</b> (I know Turkish)</p></div></aside></div></div></main>;
}

function A1LessonDesignRenderer({ unit, completed, onComplete, onNext, onClose }: { unit: typeof a1Units[number]; completed: boolean; onComplete: () => void; onNext?: () => void; onClose: () => void }) {
  const design = getA1LessonDesign(unit.id)!;
  const criteria = a1UnitWritingCriteria[unit.id];
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [writing, setWriting] = useState("");
  const [productionChecked, setProductionChecked] = useState(false);
  const [canDoChecked, setCanDoChecked] = useState(false);
  const writingSentences = writing.split(/[\n.!?]+/).map(s => s.trim()).filter(Boolean);
  const writingCoversCriteria = criteria.groups.every((group, index) => {
    const covered = writingSentences.some(sentence => groupMatchesSentence(sentence, group));
    return index >= criteria.minimumGroups || covered;
  });
  const writingReady = writing.length >= criteria.minimumLength && writingSentences.length >= (criteria.minimumSentences ?? 1) && writingCoversCriteria;
  const practicesReady = design.practices.every((_, index) => checked[index] && answers[index] === design.practices[index].correctAnswer);
  const finishReady = practicesReady && writingReady && productionChecked && canDoChecked;
  return <main className="lesson-page lesson-page-a1"><div className="lesson-player a1-unit-task-player a1-design-player">
    <button className="lesson-close" onClick={onClose} aria-label="Dersi kapat">Rotaya dön <span>×</span></button>
    <header className="lesson-masthead"><div><span className="lesson-level lesson-a1">A1 · ÜNİTE {String(unit.number).padStart(2,"0")}</span><p className="eyebrow">Öğretici ünite · {unit.theme}</p><h1 tabIndex={-1}>{design.title}</h1><p>{a1UnitEnglish[unit.id].target}</p></div><div className="lesson-time-note"><Clock3 size={16}/> Yaklaşık 25–30 dk<small>Kendi hızında · tekrar serbest</small></div></header>
    <div className="lesson-stepbar" aria-label="Ders adımları">{["Hedef", "Kelime", "Kalıplar", "Girdi", "Pratik", "Üretim", "Kontrol"].map((step, i) => <span key={step}>{String(i+1).padStart(2,"0")} <small>{step}</small></span>)}</div>
    <div className="lesson-workspace"><div className="lesson-content-column">
      <section className="a1-lesson-section"><p className="eyebrow">01 · Bu dersin hedefi</p><h3>{design.goal}</h3><ul className="a1-design-list">{design.can_do.map(item=><li key={item}>{item}</li>)}</ul><p className="lesson-objective">{unit.assessment}</p></section>
      <section className="a1-lesson-section"><p className="eyebrow">02 · Kelime defteri</p><h3>Kelimeyi örnekte gör</h3><div className="lesson-vocabulary lesson-vocabulary-rich">{design.vocabulary.map(word=><div className="lesson-word" key={word.term}><strong>{word.term}</strong><span>{word.meaning}</span><small>{word.example}</small></div>)}</div></section>
      <section className="a1-lesson-section"><p className="eyebrow">03 · Dil kalıpları</p><h3>Kısa örneklerle dene</h3><div className="lesson-phrase-grid">{design.patterns.map((pattern,index)=><article key={pattern}><b>Kalıp {index+1}</b><p>{pattern}</p></article>)}</div></section>
      <section className="a1-lesson-section"><p className="eyebrow">04 · Oku ve takip et</p><h3>Örnek metin / yazılı transkript</h3><p className="lesson-profile">{design.input_text}</p><p className="a1-audio-note">Bu derste metin/transkript sunulur; kayıtlı ses olduğu iddia edilmez. Yanıtların burada saklanmaz.</p></section>
      <section className="a1-lesson-section"><p className="eyebrow">05 · Kontrollü pratikler</p><h3>Seç, kontrol et, yeniden dene</h3>{design.practices.map((practice,index)=><article className="a1-design-practice" key={`${unit.id}-${index}`}><p className="eyebrow">Pratik {index+1} · {practice.title}</p><h4>{practice.prompt}</h4><div className="practice-options">{practice.options.map((option,optionIndex)=><button key={`${option}-${optionIndex}`} className={answers[index]===option ? (checked[index] ? option===practice.correctAnswer ? "chosen" : "wrong" : "chosen") : ""} onClick={()=>{setAnswers(current=>({...current,[index]:option}));setChecked(current=>({...current,[index]:false}));}}><span>{String.fromCharCode(65+optionIndex)}</span>{option}</button>)}</div><button className="button button-primary practice-submit" disabled={!answers[index]} onClick={()=>setChecked(current=>({...current,[index]:true}))}>Yanıtı kontrol et <Check size={15}/></button><p className={`a1-feedback ${checked[index]&&answers[index]===practice.correctAnswer?"is-correct":""}`} role="status" aria-live="polite">{checked[index] ? answers[index]===practice.correctAnswer ? `Doğru. ${practice.feedback}` : `Henüz değil. İpucu: ${practice.hint} Yanıtını değiştirip yeniden deneyebilirsin.` : "Bir seçenek seç ve kontrol et; tekrar denemek serbest."}</p></article>)}</section>
      <section className="a1-lesson-section"><p className="eyebrow">06 · Kendi üretimin</p><h3>Hayali bir örnekle tamamla</h3><p>{design.output_task}</p><textarea className="a1-writing-input" rows={5} maxLength={1200} value={writing} onChange={event=>setWriting(event.target.value)} placeholder="İstersen hazır hayali karakteri kullan…" aria-label={`${unit.title} yazılı üretim`} /><small>{writing.length} karakter · Yanıt bu derste geçici olarak tutulur, kaydedilmez.</small><p className={`a1-feedback ${writingReady?"is-correct":""}`} role="status" aria-live="polite">{writingReady?"Yazılı çıktı ölçütleri için ön kontrol tamamlandı.":`En az ${criteria.minimumLength} karakter ve ${criteria.minimumSentences ?? 1} cümle yaz; ${criteria.minimumGroups} içerik alanını ölçütlere göre gözden geçir.`}</p><p className="lesson-objective">{design.assessment}</p></section>
      <section className="a1-lesson-section a1-cando-section"><p className="eyebrow">07 · Kanıt ve öz değerlendirme</p><label><input type="checkbox" checked={productionChecked} onChange={event=>setProductionChecked(event.target.checked)}/> Yazılı üretimimi veya sözlü görev için taslağımı gözden geçirdim.</label><label><input type="checkbox" checked={canDoChecked} onChange={event=>setCanDoChecked(event.target.checked)}/> {design.can_do[0]}</label><p className="a1-feedback" role="status">{canDoChecked?"Öz değerlendirme işaretlendi; bu tek başına beceri kanıtı değildir.":"Hazır olduğunda öz değerlendirmeyi işaretle."}</p></section>
      <div className="a1-lesson-complete"><div><b>{completed?"Bu ünite görevi tamamlandı.":"Ünite görevini tamamlamaya hazır mısın?"}</b><span>{completed?"İstersen tekrar gözden geçir.":"Kontrollü pratikleri, yazılı üretimi ve iki kontrolü tamamla. Bu biçimlendirici kontroldür; yeterlik/CEFR kararı değildir."}</span></div><button className="button button-primary" disabled={!completed&&!finishReady} onClick={()=>{if(!completed)onComplete();else onNext?.()}}><Check size={15}/>{completed?(onNext?"Sonraki derse geç":"Tamamlandı"):"Üniteyi tamamla"}</button></div>
    </div><aside className="lesson-support-rail"><div className="lesson-rail-card lesson-privacy-card"><span>GÜVENLİ ÖĞRENME</span><h3>Sen seçersin.</h3><p>{design.privacy_accessibility[0]}</p></div><div className="lesson-rail-card"><span>AKIŞ · ÖNERİLEN SÜRE</span><ul>{design.flow.map(step=><li key={step}>{step}</li>)}</ul></div><div className="lesson-rail-card"><span>KAYNAK HİZALAMASI</span><p>{design.existing_data_alignment}</p></div><div className="lesson-rail-card lesson-rail-tip"><span>ERİŞİLEBİLİRLİK</span><p>{design.privacy_accessibility.slice(1).join(" ")}</p></div></aside></div>
  </div></main>;
}

function LessonPlayer({ lesson, completed, guestCompleted, isAuthenticated, onComplete, onNext, onSaveProgress, onClose }: { lesson: Lesson; completed: boolean; guestCompleted: boolean; isAuthenticated: boolean; onComplete: () => void; onNext?: () => void; onSaveProgress: () => void; onClose: () => void }) {
  if (lesson.id === "a1-tanisma") return <A1StarterLesson completed={completed} guestCompleted={guestCompleted} isAuthenticated={isAuthenticated} onComplete={onComplete} onNext={() => onNext?.()} onSaveProgress={onSaveProgress} onClose={onClose} />;
  const unit = a1UnitById[lesson.id];
  if (unit?.id === "a1-2") return <A1UnitTaskLesson unit={unit} material={a1UnitMaterials[unit.id]} completed={completed} onComplete={onComplete} onNext={onNext} onClose={onClose} />;
  if (unit && a1LessonDesigns[unit.id]) return <A1LessonDesignRenderer unit={unit} completed={completed} onComplete={onComplete} onNext={onNext} onClose={onClose} />;
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const correct = selected === lesson.answer;
  const checkAnswer = () => { setSubmitted(true); if (correct && !completed) onComplete(); };
  return <main className="lesson-page"><div className="lesson-player"><button className="lesson-close" onClick={onClose} aria-label="Dersi kapat">Kapat <span>×</span></button><div className="lesson-player-kicker"><span className={`lesson-level lesson-${lesson.level.toLowerCase()}`}>{lesson.level}</span><span>{lesson.type}</span>{completed && <span className="lesson-completed-label"><CheckCircle2 size={13} /> Complete</span>}</div><h1 tabIndex={-1}>{lesson.title}</h1><p className="lesson-objective"><Sparkles size={16} /> {lesson.objective}</p>{lesson.audioUrl && <div className="listening-player lesson-audio-player"><div><Headphones size={18} /><span>Dinleme kaydı</span><small>Metni önce dinle, sonra soruyu yanıtla.</small></div><audio controls preload="metadata" src={lesson.audioUrl}>Tarayıcınız ses oynatmayı desteklemiyor.</audio></div>}<div className="lesson-example"><span>Örnek / görev</span><strong>{lesson.example.tr}</strong><small>{lesson.example.en}</small></div><div className="lesson-vocabulary"><b>Anahtar kelimeler</b>{lesson.vocabulary.map(word => <span key={word}>{word}</span>)}</div><div className="lesson-practice"><p className="eyebrow">Mini pratik</p><h3>{lesson.question}</h3><div className="practice-options">{lesson.options.map((option, index) => <button className={selected === index ? "chosen" : ""} key={option} onClick={() => { setSelected(index); setSubmitted(false); }}><span>{String.fromCharCode(65 + index)}</span>{option}</button>)}</div><button className="button button-primary practice-submit" disabled={selected === null} onClick={checkAnswer}>{submitted ? "Yanıtı yenile" : "Yanıtı kontrol et"} <Check size={15} /></button>{submitted && <div className={`practice-feedback ${correct ? "feedback-correct" : "feedback-wrong"}`}><b>{correct ? "Harika, doğru cevap." : "Henüz değil, birlikte inceleyelim."}</b><p>{lesson.explanation}</p>{correct && !completed && <small className="completion-note">Ders tamamlandı ve ilerlemen hesabına kaydedildi.</small>}{!correct && <button onClick={() => { setSelected(null); setSubmitted(false); }}><RotateCcw size={13} /> Tekrar dene</button>}</div>}</div></div></main>;
}

const a1UnitLessons: Lesson[] = a1Units.filter((unit) => unit.id !== "a1-1" && !unit.lessonIds.includes(unit.id)).map((unit) => ({
  id: unit.id, level: "A1", type: "Ünite görevi", title: `${unit.number}. ünite görevi: ${unit.title}`,
  summary: unit.target, duration: "20 dk", objective: unit.target,
  vocabulary: unit.vocabulary.split(", "), example: { tr: unit.task, en: "Ünite görevini kendi cümlelerinle tamamla." },
  question: "Bu ünitenin ana görevi nedir?", options: [unit.task, unit.target, "İleri düzey akademik bir sunum hazırlamak."], answer: 0,
  explanation: `Ünite görevi: ${unit.task} Dört beceri çıktısından en az bir kanıt üretmeyi unutma.`,
}));

type UnitStatus = "completed" | "current" | "locked";

export default function LearningLibrary() {
  const { isAuthenticated } = useAuth();
  const progress = trpc.lessonProgress.mine.useQuery(undefined, { enabled: isAuthenticated, retry: false });
  const completeLesson = trpc.lessonProgress.complete.useMutation({ onSuccess: () => { setCompletionSaveError(false); progress.refetch(); }, onError: () => setCompletionSaveError(true) });
  const [guestSampleCompleted, setGuestSampleCompleted] = useState(() => { try { return typeof window !== "undefined" && window.localStorage.getItem("turkce-akademi-a1-sample-complete") === "1"; } catch { return false; } });
  const [guestCompletedIds, setGuestCompletedIds] = useState<Set<string>>(() => new Set());
  const [completionSaveError, setCompletionSaveError] = useState(false);
  const [localProgress, setLocalProgress] = useState(() => readLocalLearningProgress());
  const allLessons = useMemo(() => [...lessons.filter((lesson) => lesson.id !== "a1-rutin"), ...a1UnitLessons], []);
  const [level, setLevel] = useState<typeof lessonLevels[number]>(() => parseLearningRoute(window.location.search, lessonLevels).level as typeof lessonLevels[number]);
  const [unitId, setUnitId] = useState<string | null>(() => parseLearningRoute(window.location.search, lessonLevels).unit);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  useEffect(() => { if (!activeLesson) return; const frame = window.requestAnimationFrame(() => document.querySelector<HTMLElement>(".lesson-page h1")?.focus()); return () => window.cancelAnimationFrame(frame); }, [activeLesson?.id]);
  const completedIds = useMemo(() => new Set((progress.data ?? []).map(item => item.lessonId)), [progress.data]);
  useEffect(() => {
    if (!isAuthenticated || !hasLegacyGuestSample()) return;
    setGuestSampleCompleted(true);
  }, [isAuthenticated, completedIds]);
  const isUnitCompleted = (unit: typeof a1Units[number]) => completedIds.has(unit.id) || unit.lessonIds.some((lessonId) => completedIds.has(lessonId) || guestCompletedIds.has(lessonId)) || (unit.id === "a1-1" && guestSampleCompleted && !isAuthenticated);
  const completedUnitCount = a1Units.filter(isUnitCompleted).length;
  const lastVisitedUnit = localProgress.lastLessonId ? a1Units.find(unit => unit.id === localProgress.lastLessonId || unit.lessonIds.includes(localProgress.lastLessonId!)) : undefined;
  const currentUnit = (lastVisitedUnit && !isUnitCompleted(lastVisitedUnit) ? lastVisitedUnit : undefined) ?? a1Units.find(unit => !isUnitCompleted(unit)) ?? a1Units[a1Units.length - 1];
  const currentIndex = a1Units.findIndex(unit => unit.id === currentUnit.id);
  const progressPercent = Math.round((completedUnitCount / a1Units.length) * 100);
  const isA1Complete = completedUnitCount === a1Units.length;
  const statusFor = (unit: typeof a1Units[number]): UnitStatus => isUnitCompleted(unit) ? "completed" : unit.id === currentUnit.id ? "current" : a1Units.findIndex(item => item.id === unit.id) > currentIndex ? "locked" : "current";
  const activeUnit = unitId && a1UnitById[unitId] && statusFor(a1UnitById[unitId]) !== "locked" ? a1UnitById[unitId] : null;
  const selectedUnit = activeUnit ?? currentUnit;
  const unitForLesson = (lesson: Lesson) => a1Units.find(unit => unit.id === lesson.id || unit.lessonIds.includes(lesson.id));
  const isLessonLocked = (lesson: Lesson) => { if (lesson.level !== "A1") return !isA1Complete; const unit = unitForLesson(lesson); return Boolean(unit && statusFor(unit) === "locked"); };
  const levelIsLocked = (item: typeof lessonLevels[number]) => item !== "Tümü" && item !== "A1" && !isA1Complete;
  const filtered = useMemo(() => { const source = level === "Tümü" ? allLessons : allLessons.filter(lesson => lesson.level === level); return unitId && activeUnit ? source.filter(lesson => lesson.id === unitId || activeUnit.lessonIds.includes(lesson.id)) : source; }, [allLessons, level, unitId, activeUnit]);
  const buildLearningUrl = (params: URLSearchParams) => serializeLearningRoute({
    level: params.get("level") ?? undefined,
    unit: params.get("unit"),
    lesson: params.get("lesson"),
    sample: params.get("sample") === "1",
  });
  const syncLearningUrl = () => {
    const params = new URLSearchParams(window.location.search);
    const requestedLevel = params.get("level");
    const requestedLesson = params.get("lesson");
    const requestedUnit = params.get("unit");
    const validLevel = lessonLevels.includes(requestedLevel as typeof lessonLevels[number]);
    const lesson = requestedLesson ? allLessons.find((item) => item.id === requestedLesson) ?? null : null;
    const lockedLevel = validLevel && levelIsLocked(requestedLevel as typeof lessonLevels[number]);
    const lockedLesson = lesson ? isLessonLocked(lesson) : Boolean(requestedLesson);
    if ((requestedLevel && !validLevel) || lockedLevel || lockedLesson) {
      const fallback = new URLSearchParams();
      fallback.set("level", lockedLevel || lockedLesson ? "A1" : "Tümü");
      window.history.replaceState({}, "", buildLearningUrl(fallback));
      setLevel(fallback.get("level") as typeof lessonLevels[number]);
      setUnitId(null);
      setActiveLesson(null);
      return;
    }
    const nextLevel = lesson ? lesson.level : (validLevel ? requestedLevel as typeof lessonLevels[number] : "Tümü");
    const nextUnitId = requestedUnit && a1UnitById[requestedUnit] && statusFor(a1UnitById[requestedUnit]) !== "locked" ? requestedUnit : null;
    setLevel(nextLevel);
    setUnitId(nextUnitId);
    setActiveLesson(lesson);
  };
  const openLesson = (lesson: Lesson) => {
    if (isLessonLocked(lesson)) return;
    writeVisitedLesson(lesson.id);
    setLocalProgress(readLocalLearningProgress());
    const params = new URLSearchParams(window.location.search);
    params.set("level", lesson.level);
    params.set("lesson", lesson.id);
    const unit = unitForLesson(lesson);
    if (unit) params.set("unit", unit.id);
    else params.delete("unit");
    window.history.pushState({ ...(window.history.state ?? {}), learningLesson: lesson.id }, "", buildLearningUrl(params));
    setLevel(lesson.level);
    setUnitId(unit?.id ?? null);
    setActiveLesson(lesson);
  };
  const closeLesson = () => {
    if (window.history.state?.learningLesson) {
      window.history.back();
      return;
    }
    const params = new URLSearchParams(window.location.search);
    params.delete("lesson");
    window.history.replaceState({}, "", buildLearningUrl(params));
    setActiveLesson(null);
  };
  const openPreviousLesson = () => {
    if (!activeLesson) return;
    const index = allLessons.findIndex((item) => item.id === activeLesson.id);
    const previous = [...allLessons.slice(0, index)].reverse().find((item) => !isLessonLocked(item));
    if (previous) openLesson(previous);
  };
  const openNextLesson = () => {
    if (!activeLesson) return;
    const nextLesson = getNextAvailableLesson(allLessons, activeLesson.id, isLessonLocked);
    if (nextLesson) openLesson(nextLesson);
    else closeLesson();
  };
  useEffect(() => {
    syncLearningUrl();
    window.addEventListener("popstate", syncLearningUrl);
    return () => window.removeEventListener("popstate", syncLearningUrl);
  }, [allLessons, completedUnitCount, currentUnit.id, unitId]);
  const selectUnit = (id: string) => { const unit = a1UnitById[id]; if (!unit || statusFor(unit) === "locked") return; setLevel("A1"); setUnitId(id); setActiveLesson(null); const params = new URLSearchParams(); params.set("level", "A1"); params.set("unit", id); window.history.replaceState({}, "", buildLearningUrl(params)); };
  const selectLevel = (nextLevel: typeof lessonLevels[number]) => { if (levelIsLocked(nextLevel)) return; setLevel(nextLevel); setUnitId(null); setActiveLesson(null); const params = new URLSearchParams(); params.set("level", nextLevel); window.history.replaceState({}, "", buildLearningUrl(params)); };
  const openUnitTask = (id: string) => { const lesson = getUnitTaskLesson(id, a1Units, allLessons, isLessonLocked); if (lesson) openLesson(lesson); };
  const openSelectedTask = () => openUnitTask(selectedUnit.id);
  const unitLessonCount = (_unit: typeof a1Units[number]) => 1;
  const selectedUnitCopy = a1UnitEnglish[selectedUnit.id];
  return <div className={`subpage learning-page ${activeLesson ? "is-lesson-mode" : ""}`}>{!activeLesson && <><header className="subpage-header learning-header"><div className="container inner-hero learning-hero"><p className="eyebrow"><span className="eyebrow-line" /> A1 learning path</p><h1>Your first steps<br /><em>in Turkish.</em></h1><p>Each unit builds a small skill you can use in everyday life. Continue where you left off.</p></div></header><main className="container learning-main"><section className="learning-overview" aria-labelledby="route-title"><div className="learning-overview-copy"><p className="eyebrow">Progress overview</p><h2 id="route-title">Your A1 Turkish path</h2><p>12 units · four skills · at your own pace</p></div><div className="learning-progress-card" aria-label={`A1 progress: ${completedUnitCount} units complete, ${progressPercent}%`}><div className="progress-card-top"><span>Overall progress</span><strong>{completedUnitCount}<small> / 12 units</small></strong></div><div className="route-progress"><span style={{ width: `${progressPercent}%` }} /></div><div className="progress-card-bottom"><span>{progressPercent}% complete</span><span>{isAuthenticated ? "Progress is saving" : "Sign in to save progress"}</span></div></div></section>{progress.isLoading && isAuthenticated && <div className="learning-status" role="status"><Clock3 size={16} /> Loading your progress…</div>}{progress.isError && isAuthenticated && <div className="learning-status learning-status-error" role="alert"><AlertCircle size={16} /> We could not load your progress. You can continue learning and try again later.</div>}{completeLesson.isError && <div className="learning-status learning-status-error" role="alert"><AlertCircle size={16} /> We could not save lesson progress. Check your connection and try again.</div>}<section className="learning-resume" aria-labelledby="resume-title"><div className="resume-icon"><PlayCircle size={27} /></div><div className="resume-copy"><p className="eyebrow light">{statusFor(selectedUnit) === "completed" ? "Last completed unit" : "Next up"}</p><h2 id="resume-title">Unit {selectedUnit.number}: {selectedUnitCopy.title}</h2><p>{selectedUnitCopy.target}</p><div className="resume-meta"><span><BookOpen size={14} /> {unitLessonCount(selectedUnit)} practice task</span><span><Clock3 size={14} /> about {20 + selectedUnit.lessonIds.length * 15} min</span></div></div><button className="button button-light resume-cta" onClick={openSelectedTask} aria-label={`Continue the task for ${selectedUnitCopy.title}`}>{statusFor(selectedUnit) === "completed" ? "Review unit" : "Continue"} <ArrowRight size={16} /></button></section><section className="a1-route-section" aria-labelledby="timeline-title"><div className="route-section-heading"><div><p className="eyebrow">A1 learning path</p><h2 id="timeline-title">12 steps, one <em>learning path.</em></h2></div><div className="route-legend" aria-label="Unit status"><span><i className="status-dot status-done" /> Complete</span><span><i className="status-dot status-current" /> Up next</span><span><i className="status-dot status-locked" /> Coming up</span></div></div><div className="a1-timeline">{a1Units.map((unit, index) => { const status = statusFor(unit); return <div className={`a1-timeline-item is-${status}`} key={unit.id}><div className="timeline-rail" aria-hidden="true"><span>{status === "completed" ? <Check size={15} /> : status === "locked" ? <Lock size={14} /> : String(unit.number).padStart(2, "0")}</span></div><button className={`a1-timeline-card ${unit.id === unitId ? "selected" : ""}`} disabled={status === "locked"} aria-disabled={status === "locked"} onClick={() => openUnitTask(unit.id)} aria-label={`Unit ${unit.number}: ${a1UnitEnglish[unit.id].title}. ${status === "completed" ? "complete" : status === "current" ? "up next" : "locked; complete earlier A1 units first"}`}><div className="timeline-card-heading"><div><small>Unit {String(unit.number).padStart(2, "0")}</small><h3>{a1UnitEnglish[unit.id].title}</h3></div><span className="unit-status-label">{status === "completed" ? <><CheckCircle2 size={14} /> Complete</> : status === "current" ? <><PlayCircle size={14} /> Up next</> : <><Lock size={14} /> Coming up</>}</span></div><p>{a1UnitEnglish[unit.id].target}</p><div className="timeline-card-meta"><span>{unitLessonCount(unit)} task</span><span>4 skills</span><span>{20 + unit.lessonIds.length * 15} min</span><ChevronRight size={15} /></div></button></div>; })}</div></section><section className="selected-unit-panel" aria-labelledby="selected-unit-title"><div className="selected-unit-copy"><p className="eyebrow">Selected unit · Unit {selectedUnit.number}</p><h2 id="selected-unit-title">{selectedUnitCopy.title}</h2><p>{selectedUnitCopy.target}</p><div className="skill-chips"><span>Listening</span><span>Speaking</span><span>Reading</span><span>Writing</span></div></div><div className="selected-unit-details"><div><b>Turkish word set</b><span>{selectedUnit.vocabulary}</span></div><div><b>Grammar focus</b><span>{selectedUnitCopy.grammar}</span></div><a href={`/mufredat#${selectedUnit.id}`} className="arrow-link">All unit details <ArrowRight size={15} /></a></div></section><section className="learning-library-section" aria-labelledby="library-title"><div className="learning-library-heading"><div><p className="eyebrow">Lesson library</p><h2 id="library-title">Lessons in your path</h2></div><a className="arrow-link" href="/dersler">Explore course options <ArrowRight size={15} /></a></div><div className="learning-toolbar"><div className="level-tabs" role="tablist" aria-label="Level filters">{lessonLevels.map(item => <button className={level === item ? "active" : ""} key={item} disabled={levelIsLocked(item)} aria-disabled={levelIsLocked(item)} onClick={() => selectLevel(item)} role="tab" aria-selected={level === item} aria-label={levelIsLocked(item) ? `${item} is locked. Complete the earlier A1 steps first.` : `Show ${item} lessons`}>{levelIsLocked(item) ? <><Lock size={12} /> {item}</> : item}</button>)}</div><span>{filtered.length} lessons · {completedIds.size}/{allLessons.length} complete</span></div>{filtered.length > 0 ? <section className="lesson-grid">{filtered.map(lesson => <LessonCard key={lesson.id} lesson={lesson} completed={completedIds.has(lesson.id)} locked={isLessonLocked(lesson)} onOpen={openLesson} />)}</section> : <div className="learning-empty" role="status"><BookOpen size={22} /><b>No lessons in this filter yet.</b><p>Explore a task in your A1 path first, or view all levels.</p><button className="button button-light" onClick={() => selectLevel("A1")}>Show A1 lessons</button></div>}</section><section className="learning-next"><LockKeyhole size={20} /><div><b>{isAuthenticated ? (progress.isError || completeLesson.isError ? "Progress could not be saved." : progress.isLoading ? "Loading progress." : "Your progress is saved to your account.") : "Would you like to save your progress?"}</b><p>{isAuthenticated ? (progress.isError || completeLesson.isError ? "We could not confirm saved progress. Check your connection and try again." : `${completedUnitCount}/${a1Units.length} A1 units complete.`) : "Sign in to save completed lessons and unit status to your account."}</p></div><div className="learning-next-actions">{isAuthenticated ? <a className="button button-light" href="/ogrenci-paneli">Student dashboard <ArrowRight size={15} /></a> : <button className="button button-light" type="button" onClick={() => startLogin(window.location.pathname + window.location.search)}>Sign in <ArrowRight size={15} /></button>}</div></section></main></>}{activeLesson && <><nav className="lesson-route-nav" aria-label={activeLesson.id === "a1-tanisma" ? "Lesson navigation" : "Lesson navigation"}><button onClick={closeLesson}><ArrowRight size={14} /> {activeLesson.id === "a1-tanisma" ? "Back to learning path" : "Back to learning path"}</button><button onClick={openPreviousLesson} disabled={!allLessons.slice(0, allLessons.findIndex((item) => item.id === activeLesson.id)).some((item) => !isLessonLocked(item))} >{activeLesson.id === "a1-tanisma" ? "Previous lesson" : "Previous lesson"}</button><button onClick={openNextLesson}>{activeLesson.id === "a1-tanisma" ? "Next lesson" : "Next lesson"} <ArrowRight size={14} /></button><a href="/soru-cevap">{activeLesson.id === "a1-tanisma" ? "Questions" : "Questions"} <MessageCircle size={14} /></a></nav>{completionSaveError && <p className="learning-status learning-status-error" role="alert">{activeLesson.id === "a1-tanisma" ? "We could not save lesson progress. Your answers are not stored in this browser. Check your connection and try again." : "Ders tamamlandı olarak kaydedilemedi. Yanıtların bu tarayıcıda saklanmıyor; bağlantını kontrol edip yeniden deneyebilirsin."}</p>}<LessonPlayer lesson={activeLesson} completed={completedIds.has(activeLesson.id) || guestCompletedIds.has(activeLesson.id)} guestCompleted={activeLesson.id === "a1-tanisma" && (guestSampleCompleted || guestCompletedIds.has(activeLesson.id))} isAuthenticated={isAuthenticated} onComplete={() => { if (isAuthenticated) { setCompletionSaveError(false); completeLesson.mutate({ lessonId: activeLesson.id }); } else { setGuestCompletedIds((current) => new Set(current).add(activeLesson.id)); if (activeLesson.id === "a1-tanisma") { try { window.localStorage.setItem("turkce-akademi-a1-sample-complete", "1"); setGuestSampleCompleted(true); } catch { /* completion remains in memory */ } } } }} onSaveProgress={() => startLogin("/ogrenci-paneli")} onNext={openNextLesson} onClose={closeLesson} /></>}{!activeLesson && <span className="visually-hidden" aria-live="polite">{localProgress.lastLessonId ? `Son ziyaret edilen ders: ${localProgress.lastLessonId}` : ""}</span>}</div>;
}
