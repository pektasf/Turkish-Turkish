import { useState } from "react";
import { ArrowRight, CalendarDays, Clock3, MessageCircle, ShieldCheck, UsersRound } from "lucide-react";
import { SAMPLE_LESSON_ROUTE } from "../features/learning/learningUrl";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import styles from "./ProductExperience.module.css";

const spaces = [
  { icon: UsersRound, title: "Level groups", body: "Learners at a similar level ask questions, share short tasks, and help one another kindly.", state: "Invited pilot", detail: "A1–C1 levels" },
  { icon: MessageCircle, title: "Questions and answers", body: "Ask about a word, suffix, or everyday phrase with an example and context. Teacher replies will be clearly marked.", state: "Moderation in design", detail: "Text based" },
  { icon: CalendarDays, title: "Speaking clubs", body: "Meet a small group around one theme. Each event will show its level, duration, host, capacity, and terms in advance.", state: "Schedule not open", detail: "Per session / membership credit" },
];

const clubSteps = [
  { n: "01", title: "Choose your level", body: "Find a suitable group, such as A1/A2 or B1+." },
  { n: "02", title: "Preview the topic", body: "Get ready with a short vocabulary set and speaking prompts." },
  { n: "03", title: "Join a small group", body: "Take part in short activities where everyone gets to speak." },
  { n: "04", title: "Take the next step", body: "Review what you learned with session notes and suggestions." },
];

function MemberCommunity() {
  const { user } = useAuth();
  const channels = trpc.community.channels.useQuery(undefined, { retry: false });
  const moderationQueue = trpc.community.moderationQueue.useQuery(undefined, { retry: false });
  const [selectedChannelId, setSelectedChannelId] = useState<number | null>(null);
  const [postDraft, setPostDraft] = useState("");
  const [commentDrafts, setCommentDrafts] = useState<Record<number, string>>({});
  const [reportTarget, setReportTarget] = useState<number | null>(null);
  const [reportReason, setReportReason] = useState<"spam" | "harassment" | "hate_or_abuse" | "sexual_content" | "other">("other");
  const [notice, setNotice] = useState("");
  const activeChannelId = selectedChannelId ?? channels.data?.[0]?.channel.id ?? null;
  const posts = trpc.community.posts.useQuery({ channelId: activeChannelId ?? 0 }, { enabled: activeChannelId !== null, retry: false });
  const comments = trpc.community.comments.useQuery({ channelId: activeChannelId ?? 0 }, { enabled: activeChannelId !== null, retry: false });
  const blocks = trpc.community.myBlocks.useQuery(undefined, { retry: false });
  const createPost = trpc.community.createPost.useMutation({ onSuccess: () => { setPostDraft(""); setNotice("Your post was shared with this class channel."); void posts.refetch(); } });
  const createComment = trpc.community.createComment.useMutation({ onSuccess: (_result, input) => { setCommentDrafts((current) => ({ ...current, [input.postId]: "" })); setNotice("Your reply was added."); void comments.refetch(); } });
  const report = trpc.community.report.useMutation({ onSuccess: () => { setReportTarget(null); setNotice("Your report was sent to the moderation team."); } });
  const block = trpc.community.block.useMutation({ onSuccess: () => { setNotice("This learner is now blocked. Their posts and replies are hidden from you."); void posts.refetch(); void comments.refetch(); void blocks.refetch(); } });
  const unblock = trpc.community.unblock.useMutation({ onSuccess: () => { setNotice("The learner was unblocked."); void blocks.refetch(); void posts.refetch(); void comments.refetch(); } });
  const postIds = new Set((posts.data ?? []).map((post) => post.id));

  return <section className={styles.memberCommunity} aria-labelledby="member-community-title"><div className={styles.container}>
        <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Your class spaces</p><h2 id="member-community-title">Practise with<br /><em>your learning group.</em></h2></div><p>Only active members of a class can open its channels. Posts and replies are private to that group and can be reported to a moderator.</p></div>
    {channels.isLoading ? <p role="status">Loading your class spaces…</p> : channels.isError ? <p className={styles.formError} role="alert">We couldn’t load your class spaces. Try again later.</p> : !channels.data?.length ? <div className={styles.communityEmpty}><UsersRound size={21} /><div><b>You are not in an active class channel yet.</b><p>Ask about the invited speaking-club pilot below. A request does not create membership or reserve a place.</p></div></div> : <div className={styles.memberCommunityGrid}>
      <aside className={styles.channelList} aria-label="Your class channels"><h3>Your channels</h3>{channels.data.map(({ channel }) => <button type="button" key={channel.id} aria-pressed={activeChannelId === channel.id} className={activeChannelId === channel.id ? styles.channelActive : ""} onClick={() => { setSelectedChannelId(channel.id); setNotice(""); }}>{channel.name}</button>)}{!moderationQueue.error && <a className={styles.moderationLink} href="/moderasyon">Review class reports <ArrowRight size={14} /></a>}<details className={styles.blockList}><summary>Blocked learners ({blocks.data?.length ?? 0})</summary>{blocks.data?.length ? blocks.data.map((entry) => <button type="button" key={entry.targetUserId} onClick={() => unblock.mutate({ targetUserId: entry.targetUserId })}>Unblock learner <ArrowRight size={13} /></button>) : <p>You have not blocked anyone.</p>}</details></aside>
      <div className={styles.channelContent}>{notice && <p className={styles.formNotice} role="status">{notice}</p>}
        <form className={styles.postComposer} onSubmit={(event) => { event.preventDefault(); if (activeChannelId) createPost.mutate({ channelId: activeChannelId, body: postDraft }); }}><label htmlFor="community-post">Share a question or a small learning win</label><textarea id="community-post" value={postDraft} onChange={(event) => setPostDraft(event.target.value)} maxLength={2000} rows={3} placeholder="Keep it kind, useful, and related to learning Turkish…" required /><div><small>{postDraft.length}/2000</small><button className={styles.primaryButton} type="submit" disabled={!postDraft.trim() || createPost.isPending}>{createPost.isPending ? "Sharing…" : "Share with this group"}</button></div>{createPost.isError && <p className={styles.formError} role="alert">Your post could not be shared. Check that you still have access to this class channel.</p>}</form>
        {posts.isLoading ? <p role="status">Loading posts…</p> : posts.isError ? <p className={styles.formError} role="alert">We couldn’t load posts for this channel.</p> : !posts.data?.length ? <div className={styles.communityEmpty}><MessageCircle size={20} /><div><b>This channel is ready for its first post.</b><p>Share a question, a practice prompt, or something you learned today.</p></div></div> : <div className={styles.postList}>{posts.data.map((post) => <article className={styles.memberPost} key={post.id}><div className={styles.postHeader}><span>Learner · {new Date(post.createdAt).toLocaleDateString("en-US")}</span>{user?.id !== post.authorId && <><button type="button" onClick={() => setReportTarget(reportTarget === post.id ? null : post.id)}>Report</button><button type="button" onClick={() => block.mutate({ targetUserId: post.authorId })}>Block learner</button></>}</div><p>{post.body}</p>{reportTarget === post.id && <form className={styles.reportForm} onSubmit={(event) => { event.preventDefault(); report.mutate({ targetType: "post", targetId: post.id, reason: reportReason }); }}><label>Why are you reporting this post?<select value={reportReason} onChange={(event) => setReportReason(event.target.value as typeof reportReason)}><option value="spam">Spam</option><option value="harassment">Harassment</option><option value="hate_or_abuse">Hate or abuse</option><option value="sexual_content">Sexual content</option><option value="other">Other</option></select></label><button type="submit" disabled={report.isPending}>Send report</button></form>}{comments.data?.filter((comment) => comment.postId === post.id && postIds.has(post.id)).map((comment) => <div className={styles.comment} key={comment.id}><b>Learner</b><p>{comment.body}</p>{user?.id !== comment.authorId && <><button type="button" onClick={() => report.mutate({ targetType: "comment", targetId: comment.id, reason: "other" })}>Report reply</button><button type="button" onClick={() => block.mutate({ targetUserId: comment.authorId })}>Block learner</button></>}</div>)}<form className={styles.replyForm} onSubmit={(event) => { event.preventDefault(); const body = commentDrafts[post.id]?.trim(); if (body) createComment.mutate({ postId: post.id, body }); }}><label className="visually-hidden" htmlFor={`reply-${post.id}`}>Reply to this post</label><input id={`reply-${post.id}`} value={commentDrafts[post.id] ?? ""} onChange={(event) => setCommentDrafts((current) => ({ ...current, [post.id]: event.target.value }))} maxLength={1000} placeholder="Write a kind, helpful reply…" /><button type="submit" disabled={!commentDrafts[post.id]?.trim() || createComment.isPending}>Reply</button></form>{createComment.isError && <p className={styles.formError} role="alert">Your reply could not be added. Check your access and try again.</p>}{report.isError && <p className={styles.formError} role="alert">We couldn’t send your report. Try again.</p>}</article>)}</div>}
      </div>
    </div>}
    <p className={styles.communitySafety}><ShieldCheck size={16} /> Be respectful. Do not share private information or other people’s recordings. Use report or block if something feels unsafe.</p>
  </div></section>;
}

export default function CommunityPreview() {
  const auth = useAuth();
  const [interestSent, setInterestSent] = useState(false);
  const interest = trpc.applications.create.useMutation({ onSuccess: () => setInterestSent(true) });
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Use Turkish together</p>
          <h1>Learn on your own.<br /><em>Speak together.</em></h1>
          <p className={styles.lead}>The community is being designed for safe practice with learners at a similar level. Speaking clubs will begin as small groups with a clear topic and transparent participation terms.</p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href={SAMPLE_LESSON_ROUTE}>Try a free sample lesson <ArrowRight size={17} /></a>
            <a className={styles.textLink} href="/uyelik">Explore membership and clubs</a>
          </div>
        </div>
      </header>

      {!auth.loading && auth.isAuthenticated && <MemberCommunity />}

      <section className={styles.section} aria-labelledby="community-spaces-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>How the community adds value</p><h2 id="community-spaces-title">Real practice<br /><em>in a safe space.</em></h2></div>
            <p>The first step is invited, level-based small groups. Membership and club participation are separate; access and payment terms for each space will be shown clearly.</p>
          </div>
          <div className={styles.offerGrid}>
            {spaces.map(({ icon: Icon, title, body, state, detail }) => (
              <article key={title} className={styles.offerCard}>
                <span className={styles.communityIcon}><Icon size={20} aria-hidden="true" /></span>
                <div className={styles.offerTop}><span>{detail}</span><span className={styles.status}><i aria-hidden="true" />{state}</span></div>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.valueSection} aria-labelledby="club-flow-title">
        <div className={styles.container}>
          <div className={styles.valueIntro}><p className={styles.eyebrow}>Speaking club format</p><h2 id="club-flow-title">Easy to join,<br /><em>clear conditions.</em></h2><p>This is the planned format. Scheduling, purchasing, and reservations are not open yet. Live sessions will launch when teaching and moderation capacity are ready.</p></div>
          <div className={styles.clubStepList}>
            {clubSteps.map((step) => <article key={step.n}><span aria-hidden="true">{step.n}</span><div><b>{step.title}</b><p>{step.body}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="community-safety-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>Community safety</p><h2 id="community-safety-title">People should feel safe<br /><em>while they practise.</em></h2></div>
            <p>Before any social feature opens, reporting, blocking, moderation queues, decision records, and access controls will be implemented as working flows.</p>
          </div>
          <div className={styles.valueList}>
            <article><ShieldCheck size={20} aria-hidden="true" /><div><b>Report content or behaviour</b><p>Members can report posts and replies. Reports go to the moderation workflow for review.</p></div></article>
            <article><UsersRound size={20} aria-hidden="true" /><div><b>Spaces visible to the right group</b><p>Channel membership is checked on the server. Knowing a link does not grant access.</p></div></article>
            <article><Clock3 size={20} aria-hidden="true" /><div><b>Clear capacity and cancellation terms</b><p>When booking opens, time zone, availability, attendance, and cancellation terms will be shown.</p></div></article>
          </div>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href="/uyelik">Compare learning options <ArrowRight size={16} /></a>
            <a className={styles.sectionLink} href="/dersler">Explore level courses</a>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="pilot-interest-title">
        <div className={styles.container}>
          <div className={styles.interestPanel}>
            {interestSent ? <div role="status"><p className={styles.eyebrow}>Request received</p><h2 id="pilot-interest-title">Thanks for your interest.</h2><p>This is an enquiry, not a confirmed place or payment. We’ll review your level and goal and follow up with the next step.</p></div> : <>
              <div><p className={styles.eyebrow}>Help shape the first club</p><h2 id="pilot-interest-title">Tell us what you want to practise.</h2><p>Leave your details to hear about a suitable pilot. No payment is taken and no place is booked by submitting this form.</p></div>
              <form className={styles.interestForm} onSubmit={(event) => { event.preventDefault(); const form = new FormData(event.currentTarget); interest.mutate({ name: String(form.get("name") || ""), email: String(form.get("email") || ""), level: String(form.get("level") || ""), goal: "Speaking club pilot", note: String(form.get("note") || "") }); }}>
                <label>Your name<input name="name" autoComplete="name" minLength={2} maxLength={160} required /></label>
                <label>Email address<input name="email" type="email" autoComplete="email" maxLength={320} required /></label>
                <label>Your Turkish level<select name="level" defaultValue="" required><option value="" disabled>Choose a level</option><option value="A1 — Beginner">A1 — Beginner</option><option value="A2 — Elementary">A2 — Elementary</option><option value="B1 — Intermediate">B1 — Intermediate</option><option value="Not sure yet">Not sure yet</option></select></label>
                <label>What would you like to practise?<textarea name="note" rows={3} maxLength={1000} placeholder="For example, meeting your partner’s family" /></label>
                <button className={styles.primaryButton} type="submit" disabled={interest.isPending}>{interest.isPending ? "Sending…" : "Ask about the pilot"} <ArrowRight size={16} /></button>
                {interest.isError && <p className={styles.formError} role="alert">We couldn’t send your request. Check your connection and try again.</p>}
              </form>
            </>}
          </div>
        </div>
      </section>
    </main>
  );
}
