import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import styles from "./Profile.module.css";

export type ProfilePreferences = {
  nickname: string;
  learningGoal: string;
  targetLevel: string;
  uiLocale: string;
};

export const PROFILE_PREVIEW_KEY = "turkce-akademi-profile-preview-v1";
const emptyPreferences: ProfilePreferences = { nickname: "", learningGoal: "", targetLevel: "", uiLocale: "" };

export function readProfilePreview(storage: Pick<Storage, "getItem">): ProfilePreferences {
  try {
    const saved = storage.getItem(PROFILE_PREVIEW_KEY);
    if (!saved) return { ...emptyPreferences };
    const parsed = JSON.parse(saved) as Partial<ProfilePreferences>;
    return {
      nickname: typeof parsed.nickname === "string" ? parsed.nickname : "",
      learningGoal: typeof parsed.learningGoal === "string" ? parsed.learningGoal : "",
      targetLevel: typeof parsed.targetLevel === "string" ? parsed.targetLevel : "",
      uiLocale: typeof parsed.uiLocale === "string" ? parsed.uiLocale : "",
    };
  } catch {
    return { ...emptyPreferences };
  }
}

export default function Profile() {
  const { isAuthenticated, loading } = useAuth();
  const [preferences, setPreferences] = useState<ProfilePreferences>(emptyPreferences);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isAuthenticated) setPreferences(readProfilePreview(window.localStorage));
  }, [isAuthenticated]);

  if (loading) return <main className={styles.page}><p role="status">Oturum durumu kontrol ediliyor…</p></main>;
  if (!isAuthenticated) return <main className={styles.page}>
    <section className={styles.card} aria-labelledby="profile-login-title">
      <p className={styles.eyebrow}>Üye alanı · Önizleme</p>
      <h1 id="profile-login-title">Profilini görüntüle</h1>
      <p>Profil tercihleri önizlemesini görmek için giriş yap.</p>
      <button className={styles.primary} type="button" onClick={() => startLogin("/profil")}>Giriş yap <ArrowRight size={16} /></button>
    </section>
  </main>;

  function update<K extends keyof ProfilePreferences>(key: K, value: ProfilePreferences[K]) {
    setPreferences(current => ({ ...current, [key]: value }));
    setSaved(false);
  }

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      window.localStorage.setItem(PROFILE_PREVIEW_KEY, JSON.stringify(preferences));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }

  return <main className={styles.page}>
    <section className={styles.card} aria-labelledby="profile-title">
      <div className={styles.heading}>
        <div><p className={styles.eyebrow}>Hesap tercihleri · Önizleme</p><h1 id="profile-title">Profilin</h1></div>
        <span className={styles.badge}>Önizleme</span>
      </div>
      <p className={styles.notice}>Bu önizleme tercihleri yalnızca bu tarayıcıda saklar; hesaba eşitlenmez.</p>
      <form onSubmit={save}>
        <label>Takma ad<input autoComplete="nickname" maxLength={40} value={preferences.nickname} onChange={event => update("nickname", event.target.value)} /></label>
        <label>Öğrenme hedefi<input maxLength={120} value={preferences.learningGoal} onChange={event => update("learningGoal", event.target.value)} /></label>
        <label>Hedef seviye<select value={preferences.targetLevel} onChange={event => update("targetLevel", event.target.value)}><option value="">Seç</option>{["A1", "A2", "B1", "B2", "C1"].map(level => <option key={level}>{level}</option>)}</select></label>
        <label>Arayüz dili<select value={preferences.uiLocale} onChange={event => update("uiLocale", event.target.value)}><option value="">Seç</option><option value="tr">Türkçe</option><option value="en">English</option></select></label>
        <div className={styles.actions}><button className={styles.primary} type="submit">Tercihleri bu tarayıcıda kaydet</button>{saved && <span role="status" className={styles.saved}><Check size={15} /> Bu tarayıcıya kaydedildi</span>}</div>
      </form>
    </section>
  </main>;
}
