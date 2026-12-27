import { useEffect, useState } from "react";
import { ArrowRight, Check, Download, Trash2 } from "lucide-react";
import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import styles from "./Profile.module.css";

type Preferences = { nickname: string; learningGoal: string; targetLevel: string; notificationOptIn: boolean; visibility: "private" | "classmates" };
const defaults: Preferences = { nickname: "", learningGoal: "", targetLevel: "", notificationOptIn: false, visibility: "private" };

export default function Profile() {
  const { isAuthenticated, loading, logout } = useAuth();
  const profile = trpc.academy.profile.mine.useQuery(undefined, { enabled: isAuthenticated, retry: false });
  const saveProfile = trpc.academy.profile.update.useMutation({ onSuccess: () => profile.refetch() });
  const exportData = trpc.academy.profile.export.useQuery(undefined, { enabled: false, retry: false });
  const deleteAccount = trpc.academy.profile.delete.useMutation({ onSuccess: () => logout() });
  const [preferences, setPreferences] = useState<Preferences>(defaults);
  const [deleteConfirmation, setDeleteConfirmation] = useState("");

  useEffect(() => {
    if (!profile.data) return;
    setPreferences({
      nickname: profile.data.nickname ?? "",
      learningGoal: profile.data.learningGoal ?? "",
      targetLevel: profile.data.targetLevel ?? "",
      notificationOptIn: Boolean(profile.data.notificationOptIn),
      visibility: profile.data.visibility === "classmates" ? "classmates" : "private",
    });
  }, [profile.data]);

  if (loading) return <main className={styles.page}><p role="status">Checking your sign-in…</p></main>;
  if (!isAuthenticated) return <main className={styles.page}><section className={styles.card} aria-labelledby="profile-login-title"><p className={styles.eyebrow}>Your account</p><h1 id="profile-login-title">Your profile</h1><p>Sign in to update preferences and manage your account data.</p><button className={styles.primary} type="button" onClick={() => startLogin("/profil")}>Sign in <ArrowRight size={16} /></button></section></main>;

  const update = <K extends keyof Preferences>(key: K, value: Preferences[K]) => setPreferences((current) => ({ ...current, [key]: value }));
  const save = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    saveProfile.mutate({
      nickname: preferences.nickname.trim() || null,
      learningGoal: preferences.learningGoal.trim() || null,
      targetLevel: preferences.targetLevel ? preferences.targetLevel as "A1" | "A2" | "B1" | "B2" | "C1" : null,
      notificationOptIn: preferences.notificationOptIn,
      visibility: preferences.visibility,
    });
  };
  const downloadData = async () => {
    const result = await exportData.refetch();
    if (result.data) {
      const blob = new Blob([JSON.stringify(result.data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "turkce-akademi-account-data.json";
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  return <main className={styles.page}>
    <section className={styles.card} aria-labelledby="profile-title">
      <div className={styles.heading}><div><p className={styles.eyebrow}>Account preferences</p><h1 id="profile-title">Your profile</h1></div><span className={styles.badge}>Private by default</span></div>
      <p className={styles.notice}>Your preferences are saved to your account. Your profile is private unless you choose to share it with classmates.</p>
      {profile.isLoading ? <p role="status">Loading your preferences…</p> : profile.isError ? <p role="alert">We couldn’t load your profile. Refresh the page to try again.</p> : <form onSubmit={save}>
        <label>Display name<input autoComplete="nickname" maxLength={80} minLength={2} value={preferences.nickname} onChange={(event) => update("nickname", event.target.value)} /></label>
        <label>Learning goal<input maxLength={240} value={preferences.learningGoal} onChange={(event) => update("learningGoal", event.target.value)} placeholder="For example: speak more comfortably with my partner’s family" /></label>
        <label>Target level<select value={preferences.targetLevel} onChange={(event) => update("targetLevel", event.target.value)}><option value="">Not sure yet</option>{["A1", "A2", "B1", "B2", "C1"].map((level) => <option key={level}>{level}</option>)}</select></label>
        <p className={styles.languageNote}>The learner interface is currently available in English. Turkish examples and learning material are included throughout the lessons.</p>
        <label>Profile visibility<select value={preferences.visibility} onChange={(event) => update("visibility", event.target.value as "private" | "classmates")}><option value="private">Private</option><option value="classmates">Classmates can see my profile</option></select></label>
        <label><span>Email updates</span><span className={styles.checkboxRow}><input type="checkbox" checked={preferences.notificationOptIn} onChange={(event) => update("notificationOptIn", event.target.checked)} /> Send me learning and service updates</span></label>
        <div className={styles.actions}><button className={styles.primary} type="submit" disabled={saveProfile.isPending}>{saveProfile.isPending ? "Saving…" : "Save preferences"}</button>{saveProfile.isSuccess && <span role="status" className={styles.saved}><Check size={15} /> Saved to your account</span>}</div>
        {saveProfile.isError && <p role="alert">Your changes were not saved. Please check your connection and try again.</p>}
      </form>}
    </section>
    <section className={styles.card} aria-labelledby="data-title"><p className={styles.eyebrow}>Your data</p><h2 id="data-title">Download or delete your account data</h2><p>Downloads include the data currently stored for your account. Account deletion removes your account and associated learning data.</p><div className={styles.actions}><button className={styles.primary} type="button" onClick={downloadData} disabled={exportData.isFetching}><Download size={16} /> {exportData.isFetching ? "Preparing download…" : "Download my data"}</button>{exportData.isError && <span role="alert">We couldn’t prepare your download. Try again.</span>}</div>
      <form onSubmit={(event) => { event.preventDefault(); if (deleteConfirmation === "DELETE MY ACCOUNT") deleteAccount.mutate({ confirmation: "DELETE MY ACCOUNT" }); }}><label>To delete your account, type <code>DELETE MY ACCOUNT</code><input value={deleteConfirmation} onChange={(event) => setDeleteConfirmation(event.target.value)} autoComplete="off" /></label><button className={`${styles.primary} ${styles.danger}`} type="submit" disabled={deleteConfirmation !== "DELETE MY ACCOUNT" || deleteAccount.isPending}><Trash2 size={16} /> {deleteAccount.isPending ? "Deleting…" : "Delete account"}</button>{deleteAccount.isError && <p role="alert">We couldn’t delete the account. Please contact support before trying again.</p>}</form>
    </section>
  </main>;
}
