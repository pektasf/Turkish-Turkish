import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Flag,
  Headphones,
  Mic,
  RotateCcw,
  Trash2,
} from "lucide-react";
import {
  QUESTION_BANK,
  LISTENING_SOURCES,
  SKILLS,
  WRITING_TASKS,
  SPEAKING_TASKS,
  type Skill,
} from "./domain";
import {
  initialSession,
  reducer,
  loadSession,
  saveSession,
  remainingSeconds,
  sectionItems,
  STORAGE_KEY,
} from "./session";
import "./placement.css";

const label: Record<string, string> = {
  scan: "Tarama · 24 madde",
  verification: "Doğrulama · 12 madde",
  writing: "Yazma · 2 görev",
  speaking: "Konuşma · 2 bağımsız anlatım",
};
const readable: Record<Skill, string> = {
  language: "Dil kaynakları",
  reading: "Okuma",
  listening: "Dinleme",
};
export default function PlacementPilot({ onBack }: { onBack: () => void }) {
  const [s, dispatch] = useReducer(reducer, undefined, loadSession);
  const [now, setNow] = useState(Date.now());
  const [consent, setConsent] = useState(s.consent);
  const [micError, setMicError] = useState("");
  const [recording, setRecording] = useState<string | null>(null);
  const [savingRecording, setSavingRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [audioURL, setAudioURL] = useState<Record<string, string>>({});
  const [storageWarning, setStorageWarning] = useState("");
  const [listeningError, setListeningError] = useState<Record<string, boolean>>(
    {}
  );
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const mountedRef = useRef(true);
  const stoppingRef = useRef(false);
  const latestSessionRef = useRef(s);
  const pendingBackRef = useRef(false);
  const requestingMicRef = useRef(false);
  latestSessionRef.current = s;

  useEffect(() => {
    if (!saveSession(s))
      setStorageWarning(
        "Yerel saklama başarısız oldu (tarayıcı depolama alanı dolu veya kullanılamıyor). Yanıtlar kalıcı olmayabilir."
      );
    else setStorageWarning("");
  }, [s]);
  useEffect(() => {
    if (!recording && !savingRecording) return;
    const warnBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warnBeforeUnload);
    return () => window.removeEventListener("beforeunload", warnBeforeUnload);
  }, [recording, savingRecording]);
  const stopMedia = useCallback(() => {
    const recorder = recorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      stoppingRef.current = true;
      setSavingRecording(true);
      try {
        recorder.stop();
      } catch {
        /* Already stopping. */
      }
    } else {
      streamRef.current?.getTracks().forEach(track => track.stop());
      streamRef.current = null;
      recorderRef.current = null;
      setRecording(null);
      setSavingRecording(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (s.deadline !== null && now >= s.deadline) {
      // Stop the live recorder before the reducer leaves speaking. onstop persists
      // the final blob locally; reducer accepts that completion during review.
      if (s.phase === "speaking") stopMedia();
      dispatch({ type: "EXPIRE", now });
    }
  }, [now, s.deadline, s.phase, stopMedia]);
  useEffect(() => {
    if (!recording) return;
    const timer = window.setInterval(() => setElapsed(v => v + 1), 1000);
    return () => clearInterval(timer);
  }, [recording]);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      const recorder = recorderRef.current;
      if (recorder && recorder.state !== "inactive") {
        try {
          recorder.stop();
        } catch {
          /* noop */
        }
      }
      streamRef.current?.getTracks().forEach(track => track.stop());
    };
  }, []);
  useEffect(
    () => () => {
      Object.values(audioURL).forEach(URL.revokeObjectURL);
    },
    [audioURL]
  );

  const items = sectionItems(s.phase);
  const item = items[s.index];
  const tasks =
    s.phase === "writing"
      ? WRITING_TASKS
      : s.phase === "speaking"
        ? SPEAKING_TASKS
        : [];
  const task = tasks[s.index];
  const countdown = remainingSeconds(s, now);
  const skillStats = useMemo(
    () =>
      Object.fromEntries(
        SKILLS.map(skill => {
          const qs = QUESTION_BANK.filter(q => q.skill === skill);
          const answered = qs.filter(q => s.answers[q.id] !== undefined);
          const correct = answered.filter(
            q => s.answers[q.id] === q.answer
          ).length;
          return [
            skill,
            {
              total: qs.length,
              answered: answered.length,
              correct,
              wrong: answered.length - correct,
              blank: qs.length - answered.length,
            },
          ];
        })
      ),
    [s.answers]
  );

  const revokeAudio = (id: string) => {
    const url = audioURL[id];
    if (url) URL.revokeObjectURL(url);
    setAudioURL(previous => {
      const copy = { ...previous };
      delete copy[id];
      return copy;
    });
  };
  const reset = () => {
    stopMedia();
    Object.values(audioURL).forEach(URL.revokeObjectURL);
    setAudioURL({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      setStorageWarning("Pilot verisi tarayıcıdan silinemedi.");
    }
    dispatch({ type: "RESET" });
    setConsent(false);
    setMicError("");
    setSavingRecording(false);
  };
  const goBack = () => {
    if (recording || savingRecording || requestingMicRef.current) {
      pendingBackRef.current = true;
      if (recording) stopMedia();
      setMicError(
        "Kayıt yerel olarak tamamlanana kadar bu sayfadan çıkış bekletildi. Tamamlanınca geri düğmesine yeniden basın."
      );
      return;
    }
    if (pendingBackRef.current) {
      const proceed = window.confirm(
        "Kayıt yerel olarak tamamlandı. Test merkezine dönmek istiyor musunuz? İlerlemeniz bu tarayıcıda kalır."
      );
      if (proceed) onBack();
      return;
    }
    if (s.phase === "intro") {
      onBack();
      return;
    }
    const proceed = window.confirm(
      "Test merkezine dönmek istiyor musunuz? İlerlemeniz bu tarayıcıda yerel olarak kalır ve daha sonra devam edebilirsiniz. Bu cihazı başkalarıyla paylaşıyorsanız yanıtlarınızı görebilirler."
    );
    if (proceed) {
      if (recording || savingRecording || requestingMicRef.current) {
        pendingBackRef.current = true;
        if (recording) stopMedia();
        setMicError(
          "Kayıt yerel olarak tamamlanana kadar çıkış bekletildi. Tamamlanınca geri düğmesine yeniden basın."
        );
        return;
      }
      onBack();
    }
  };
  const startRecording = async (id: string) => {
    setMicError("");
    if (
      savingRecording ||
      recording ||
      s.recordingUsed.filter(x => x === id).length >= 2
    )
      return;
    if (
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setMicError(
        "Bu tarayıcı ses kaydını desteklemiyor; bu görev için ses kanıtı alınamadı."
      );
      return;
    }
    try {
      requestingMicRef.current = true;
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      requestingMicRef.current = false;
      const current = latestSessionRef.current;
      if (
        !mountedRef.current ||
        current.phase !== "speaking" ||
        current.deadline === null ||
        Date.now() >= current.deadline ||
        pendingBackRef.current
      ) {
        stream.getTracks().forEach(track => track.stop());
        if (mountedRef.current)
          setMicError(
            "Mikrofon izni süre/bölüm geçişinden sonra geldi; kayıt başlamadı ve ses alınmadı."
          );
        return;
      }
      streamRef.current = stream;
      const recorder = new MediaRecorder(stream, { audioBitsPerSecond: 24000 });
      recorderRef.current = recorder;
      chunksRef.current = [];
      stoppingRef.current = false;
      recorder.ondataavailable = event => {
        if (event.data.size) chunksRef.current.push(event.data);
      };
      recorder.onerror = () => {
        setMicError(
          "Kayıt sırasında hata oluştu. Mikrofonu kontrol edip yeniden deneyin."
        );
        stopMedia();
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });
        stream.getTracks().forEach(track => track.stop());
        streamRef.current = null;
        recorderRef.current = null;
        chunksRef.current = [];
        if (mountedRef.current) {
          setRecording(null);
          setSavingRecording(true);
        }
        if (blob.size > 750 * 1024) {
          if (mountedRef.current) {
            setMicError(
              "Kayıt 750 KB sınırını aştı ve kaydedilmedi. Daha kısa konuşup yeniden deneyin."
            );
            setSavingRecording(false);
          }
          if (pendingBackRef.current)
            setMicError(
              "Kayıt tamamlanamadı. Çıkmak için geri düğmesine yeniden basın."
            );
          return;
        }
        if (!blob.size) {
          if (mountedRef.current) {
            setMicError("Kayıt boş; mikrofonu kontrol edip yeniden deneyin.");
            setSavingRecording(false);
          }
          if (pendingBackRef.current)
            setMicError(
              "Kayıt tamamlanamadı. Çıkmak için geri düğmesine yeniden basın."
            );
          return;
        }
        const reader = new FileReader();
        reader.onerror = () => {
          if (mountedRef.current) {
            setMicError("Kayıt yerel olarak okunamadı; yeniden deneyin.");
            setSavingRecording(false);
          }
        };
        reader.onload = () => {
          const data = String(reader.result);
          const action = { type: "AUDIO" as const, id, data, mime: blob.type };
          const next = reducer(latestSessionRef.current, action);
          latestSessionRef.current = next;
          saveSession(next);
          if (mountedRef.current) {
            dispatch(action);
            revokeAudio(id);
            setAudioURL(previous => ({
              ...previous,
              [id]: URL.createObjectURL(blob),
            }));
            setSavingRecording(false);
            if (pendingBackRef.current)
              setMicError(
                "Kayıt yerel olarak tamamlandı. Çıkmak için geri düğmesine yeniden basın."
              );
          }
        };
        reader.readAsDataURL(blob);
      };
      recorder.start();
      setElapsed(0);
      setRecording(id);
    } catch {
      requestingMicRef.current = false;
      streamRef.current?.getTracks().forEach(track => track.stop());
      streamRef.current = null;
      if (mountedRef.current)
        setMicError(
          "Mikrofon izni verilmedi veya kullanılamıyor; bu görev için ses kanıtı alınamadı."
        );
    }
  };
  useEffect(() => {
    if (recording && elapsed >= 180) stopMedia();
  }, [recording, elapsed, stopMedia]);
  const navigate = (index: number) => {
    if (savingRecording) return;
    stopMedia();
    dispatch({ type: "NAVIGATE", index });
  };
  const sectionStart = () => {
    if (recording || savingRecording) return;
    const blank =
      s.phase === "scan" || s.phase === "verification"
        ? items.filter(q => s.answers[q.id] === undefined).length
        : 0;
    if (
      blank &&
      !window.confirm(
        `Bu bölümde ${blank} yanıtsız soru boş kalacak. Bölümü gönderip devam etmek istiyor musunuz?`
      )
    )
      return;
    stopMedia();
    dispatch({ type: "ADVANCE", now: Date.now() });
  };
  const nav = (accessibleName: string) => (
    <nav className="pp-nav" aria-label={accessibleName}>
      {items.map((q, i) => (
        <button
          key={q.id}
          aria-label={`Soru ${i + 1}${s.answers[q.id] !== undefined ? ", yanıtlandı" : ", yanıtsız"}${s.flags.includes(q.id) ? ", incele işaretli" : ""}`}
          aria-current={i === s.index ? "step" : undefined}
          className={`${s.answers[q.id] !== undefined ? "answered" : "unanswered"} ${s.flags.includes(q.id) ? "flagged" : ""}`}
          onClick={() => navigate(i)}
        >
          {i + 1}
        </button>
      ))}
    </nav>
  );
  const stats = (
    <div className="pp-stats">
      {SKILLS.map(k => {
        const x = skillStats[k];
        return (
          <section key={k}>
            <h3>{readable[k]}</h3>
            <p>
              {x.correct} doğru · {x.wrong} yanlış · {x.blank} boş
            </p>
          </section>
        );
      })}
    </div>
  );
  const privacy = (
    <div className="pp-notice">
      <strong>Gizlilik ve yerel saklama</strong>
      <p>
        Yanıtlar ve kayıtlar yalnız bu tarayıcıda saklanır; ağ üzerinden yükleme
        yapılmaz. Tarayıcıdaki yerel saklama şifreli/özel değildir. Paylaşılan
        cihazlarda başkaları yanıtları görebilir. Tarayıcı verisini temizlemek
        oturumu silebilir.
      </p>
    </div>
  );
  const timeText =
    countdown === null
      ? ""
      : `${Math.floor(countdown / 60)}:${String(countdown % 60).padStart(2, "0")}`;

  return (
    <section className="pp-wrap">
      <button className="pp-back" onClick={goBack}>
        <ArrowLeft size={15} /> Test merkezine dön
      </button>
      {storageWarning && (
        <p className="pp-storage-warning" role="alert">
          {storageWarning}
        </p>
      )}
      {s.phase === "intro" ? (
        <article className="pp-card">
          <p className="eyebrow">A1–B2 pilot v1</p>
          <h2>Türkçe yerleştirme pilotu</h2>
          <p>
            3 dk alıştırma + 24 dk tarama + 15 dk doğrulama + 20 dk yazma + 8 dk
            konuşma: toplam 70 dakika. Sabit içerikli, adaptif olmayan 36
            seçmeli madde ve 4 üretim görevi.
          </p>
          {privacy}
          <p>
            Yazma/konuşma insan değerlendirmesine tabidir; bu pilot toplam puan
            veya nihai CEFR sınıflaması üretmez. İçerik geçerliği henüz
            doğrulanmamıştır.
          </p>
          <label className="pp-consent">
            <input
              type="checkbox"
              checked={consent}
              onChange={e => setConsent(e.target.checked)}
            />{" "}
            Yerel saklama ve sınav koşullarını anladım.
          </label>
          <button
            className="button button-primary"
            disabled={!consent}
            onClick={() => {
              dispatch({ type: "CONSENT" });
              dispatch({ type: "START", now: Date.now() });
            }}
          >
            Bilgilendirmeyi kabul et ve başla <ArrowRight size={16} />
          </button>
        </article>
      ) : s.phase === "results" ? (
        <article className="pp-card">
          <div className="result-medal">
            <Check />
          </div>
          <p className="eyebrow">Pilot tamamlandı · ham profil</p>
          <h2>Üretim yanıtları insan incelemesini bekliyor</h2>
          <p>Otomatik nihai CEFR sonucu veya toplam puan verilmez.</p>
          {savingRecording && (
            <p className="pp-storage-warning" role="status">
              Süre doldu; mikrofon kapatıldı ve son kayıt yerel olarak
              kaydediliyor. Kaydedilene kadar bu sayfayı kapatmayın.
            </p>
          )}
          {micError && <p role="alert">{micError}</p>}
          {stats}
          <h3>Madde madde yanıtlar</h3>
          <div className="pp-review">
            {QUESTION_BANK.map((q, i) => {
              const choice = s.answers[q.id];
              return (
                <section key={q.id}>
                  <h4>
                    {i + 1}.{" "}
                    {q.skill === "listening" ? "Dinleme maddesi" : q.prompt}
                  </h4>
                  <p>
                    {choice === undefined
                      ? "Boş"
                      : choice === q.answer
                        ? "Doğru"
                        : "Yanlış"}{" "}
                    · Aday yanıtı:{" "}
                    {choice === undefined ? "Yanıt yok" : q.options[choice]} ·
                    Doğru seçenek: {q.options[q.answer]}
                  </p>
                  <p>{q.explanation}</p>
                </section>
              );
            })}
          </div>
          <h3>İnsan değerlendirmesi gereken yanıtlar</h3>
          <div className="pp-review">
            {WRITING_TASKS.map(t => (
              <section key={t.id}>
                <h4>{t.title}</h4>
                <p>
                  Durum:{" "}
                  {(s.writing[t.id] ?? "").trim()
                    ? "Yanıt gönderildi · insan incelemesini bekliyor"
                    : "Yanıt yok · insan incelemesi bekliyor"}
                </p>
                <p>{(s.writing[t.id] ?? "").trim() || "Yanıt gönderilmedi."}</p>
              </section>
            ))}
            {SPEAKING_TASKS.map(t => (
              <section key={t.id}>
                <h4>{t.title}</h4>
                <p>
                  Durum:{" "}
                  {s.audio[t.id]
                    ? "Kayıt gönderildi · insan incelemesini bekliyor"
                    : s.recordingUsed.includes(t.id)
                      ? "Kayıt tamamlanamadı · insan incelemesi için yanıt yok"
                      : "Yanıt yok · insan incelemesi bekliyor"}
                </p>
                {s.audio[t.id] && (
                  <audio
                    controls
                    src={audioURL[t.id] ?? s.audio[t.id].data}
                    aria-label={`${t.title} kaydı`}
                  />
                )}
              </section>
            ))}
          </div>
          <button className="button button-light" onClick={reset}>
            <RotateCcw size={15} /> Sınav verisini sıfırla
          </button>
        </article>
      ) : s.phase === "review" ? (
        <article className="pp-card">
          <p className="eyebrow">Son kontrol</p>
          <h2>Yanıtlarını gözden geçir</h2>
          {stats}
          <p>
            Yanıtsız:{" "}
            {QUESTION_BANK.filter(q => s.answers[q.id] === undefined).length}{" "}
            seçmeli · İşaretli inceleme: {s.flags.length}. Yazma ve konuşma
            yanıtları insan incelemesini bekler.
          </p>
          <h3>Madde madde değerlendirme</h3>
          <div className="pp-review">
            {QUESTION_BANK.map((q, i) => {
              const choice = s.answers[q.id];
              return (
                <section key={q.id}>
                  <h4>
                    {i + 1}.{" "}
                    {q.skill === "listening" ? "Dinleme maddesi" : q.prompt}
                  </h4>
                  <p>
                    {choice === undefined
                      ? "Boş"
                      : choice === q.answer
                        ? "Doğru"
                        : "Yanlış"}{" "}
                    · Seçiminiz:{" "}
                    {choice === undefined ? "Yanıt yok" : q.options[choice]} ·
                    Doğru yanıt: {q.options[q.answer]}
                  </p>
                  <p>{q.explanation}</p>
                </section>
              );
            })}
          </div>
          {privacy}
          <button
            className="button button-light"
            onClick={() =>
              dispatch({ type: "RETURN_TO_SPEAKING", now: Date.now() })
            }
          >
            Son bölüme dön (8 dakikalık süre yeniden başlar)
          </button>{" "}
          <button
            className="button button-primary"
            disabled={savingRecording}
            onClick={() => dispatch({ type: "CONFIRM_SUBMIT" })}
          >
            Sonuç özetini onayla
          </button>
        </article>
      ) : s.phase === "practice" ? (
        <article className="pp-card">
          <p className="eyebrow">Puanlanmayan alıştırma · {timeText}</p>
          <h2>Teknik ve arayüz kontrolü</h2>
          <ol>
            <li>Klavyeyle düğmelere ulaşmayı deneyin.</li>
            <li>Dinleme sesini ve oynatmayı deneyin.</li>
            <li>Mikrofon kaydı isteğe bağlıdır; ağ üzerinden gönderilmez.</li>
          </ol>
          <audio
            controls
            src={
              listeningError.practice
                ? undefined
                : LISTENING_SOURCES.A1.audioUrl
            }
            aria-label="Puanlanmayan ses kontrolü"
            onError={() =>
              setListeningError(prev => ({ ...prev, practice: true }))
            }
          />
          {listeningError.practice && (
            <p role="alert">
              Alıştırma sesi kullanılamıyor; ses kontrolü devre dışı.
            </p>
          )}
          <p>
            Alıştırmalar puanlanmaz. Bölüm süresi dolunca ilerleme otomatik
            kaydedilir.
          </p>
          <button
            className="button button-primary"
            onClick={() => {
              stopMedia();
              dispatch({ type: "PRACTICE_DONE", now: Date.now() });
            }}
          >
            Tarama bölümüne geç <ArrowRight size={16} />
          </button>
        </article>
      ) : (
        <article className="pp-card">
          <div className="pp-top">
            <div>
              <p className="eyebrow">
                {label[s.phase]} ·{" "}
                {s.phase === "writing" || s.phase === "speaking"
                  ? `${s.index + 1}/2`
                  : `${s.index + 1}/${items.length}`}
              </p>
              <h2 aria-live="polite">Kalan {timeText}</h2>
            </div>
            <span>Toplam 70 dk pilot</span>
          </div>
          <div className="pp-progress">
            <span
              style={{
                width: `${((s.index + 1) / (items.length || 2)) * 100}%`,
              }}
            />
          </div>
          {items.length ? (
            <>
              {nav("Soru gezgini")}
              <p className="pp-meta">
                {item.level} · {readable[item.skill]}
              </p>
              {item.skill === "reading" && (
                <div className="pp-passage">{item.passage}</div>
              )}
              {item.skill === "listening" && (
                <>
                  <div className="pp-notice">
                    <Headphones /> Dinleme kaydı. Yanıt seçenekleri ses
                    içeriğini veya transkriptini açıklamaz.
                  </div>
                  <audio
                    controls
                    src={item.audioUrl}
                    aria-label={`Dinleme sorusu ${s.index + 1} ses kaydı`}
                    onError={() =>
                      setListeningError(prev => ({ ...prev, [item.id]: true }))
                    }
                  />
                  {listeningError[item.id] && (
                    <p role="alert">
                      Ses kaydı kullanılamıyor; bu madde boş sayılacak ve yanıt
                      seçilemez.
                    </p>
                  )}
                </>
              )}
              <h3 className="pp-question">{item.prompt}</h3>
              <div className="pp-options">
                {item.options.map((option, i) => (
                  <button
                    key={option}
                    disabled={
                      item.skill === "listening" && !!listeningError[item.id]
                    }
                    className={s.answers[item.id] === i ? "selected" : ""}
                    onClick={() =>
                      dispatch({ type: "ANSWER", id: item.id, value: i })
                    }
                  >
                    {String.fromCharCode(65 + i)}. {option}
                  </button>
                ))}
              </div>
              <div className="pp-controls">
                <button
                  aria-label="Önceki soru"
                  onClick={() => navigate(s.index - 1)}
                  disabled={!s.index}
                >
                  <ArrowLeft /> Önceki
                </button>
                <button onClick={() => dispatch({ type: "FLAG", id: item.id })}>
                  <Flag />{" "}
                  {s.flags.includes(item.id) ? "İşareti kaldır" : "İncele"}
                </button>
                <button
                  aria-label="Sonraki soru"
                  onClick={() => navigate(s.index + 1)}
                  disabled={s.index === items.length - 1}
                >
                  Sonraki <ArrowRight />
                </button>
              </div>
              <div className="pp-controls">
                <button
                  onClick={() =>
                    navigate(Math.min(s.index + 1, items.length - 1))
                  }
                >
                  Atla / boş bırak
                </button>
                <button
                  className="button button-primary"
                  onClick={sectionStart}
                >
                  {s.index === items.length - 1
                    ? "Bölümü bitir"
                    : "Bölümü gönder"}{" "}
                  <ArrowRight size={16} />
                </button>
              </div>
            </>
          ) : task?.skill === "writing" ? (
            <>
              {nav("Yazma görevleri gezgini")}
              <h3 className="pp-question">{task.title}</h3>
              <p>{task.prompt}</p>
              <label>
                Yanıt
                <textarea
                  maxLength={task.maxChars}
                  value={s.writing[task.id] ?? ""}
                  onChange={e =>
                    dispatch({
                      type: "WRITING",
                      id: task.id,
                      value: e.target.value,
                    })
                  }
                />
              </label>
              <p>
                {(s.writing[task.id] ?? "").length}/{task.maxChars} karakter.
                Yanıt yerel olarak kaydedilir.
              </p>
              <div className="pp-controls">
                <button
                  onClick={() => navigate(s.index - 1)}
                  disabled={!s.index}
                >
                  Önceki görev
                </button>
                <button
                  onClick={() => navigate(s.index + 1)}
                  disabled={s.index === 1}
                >
                  Sonraki görev
                </button>
                <button
                  className="button button-primary"
                  onClick={sectionStart}
                >
                  Yazmayı bitir
                </button>
              </div>
            </>
          ) : (
            <>
              {nav("Konuşma görevleri gezgini")}
              <h3 className="pp-question">{task.title} · bağımsız anlatım</h3>
              <p>{task.prompt}</p>
              <p>
                Bu görev etkileşimli konuşma değildir. En fazla 2 başarılı kayıt
                alınabilir. Kayıt ağ üzerinden gönderilmez.
              </p>
              {privacy}
              {s.audio[task.id] && (
                <>
                  <audio
                    controls
                    src={audioURL[task.id] ?? s.audio[task.id].data}
                    aria-label="Kaydedilmiş yanıt"
                  />
                  <button
                    className="button button-light"
                    onClick={() => {
                      revokeAudio(task.id);
                      dispatch({ type: "DELETE_AUDIO", id: task.id });
                    }}
                  >
                    <Trash2 /> Kaydı sil ve yeniden kaydet
                  </button>
                </>
              )}
              {recording === task.id ? (
                <div className="pp-recording" role="status">
                  Kayıt sürüyor · {elapsed}s / 180s{" "}
                  <button onClick={stopMedia}>Kaydı durdur</button>
                </div>
              ) : (
                <button
                  className="button button-light"
                  disabled={
                    savingRecording ||
                    s.recordingUsed.filter(x => x === task.id).length >= 2
                  }
                  onClick={() => startRecording(task.id)}
                >
                  <Mic /> Mikrofonla kayda başla (
                  {s.recordingUsed.filter(x => x === task.id).length}/2
                  başarılı)
                </button>
              )}
              {savingRecording && (
                <p role="status">Kayıt yerel olarak kaydediliyor…</p>
              )}
              {micError && <p role="alert">{micError}</p>}
              <div className="pp-controls">
                <button
                  onClick={() => navigate(s.index - 1)}
                  disabled={!s.index}
                >
                  Önceki görev
                </button>
                <button
                  onClick={() => navigate(s.index + 1)}
                  disabled={s.index === 1}
                >
                  Sonraki görev
                </button>
                <button
                  className="button button-primary"
                  disabled={!!recording || savingRecording}
                  onClick={sectionStart}
                >
                  Konuşmayı bitir
                </button>
              </div>
            </>
          )}
        </article>
      )}
    </section>
  );
}
