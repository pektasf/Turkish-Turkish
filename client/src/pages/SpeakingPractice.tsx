import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Mic, RotateCcw, Square } from "lucide-react";
import type { CSSProperties } from "react";

const prompts = [
  { level: "A1", title: "Introduce yourself", instruction: "Say your name, where you are from, which city you live in, and one thing you do each day.", seconds: 45, hint: "Benim adım… (My name is…) · … ülkesinden geliyorum. (I come from…) · … şehrinde yaşıyorum. (I live in…)" },
  { level: "A2", title: "Talk about your day", instruction: "Describe what you did today or yesterday. Put your activities in a clear order.", seconds: 60, hint: "Önce… (First…) · Daha sonra… (Later…) · En sonunda… (Finally…)" },
  { level: "B1", title: "Explain your opinion", instruction: "Explain why public transport matters in city life. Give at least two reasons.", seconds: 90, hint: "Bence… (I think…) · çünkü… (because…) · Ayrıca… (Also…) · Bu nedenle… (For this reason…)" },
  { level: "B2", title: "Compare two experiences", instruction: "Compare the effects of remote work on individuals and teams. Explain your view.", seconds: 120, hint: "Bir yandan… (On the one hand…) · öte yandan… (on the other hand…) · Buna rağmen… (Even so…)" },
  { level: "C1", title: "Give a short presentation", instruction: "Discuss how digital learning is changing language learning habits. Use examples and cause-and-effect links.", seconds: 150, hint: "Öncelikle… (First of all…) · Bununla birlikte… (At the same time…) · Dolayısıyla… (Therefore…)" },
] as const;

export default function SpeakingPractice() {
  const [level, setLevel] = useState<(typeof prompts)[number]["level"]>("A1");
  const prompt = useMemo(() => prompts.find((item) => item.level === level) ?? prompts[0], [level]);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const timer = useRef<number | null>(null);

  useEffect(() => () => { if (timer.current !== null) window.clearInterval(timer.current); if (audioUrl) URL.revokeObjectURL(audioUrl); }, [audioUrl]);
  useEffect(() => { setSeconds(0); setAudioUrl(null); setError(""); }, [level]);

  const stopRecording = () => {
    if (recorder.current && recorder.current.state !== "inactive") recorder.current.stop();
    if (timer.current !== null) window.clearInterval(timer.current);
    timer.current = null;
    setRecording(false);
  };

  useEffect(() => { if (recording && seconds >= prompt.seconds) stopRecording(); }, [recording, seconds, prompt.seconds]);

  const startRecording = async () => {
    setError("");
    setAudioUrl(null);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError("This browser does not support audio recording. You can still complete the prompt aloud without recording, or try a recent browser.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks.current = [];
      const nextRecorder = new MediaRecorder(stream);
      recorder.current = nextRecorder;
      nextRecorder.ondataavailable = (event) => { if (event.data.size > 0) chunks.current.push(event.data); };
      nextRecorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(chunks.current, { type: nextRecorder.mimeType || "audio/webm" });
        setAudioUrl(URL.createObjectURL(blob));
      };
      nextRecorder.start();
      setSeconds(0);
      setRecording(true);
      timer.current = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    } catch {
      setError("Microphone access was not granted. Allow microphone access in your browser settings, then try again.");
    }
  };

  const reset = () => { stopRecording(); setSeconds(0); setAudioUrl(null); setError(""); };
  const progress = Math.min(100, (seconds / prompt.seconds) * 100);

  return <div className="subpage speaking-page">
    <header className="subpage-header speaking-header"><div className="container inner-hero speaking-hero"><p className="eyebrow"><span className="eyebrow-line" /> Speak Turkish out loud</p><h1>Build your answer<br /><em>one phrase at a time.</em></h1><p>Choose a level, prepare with a prompt, and record a short practice to listen back to yourself.</p></div></header>
    <main className="container speaking-main">
      <section className="speaking-intro"><div><p className="eyebrow">Speaking practice</p><h2>Confidence grows<br /><em>with practice.</em></h2></div><p>This is a private practice space, not a live lesson or an assessment. Recordings stay in this browser and are not uploaded. Reset or leave the page to discard them.</p></section>
      <div className="speaking-layout">
        <aside className="speaking-levels" aria-label="Choose a level"><div className="writing-panel-label">Choose a prompt</div>{prompts.map((item) => <button key={item.level} type="button" aria-pressed={level === item.level} className={level === item.level ? "speaking-level active" : "speaking-level"} onClick={() => setLevel(item.level)}><span className={`lesson-level lesson-${item.level.toLowerCase()}`}>{item.level}</span><span><b>{item.title}</b><small>{Math.floor(item.seconds / 60)}:{String(item.seconds % 60).padStart(2, "0")} min target</small></span><ArrowRight size={15} /></button>)}</aside>
        <section className="speaking-card" aria-labelledby="speaking-prompt-title"><div className="speaking-card-head"><span className={`lesson-level lesson-${prompt.level.toLowerCase()}`}>{prompt.level}</span><span>Suggested time: {Math.floor(prompt.seconds / 60)}:{String(prompt.seconds % 60).padStart(2, "0")}</span></div><h2 id="speaking-prompt-title">{prompt.title}</h2><p className="speaking-instruction">{prompt.instruction}</p><div className="speaking-hint"><b>Useful phrases</b><span>{prompt.hint}</span></div><div className="speaking-timer"><div className="speaking-timer-ring" style={{ "--progress": `${progress}%` } as CSSProperties}><Mic size={28} /><strong>{String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}</strong></div><p role="status" aria-live="polite">{recording ? "Recording your practice…" : audioUrl ? "Listen back and note one sentence you would like to improve." : "Start when you are ready. Your microphone will be used only for this recording."}</p></div><div className="speaking-actions">{recording ? <button className="button button-primary" type="button" onClick={stopRecording}><Square size={15} /> Stop recording</button> : <button className="button button-primary" type="button" onClick={startRecording}><Mic size={15} /> Start recording</button>}<button className="button button-light" type="button" onClick={reset}><RotateCcw size={15} /> Reset</button></div>{audioUrl && <div className="speaking-result"><CheckCircle2 size={19} /><div><b>Recording ready</b><p>Listen once, then try again with one clearer connector or phrase.</p><audio controls src={audioUrl}>Your browser does not support audio playback.</audio></div></div>}{error && <p className="speaking-error" role="alert">{error}</p>}</section>
      </div>
    </main>
  </div>;
}
