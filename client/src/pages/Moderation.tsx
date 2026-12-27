import { useState } from "react";
import { ArrowLeft, Check, EyeOff, ShieldCheck } from "lucide-react";
import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import styles from "./Moderation.module.css";

const reasonLabels: Record<string, string> = {
  spam: "Spam",
  harassment: "Harassment",
  hate_or_abuse: "Hate or abuse",
  sexual_content: "Sexual content",
  other: "Other concern",
};

export default function Moderation() {
  const auth = useAuth();
  const queue = trpc.community.moderationQueue.useQuery(undefined, { enabled: auth.isAuthenticated, retry: false });
  const [message, setMessage] = useState("");
  const review = trpc.community.reviewReport.useMutation({
    onSuccess: (_result, input) => {
      setMessage(input.decision === "hide" ? "The reported content was hidden." : "The report was dismissed.");
      void queue.refetch();
    },
  });

  if (auth.loading) return <main className={styles.page}><p role="status">Checking your access…</p></main>;
  if (!auth.isAuthenticated) return <main className={styles.page}><section className={styles.accessCard}><ShieldCheck size={24} /><h1>Moderator sign-in required</h1><p>Sign in with the account assigned to moderate a class channel.</p><button type="button" className={styles.button} onClick={() => startLogin("/moderasyon")}>Sign in</button></section></main>;

  return <main className={styles.page}>
    <header className={styles.header}><a href="/topluluk"><ArrowLeft size={16} /> Back to community</a><span><ShieldCheck size={17} /> Class moderation</span></header>
    <section className={styles.content} aria-labelledby="moderation-title">
      <p className={styles.eyebrow}>Private moderator workspace</p>
      <h1 id="moderation-title">Review reported content.</h1>
      <p className={styles.intro}>Only reports from channels you are allowed to moderate appear here. Hiding content removes it from member views and records the decision for review.</p>
      {message && <p className={styles.notice} role="status">{message}</p>}
      {queue.isLoading ? <p role="status">Loading the report queue…</p> : queue.error?.data?.code === "FORBIDDEN" ? <section className={styles.empty}><ShieldCheck size={22} /><h2>No moderator access</h2><p>This account does not have an active owner or moderator assignment for a class channel.</p></section> : queue.isError ? <p className={styles.error} role="alert">The report queue could not be loaded. Please try again later.</p> : queue.data?.length === 0 ? <section className={styles.empty}><Check size={22} /><h2>The queue is clear</h2><p>There are no open reports in the channels assigned to you.</p></section> : <div className={styles.list}>{queue.data?.map(({ report, target }) => <article className={styles.report} key={report.id}>
        <div className={styles.reportMeta}><span>{report.targetType === "post" ? "Post" : "Reply"} · Channel {target.channelId}</span><span>{reasonLabels[report.reason] ?? "Other concern"}</span><time dateTime={new Date(report.createdAt).toISOString()}>{new Date(report.createdAt).toLocaleString("en-US")}</time></div>
        <blockquote>{target.body}</blockquote>
        <p className={styles.reportId}>Report #{report.id}</p>
        <div className={styles.actions}><button type="button" className={styles.hideButton} disabled={review.isPending} onClick={() => review.mutate({ reportId: report.id, decision: "hide" })}><EyeOff size={15} /> Hide content</button><button type="button" className={styles.dismissButton} disabled={review.isPending} onClick={() => review.mutate({ reportId: report.id, decision: "dismiss" })}><Check size={15} /> Dismiss report</button></div>
      </article>)}</div>}
      {review.isError && <p className={styles.error} role="alert">This report could not be resolved. It may have already been reviewed; refresh the queue and try again.</p>}
    </section>
  </main>;
}
