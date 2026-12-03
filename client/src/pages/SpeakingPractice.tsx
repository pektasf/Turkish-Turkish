import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Mic, Square, RotateCcw } from "lucide-react";
import type { CSSProperties } from "react";

const prompts = [
  { level: "A1", title: "Kendini tanıt", instruction: "Adını, nereli olduğunu, yaşadığın şehri ve ne yaptığını anlat.", seconds: 45, hint: "Benim adım... / ... ülkesinden geliyorum. / ... şehrinde yaşıyorum." },
  { level: "A2", title: "Gününü anlat", instruction: "Dün veya bugün yaptıklarını sabah, öğle ve akşam sırasıyla anlat.", seconds: 60, hint: "Önce... Daha sonra... Öğleden sonra... En sonunda..." },
  { level: "B1", title: "Bir fikrini savun", instruction: "Toplu taşımanın şehir yaşamındaki önemini iki gerekçeyle açıkla.", seconds: 90, hint: "Bence... çünkü... Ayrıca... Bu nedenle..." },
  { level: "B2", title: "Bir durumu değerlendir", instruction: "Uzaktan çalışmanın çalışanlar ve ekipler üzerindeki etkilerini karşılaştır.", seconds: 120, hint: "Bir yandan... öte yandan... Buna rağmen... Sonuç olarak..." },
  { level: "C1", title: "Kısa sunum yap", instruction: "Dijital öğrenmenin geleceğini örnekler ve neden-sonuç ilişkileriyle değerlendir.", seconds: 150, hint: "Öncelikle... Bununla birlikte... Nitekim... Dolayısıyla..." },
] as const;

export default function SpeakingPractice() {
  const [level, setLevel] = useState<(typeof prompts)[number]["level"]>("A1");
  const prompt = useMemo(() => prompts.find(item => item.level === level) ?? prompts[0], [level]);
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const timer = useRef<number | null>(null);

  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); if (audioUrl) URL.revokeObjectURL(audioUrl); }, [audioUrl]);
  useEffect(() => { setSeconds(0); setAudioUrl(null); setError(""); }, [level]);

  const stopRecording = () => {
    if (recorder.current && recorder.current.state !== "inactive") recorder.current.stop();
    if (timer.current) window.clearInterval(timer.current);
    setRecording(false);
  };

  const startRecording = async () => {
    setError("");
    setAudioUrl(null);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError("Bu tarayıcı ses kaydını desteklemiyor. Görevi sözlü olarak tamamlayabilir veya güncel bir tarayıcı kullanabilirsin.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks.current = [];
      const nextRecorder = new MediaRecorder(stream);
      recorder.current = nextRecorder;
      nextRecorder.ondataavailable = event => { if (event.data.size > 0) chunks.current.push(event.data); };
      nextRecorder.onstop = () => {
        stream.getTracks().forEach(track => track.stop());
        const blob = new Blob(chunks.current, { type: nextRecorder.mimeType || "audio/webm" });
        setAudioUrl(URL.createObjectURL(blob));
      };
      nextRecorder.start();
      setSeconds(0);
      setRecording(true);
      timer.current = window.setInterval(() => setSeconds(value => value + 1), 1000);
    } catch {
      setError("Mikrofon izni alınamadı. Tarayıcı ayarlarından mikrofon erişimine izin verip tekrar deneyebilirsin.");
    }
  };

  const reset = () => { stopRecording(); setSeconds(0); setAudioUrl(null); setError(""); };
  const progress = Math.min(100, (seconds / prompt.seconds) * 100);

  return <div className="subpage speaking-page"><header className="subpage-header speaking-header"><div className="container subpage-nav"><a className="brand" href="/"><span className="brand-mark">ü</span><span className="brand-name">Türkçe <b>Akademi</b></span></a><nav><a href="/dersler">Dersler</a><a href="/ogrenme">Öğrenme alanı</a><a href="/yazma">Yazma atölyesi</a><a className="active" href="/konusma">Konuşma pratiği</a><a className="button button-primary" href="/seviye-testi">Seviyeni bul <ArrowRight size={14} /></a></nav></div><div className="container inner-hero speaking-hero"><p className="eyebrow"><span className="eyebrow-line" /> Türkçeyi seslendir</p><h1>Düşünceni<br /><em>yüksek sesle kur.</em></h1><p>Seviyene uygun konuşma görevini seç, hazırlan ve kendi sesini kaydederek tekrar dinle.</p></div></header><main className="container speaking-main"><section className="speaking-intro"><div><p className="eyebrow">Konuşma pratiği</p><h2>Akıcılık, tekrar<br /><em>ettikçe gelişir.</em></h2></div><p>Bu alan canlı dersin yerine geçmez; günlük üretim için güvenli bir prova alanıdır. Kayıtların yalnızca bu tarayıcıda geçici olarak tutulur.</p></section><div className="speaking-layout"><aside className="speaking-levels"><div className="writing-panel-label">Görev seç</div>{prompts.map(item => <button key={item.level} className={level === item.level ? "speaking-level active" : "speaking-level"} onClick={() => setLevel(item.level)}><span className={`lesson-level lesson-${item.level.toLowerCase()}`}>{item.level}</span><span><b>{item.title}</b><small>{Math.floor(item.seconds / 60)}:{String(item.seconds % 60).padStart(2, "0")} dk hedef</small></span><ArrowRight size={15} /></button>)}</aside><section className="speaking-card"><div className="speaking-card-head"><span className={`lesson-level lesson-${prompt.level.toLowerCase()}`}>{prompt.level}</span><span>Hedef süre: {Math.floor(prompt.seconds / 60)}:{String(prompt.seconds % 60).padStart(2, "0")}</span></div><h2>{prompt.title}</h2><p className="speaking-instruction">{prompt.instruction}</p><div className="speaking-hint"><b>İpucu</b><span>{prompt.hint}</span></div><div className="speaking-timer"><div className="speaking-timer-ring" style={{ "--progress": `${progress}%` } as CSSProperties}><Mic size={28} /><strong>{String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}</strong></div><p>{recording ? "Konuşmanı kaydediyoruz..." : audioUrl ? "Kaydını dinleyip güçlü cümlelerini not al." : "Hazır olduğunda kaydı başlat."}</p></div><div className="speaking-actions">{recording ? <button className="button button-primary" onClick={stopRecording}><Square size={15} /> Kaydı durdur</button> : <button className="button button-primary" onClick={startRecording}><Mic size={15} /> Kaydı başlat</button>}<button className="button button-light" onClick={reset}><RotateCcw size={15} /> Sıfırla</button></div>{audioUrl && <div className="speaking-result"><CheckCircle2 size={19} /><div><b>Kayıt hazır</b><p>Kaydını tekrar dinle ve bir sonraki denemende daha açık bağlaçlar kullanmaya çalış.</p><audio controls src={audioUrl}>Tarayıcınız ses oynatmayı desteklemiyor.</audio></div></div>}{error && <p className="speaking-error">{error}</p>}</section></div></main></div>;
}
