import { and, desc, eq, gt, isNull, lte, sql } from "drizzle-orm";
import { STARTER_LESSON_ID } from "@shared/starterLesson";
import { guestLessonTransfers } from "../drizzle/schema";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { academyPlans, applications, classChannels, classComments, classMemberships, classPosts, communityAuditEvents, communityBlocks, communityReports, InsertApplication, InsertClassComment, InsertClassPost, InsertLearnerProgress, InsertLessonProgress, InsertProfile, InsertSkillEvidence, InsertTeacherFeedback, InsertTestAttempt, InsertUser, learnerProgress, learningEvents, lessonProgress, paymentWebhookEvents, profiles, skillEvidence, teacherAssignments, teacherAuditEvents, teacherFeedback, testAttempts, userEntitlements, users } from "../drizzle/schema";
import { canModerateCommunity } from "./communityPolicy";
import { ENV } from './_core/env';

// The managed database closes a connection after about 340 seconds without
// traffic, and TCP keep-alive does not prevent it. Keep this pool when changing
// the file: it closes idle connections first, so a request after a quiet period
// does not pick up a connection the server already dropped.
const IDLE_TIMEOUT_MS = 240_000;
const CONNECTION_LOST_CODES = new Set(["PROTOCOL_CONNECTION_LOST", "ECONNRESET", "EPIPE"]);

function isConnectionLost(error: unknown): boolean {
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === "string" && CONNECTION_LOST_CODES.has(code);
}

function isReadStatement(query: unknown): boolean {
  const sql = typeof query === "string" ? query : (query as { sql?: unknown } | null)?.sql;
  return typeof sql === "string" && /^\s*(select|show)\b/i.test(sql);
}

function createDb(uri: string) {
  const pool = mysql.createPool({
    uri,
    connectionLimit: 10,
    // mysql2 closes idle connections only when maxIdle is below connectionLimit.
    maxIdle: 5,
    idleTimeout: IDLE_TIMEOUT_MS,
  });

  // Retry a read once on another connection when its connection was lost.
  // Writes are not retried: a lost connection cannot tell whether they applied.
  for (const method of ["query", "execute"] as const) {
    const run = pool[method].bind(pool) as (...args: unknown[]) => Promise<unknown>;
    const runWithRetry = async (...args: unknown[]) => {
      try {
        return await run(...args);
      } catch (error) {
        if (!isReadStatement(args[0]) || !isConnectionLost(error)) throw error;
        return run(...args);
      }
    };
    Object.assign(pool, { [method]: runWithRetry });
  }

  return drizzle(pool);
}

let _db: ReturnType<typeof createDb> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = createDb(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    throw new Error("Database is not available");
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function createApplication(application: InsertApplication) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database is not available");
  }

  const result = await db.insert(applications).values(application);
  return { id: Number(result[0].insertId) };
}

export async function createTestAttempt(attempt: InsertTestAttempt) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database is not available");
  }

  const result = await db.insert(testAttempts).values(attempt);
  return { id: Number(result[0].insertId) };
}

export async function listApplications() {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.select().from(applications).orderBy(desc(applications.createdAt)).limit(100);
}

export async function listTestAttempts() {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.select().from(testAttempts).orderBy(desc(testAttempts.createdAt)).limit(100);
}

export async function listTestAttemptsForUser(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.select().from(testAttempts).where(eq(testAttempts.userId, userId)).orderBy(desc(testAttempts.createdAt)).limit(20);
}

export async function listLessonProgressForUser(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.select().from(lessonProgress).where(eq(lessonProgress.userId, userId)).orderBy(desc(lessonProgress.completedAt));
}

export async function completeLessonForUser(progress: InsertLessonProgress) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.transaction(tx => recordLessonCompletion(tx, progress));
}

type LessonTransaction = Parameters<Parameters<ReturnType<typeof createDb>["transaction"]>[0]>[0];

async function recordLessonCompletion(tx: LessonTransaction, progress: InsertLessonProgress) {
  // Serialize direct and guest completions for one learner, including first insert.
  const [account] = await tx.select({ id: users.id }).from(users)
    .where(eq(users.id, progress.userId)).for("update");
  if (!account) throw new Error("Learner account unavailable");
  const [existing] = await tx.select({ id: lessonProgress.id }).from(lessonProgress).where(and(
    eq(lessonProgress.userId, progress.userId),
    eq(lessonProgress.lessonId, progress.lessonId),
  )).limit(1).for("update");
  if (existing) return { id: existing.id, alreadyCompleted: true };
  const [result] = await tx.insert(lessonProgress).values(progress);
  return { id: Number(result.insertId), alreadyCompleted: false };
}

export async function prepareGuestLesson(transferHash: string, nonceHash: string) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.delete(guestLessonTransfers).where(lte(guestLessonTransfers.expiresAt, sql`CURRENT_TIMESTAMP`));
  await db.insert(guestLessonTransfers).values({
    transferHash,
    nonceHash,
    expiresAt: sql`DATE_ADD(CURRENT_TIMESTAMP, INTERVAL 10 MINUTE)`,
  });
}

export async function claimGuestLesson(transferHash: string, nonceHash: string, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.transaction(async tx => {
    const [transfer] = await tx.select({ claimedBy: guestLessonTransfers.claimedBy })
      .from(guestLessonTransfers).where(and(
        eq(guestLessonTransfers.transferHash, transferHash),
        eq(guestLessonTransfers.nonceHash, nonceHash),
        gt(guestLessonTransfers.expiresAt, sql`CURRENT_TIMESTAMP`),
      )).for("update");
    if (!transfer || (transfer.claimedBy !== null && transfer.claimedBy !== userId)) return null;
    if (transfer.claimedBy === null) {
      await tx.update(guestLessonTransfers).set({ claimedBy: userId, claimedAt: sql`CURRENT_TIMESTAMP` })
        .where(eq(guestLessonTransfers.transferHash, transferHash));
    }
    return recordLessonCompletion(tx, { userId, lessonId: STARTER_LESSON_ID });
  });
}

export async function getProfileForUser(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const result = await db.select().from(profiles).where(eq(profiles.userId, userId)).limit(1);
  return result[0] ?? null;
}

export async function upsertProfileForUser(profile: InsertProfile) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.insert(profiles).values(profile).onDuplicateKeyUpdate({
    set: {
      nickname: profile.nickname,
      learningGoal: profile.learningGoal,
      targetLevel: profile.targetLevel,
      uiLocale: profile.uiLocale,
      notificationOptIn: profile.notificationOptIn,
      visibility: profile.visibility,
      updatedAt: new Date(),
    },
  });
  return getProfileForUser(profile.userId);
}

export async function exportUserData(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const [user, profile, attempts, completedLessons, progress, evidence, events] = await Promise.all([
    db.select({ id: users.id, name: users.name, email: users.email, loginMethod: users.loginMethod, createdAt: users.createdAt }).from(users).where(eq(users.id, userId)).limit(1),
    db.select().from(profiles).where(eq(profiles.userId, userId)).limit(1),
    db.select().from(testAttempts).where(eq(testAttempts.userId, userId)).orderBy(desc(testAttempts.createdAt)),
    db.select().from(lessonProgress).where(eq(lessonProgress.userId, userId)).orderBy(desc(lessonProgress.completedAt)),
    db.select().from(learnerProgress).where(eq(learnerProgress.userId, userId)).orderBy(desc(learnerProgress.updatedAt)),
    db.select().from(skillEvidence).where(eq(skillEvidence.userId, userId)).orderBy(desc(skillEvidence.createdAt)),
    db.select().from(learningEvents).where(eq(learningEvents.userId, userId)).orderBy(desc(learningEvents.createdAt)),
  ]);
  return {
    exportedAt: new Date().toISOString(),
    user: user[0] ?? null,
    profile: profile[0] ?? null,
    attempts,
    completedLessons,
    progress,
    evidence,
    events,
  };
}

export async function deleteUserAccount(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.delete(testAttempts).where(eq(testAttempts.userId, userId));
  await db.delete(users).where(eq(users.id, userId));
  return { deleted: true } as const;
}

export async function listCommunityChannelsForUser(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.select({ channel: classChannels, membership: classMemberships }).from(classChannels)
    .innerJoin(classMemberships, eq(classMemberships.classId, classChannels.classId))
    .where(and(eq(classMemberships.userId, userId), eq(classMemberships.status, "active"), eq(classChannels.status, "active")));
}

async function canUserAccessChannel(userId: number, channelId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const result = await db.select({ id: classChannels.id }).from(classChannels)
    .innerJoin(classMemberships, eq(classMemberships.classId, classChannels.classId))
    .where(and(eq(classChannels.id, channelId), eq(classMemberships.userId, userId), eq(classMemberships.status, "active"), eq(classChannels.status, "active"))).limit(1);
  return Boolean(result[0]);
}

async function canUserModerateChannel(userId: number, channelId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const result = await db.select({ role: classMemberships.role }).from(classChannels)
    .innerJoin(classMemberships, eq(classMemberships.classId, classChannels.classId))
    .where(and(eq(classChannels.id, channelId), eq(classChannels.status, "active"), eq(classMemberships.userId, userId), eq(classMemberships.status, "active"))).limit(1);
  return Boolean(result[0] && canModerateCommunity(result[0].role));
}

async function getCommunityTarget(targetType: "post" | "comment", targetId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  if (targetType === "post") {
    const rows = await db.select({ channelId: classPosts.channelId, authorId: classPosts.authorId, status: classPosts.status, body: classPosts.body })
      .from(classPosts).where(eq(classPosts.id, targetId)).limit(1);
    return rows[0] ? { ...rows[0], parentVisible: true } : null;
  }
  const rows = await db.select({
    channelId: classPosts.channelId,
    authorId: classComments.authorId,
    status: classComments.status,
    body: classComments.body,
    parentVisible: classPosts.status,
  }).from(classComments).innerJoin(classPosts, eq(classPosts.id, classComments.postId))
    .where(eq(classComments.id, targetId)).limit(1);
  return rows[0] ? { ...rows[0], parentVisible: rows[0].parentVisible === "visible" } : null;
}

async function isCommunityPairBlocked(userId: number, targetUserId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const [outgoing, incoming] = await Promise.all([
    db.select({ id: communityBlocks.id }).from(communityBlocks)
      .where(and(eq(communityBlocks.userId, userId), eq(communityBlocks.targetUserId, targetUserId))).limit(1),
    db.select({ id: communityBlocks.id }).from(communityBlocks)
      .where(and(eq(communityBlocks.userId, targetUserId), eq(communityBlocks.targetUserId, userId))).limit(1),
  ]);
  return Boolean(outgoing[0] || incoming[0]);
}

export async function listCommunityPostsForUser(userId: number, channelId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  if (!await canUserAccessChannel(userId, channelId)) return null;
  const [posts, outgoing, incoming] = await Promise.all([
    db.select().from(classPosts).where(and(eq(classPosts.channelId, channelId), eq(classPosts.status, "visible"))).orderBy(desc(classPosts.createdAt)).limit(100),
    db.select({ targetUserId: communityBlocks.targetUserId }).from(communityBlocks).where(eq(communityBlocks.userId, userId)),
    db.select({ userId: communityBlocks.userId }).from(communityBlocks).where(eq(communityBlocks.targetUserId, userId)),
  ]);
  const hiddenAuthors = new Set([...outgoing.map((row) => row.targetUserId), ...incoming.map((row) => row.userId)]);
  return posts.filter((post) => !hiddenAuthors.has(post.authorId));
}

export async function listCommunityCommentsForUser(userId: number, channelId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  if (!await canUserAccessChannel(userId, channelId)) return null;
  const [comments, outgoing, incoming] = await Promise.all([
    db.select({ comment: classComments }).from(classComments)
      .innerJoin(classPosts, eq(classComments.postId, classPosts.id))
      .where(and(eq(classPosts.channelId, channelId), eq(classPosts.status, "visible"), eq(classComments.status, "visible")))
      .orderBy(classComments.createdAt).limit(500),
    db.select({ targetUserId: communityBlocks.targetUserId }).from(communityBlocks).where(eq(communityBlocks.userId, userId)),
    db.select({ userId: communityBlocks.userId }).from(communityBlocks).where(eq(communityBlocks.targetUserId, userId)),
  ]);
  const hiddenAuthors = new Set([...outgoing.map((row) => row.targetUserId), ...incoming.map((row) => row.userId)]);
  return comments.map((row) => row.comment).filter((comment) => !hiddenAuthors.has(comment.authorId));
}

export async function createCommunityPostForUser(post: InsertClassPost) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  if (!await canUserAccessChannel(post.authorId, post.channelId)) return null;
  const result = await db.insert(classPosts).values(post);
  return { id: Number(result[0].insertId) };
}

export async function createCommunityCommentForUser(comment: InsertClassComment) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const post = await db.select({ channelId: classPosts.channelId, authorId: classPosts.authorId }).from(classPosts)
    .where(and(eq(classPosts.id, comment.postId), eq(classPosts.status, "visible"))).limit(1);
  if (!post[0] || !await canUserAccessChannel(comment.authorId, post[0].channelId)) return null;
  if (await isCommunityPairBlocked(comment.authorId, post[0].authorId)) return null;
  const result = await db.insert(classComments).values(comment);
  return { id: Number(result[0].insertId) };
}

export async function listCommunityBlocksForUser(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.select({ targetUserId: communityBlocks.targetUserId, createdAt: communityBlocks.createdAt })
    .from(communityBlocks).where(eq(communityBlocks.userId, userId)).orderBy(desc(communityBlocks.createdAt));
}

export async function createCommunityBlockForUser(userId: number, targetUserId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  if (userId === targetUserId) return null;
  const target = await db.select({ id: users.id }).from(users).where(eq(users.id, targetUserId)).limit(1);
  if (!target[0]) return null;
  const existing = await db.select({ id: communityBlocks.id }).from(communityBlocks)
    .where(and(eq(communityBlocks.userId, userId), eq(communityBlocks.targetUserId, targetUserId))).limit(1);
  if (existing[0]) return { id: existing[0].id, alreadyBlocked: true };
  const result = await db.insert(communityBlocks).values({ userId, targetUserId });
  return { id: Number(result[0].insertId), alreadyBlocked: false };
}

export async function removeCommunityBlockForUser(userId: number, targetUserId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const result = await db.delete(communityBlocks).where(and(eq(communityBlocks.userId, userId), eq(communityBlocks.targetUserId, targetUserId)));
  return { unblocked: Number(result[0].affectedRows) > 0 };
}

export async function createCommunityReportForUser(input: {
  reporterId: number;
  targetType: "post" | "comment";
  targetId: number;
  reason: "spam" | "harassment" | "hate_or_abuse" | "sexual_content" | "other";
}) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const target = await getCommunityTarget(input.targetType, input.targetId);
  if (!target || target.status !== "visible" || !target.parentVisible || target.authorId === input.reporterId) return null;
  if (!await canUserAccessChannel(input.reporterId, target.channelId)) return null;
  const existing = await db.select({ id: communityReports.id }).from(communityReports).where(and(
    eq(communityReports.reporterId, input.reporterId),
    eq(communityReports.targetType, input.targetType),
    eq(communityReports.targetId, input.targetId),
  )).limit(1);
  if (existing[0]) return { id: existing[0].id, alreadyReported: true };
  const result = await db.insert(communityReports).values({
    reporterId: input.reporterId,
    targetType: input.targetType,
    targetId: input.targetId,
    reason: input.reason,
    status: "open",
  });
  return { id: Number(result[0].insertId), alreadyReported: false };
}

export async function listCommunityReportsForModerator(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const channels = await listCommunityChannelsForUser(userId);
  if (!channels.some(({ membership }) => canModerateCommunity(membership.role))) return null;
  const reports = await db.select().from(communityReports).where(eq(communityReports.status, "open"))
    .orderBy(desc(communityReports.createdAt)).limit(100);
  const visible = await Promise.all(reports.map(async (report) => {
    if (report.targetType !== "post" && report.targetType !== "comment") return null;
    const target = await getCommunityTarget(report.targetType, report.targetId);
    if (!target || !await canUserModerateChannel(userId, target.channelId)) return null;
    return { report, target };
  }));
  return visible.filter((item): item is NonNullable<typeof item> => item !== null);
}

export async function resolveCommunityReportForModerator(input: {
  moderatorId: number;
  reportId: number;
  decision: "hide" | "dismiss";
}) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const reports = await db.select().from(communityReports)
    .where(and(eq(communityReports.id, input.reportId), eq(communityReports.status, "open"))).limit(1);
  const report = reports[0];
  if (!report) return null;
  if (report.targetType !== "post" && report.targetType !== "comment") return null;
  const targetType = report.targetType;
  const target = await getCommunityTarget(targetType, report.targetId);
  if (!target || !await canUserModerateChannel(input.moderatorId, target.channelId)) return null;
  const nextStatus = input.decision === "hide" ? "action_taken" : "dismissed";
  await db.transaction(async (tx) => {
    if (input.decision === "hide") {
      if (targetType === "post") await tx.update(classPosts).set({ status: "hidden" }).where(eq(classPosts.id, report.targetId));
      else await tx.update(classComments).set({ status: "hidden" }).where(eq(classComments.id, report.targetId));
    }
    await tx.update(communityReports).set({ status: nextStatus }).where(eq(communityReports.id, report.id));
    await tx.insert(communityAuditEvents).values({
      actorId: input.moderatorId,
      action: input.decision === "hide" ? "report_content_hidden" : "report_dismissed",
      entityType: targetType,
      entityId: report.targetId,
      metadata: JSON.stringify({ reportId: report.id, reason: report.reason }),
    });
  });
  return { id: report.id, status: nextStatus };
}

export async function listTeacherAssignmentsForUser(teacherId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.select().from(teacherAssignments).where(and(eq(teacherAssignments.teacherId, teacherId), eq(teacherAssignments.status, "active"))).orderBy(desc(teacherAssignments.assignedAt));
}

async function getActiveTeacherAssignment(teacherId: number, learnerId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const result = await db.select().from(teacherAssignments).where(and(
    eq(teacherAssignments.teacherId, teacherId),
    eq(teacherAssignments.learnerId, learnerId),
    eq(teacherAssignments.status, "active"),
  )).limit(1);
  return result[0] ?? null;
}

export async function getAssignedLearnerOverview(teacherId: number, learnerId: number) {
  const assignment = await getActiveTeacherAssignment(teacherId, learnerId);
  if (!assignment) return null;
  const [profile, progress, evidence] = await Promise.all([
    getProfileForUser(learnerId),
    listLearnerProgressForUser(learnerId),
    listSkillEvidenceForUser(learnerId),
  ]);
  return { assignment, profile, progress, evidence };
}

export async function listTeacherReviewQueue(teacherId: number) {
  const assignments = await listTeacherAssignmentsForUser(teacherId);
  const rows = await Promise.all(assignments.map(async assignment => ({
    assignment,
    evidence: (await listSkillEvidenceForUser(assignment.learnerId)).filter(item => item.status === "needs_review"),
  })));
  return rows.filter(row => row.evidence.length > 0);
}

export async function createTeacherFeedbackForLearner(feedback: InsertTeacherFeedback) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  if (!await getActiveTeacherAssignment(feedback.teacherId, feedback.learnerId)) return null;
  if (feedback.evidenceId !== null && feedback.evidenceId !== undefined) {
    const evidence = await db.select({ userId: skillEvidence.userId }).from(skillEvidence).where(eq(skillEvidence.id, feedback.evidenceId)).limit(1);
    if (!evidence[0] || evidence[0].userId !== feedback.learnerId) return null;
  }
  const result = await db.insert(teacherFeedback).values(feedback);
  await db.insert(teacherAuditEvents).values({
    teacherId: feedback.teacherId,
    action: "feedback_created",
    learnerId: feedback.learnerId,
    entityId: Number(result[0].insertId),
    metadata: JSON.stringify({ skill: feedback.skill, criterion: feedback.criterion }),
  });
  return { id: Number(result[0].insertId) };
}

export async function listUserEntitlements(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.select({ entitlement: userEntitlements, plan: academyPlans }).from(userEntitlements)
    .innerJoin(academyPlans, eq(academyPlans.id, userEntitlements.planId))
    .where(eq(userEntitlements.userId, userId)).orderBy(desc(userEntitlements.createdAt));
}

export async function recordPaymentWebhookEvent(event: {
  provider: string;
  providerEventId: string;
  eventType: string;
  payload: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const existing = await db.select({ id: paymentWebhookEvents.id, status: paymentWebhookEvents.status }).from(paymentWebhookEvents).where(and(
    eq(paymentWebhookEvents.provider, event.provider),
    eq(paymentWebhookEvents.providerEventId, event.providerEventId),
  )).limit(1);
  if (existing[0]) return { id: existing[0].id, alreadyReceived: true, status: existing[0].status };
  const result = await db.insert(paymentWebhookEvents).values({ ...event, status: "received" });
  return { id: Number(result[0].insertId), alreadyReceived: false, status: "received" as const };
}

export async function listLearnerProgressForUser(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.select().from(learnerProgress).where(eq(learnerProgress.userId, userId)).orderBy(desc(learnerProgress.updatedAt));
}

export async function listReviewQueueForUser(userId: number, now = new Date()) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.select().from(learnerProgress).where(and(
    eq(learnerProgress.userId, userId),
    lte(learnerProgress.reviewDueAt, now),
  )).orderBy(learnerProgress.reviewDueAt).limit(100);
}

export async function upsertLearnerProgressForUser(progress: InsertLearnerProgress) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const conditions = [eq(learnerProgress.userId, progress.userId), eq(learnerProgress.lessonId, progress.lessonId)];
  if (progress.activityId === null || progress.activityId === undefined) {
    conditions.push(isNull(learnerProgress.activityId));
  } else {
    conditions.push(eq(learnerProgress.activityId, progress.activityId));
  }
  const existing = await db.select({ id: learnerProgress.id }).from(learnerProgress).where(and(...conditions)).limit(1);
  if (existing[0]) {
    await db.update(learnerProgress).set({
      status: progress.status,
      lastAttemptId: progress.lastAttemptId,
      reviewDueAt: progress.reviewDueAt,
      reviewCount: progress.reviewCount,
      reviewIntervalDays: progress.reviewIntervalDays,
      contentVersion: progress.contentVersion,
      updatedAt: new Date(),
    }).where(eq(learnerProgress.id, existing[0].id));
    return { id: existing[0].id, alreadyExisted: true };
  }
  const result = await db.insert(learnerProgress).values(progress);
  return { id: Number(result[0].insertId), alreadyExisted: false };
}

export async function createSkillEvidenceForUser(evidence: InsertSkillEvidence) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const existing = await db.select({ id: skillEvidence.id }).from(skillEvidence).where(and(
    eq(skillEvidence.userId, evidence.userId),
    eq(skillEvidence.attemptId, evidence.attemptId),
    eq(skillEvidence.criterion, evidence.criterion),
  )).limit(1);
  if (existing[0]) return { id: existing[0].id, alreadyExisted: true };
  const result = await db.insert(skillEvidence).values(evidence);
  return { id: Number(result[0].insertId), alreadyExisted: false };
}

export async function listSkillEvidenceForUser(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  return db.select().from(skillEvidence).where(eq(skillEvidence.userId, userId)).orderBy(desc(skillEvidence.createdAt)).limit(100);
}

export async function appendLearningEventForUser(event: typeof learningEvents.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const existing = await db.select({ id: learningEvents.id }).from(learningEvents).where(and(
    eq(learningEvents.userId, event.userId),
    eq(learningEvents.idempotencyKey, event.idempotencyKey as string),
  )).limit(1);
  if (existing[0]) return { id: existing[0].id, alreadyExisted: true };
  const result = await db.insert(learningEvents).values(event);
  return { id: Number(result[0].insertId), alreadyExisted: false };
}
