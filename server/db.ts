import { and, desc, eq, isNull, lte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { academyPlans, applications, classChannels, classComments, classMemberships, classPosts, InsertApplication, InsertClassComment, InsertClassPost, InsertLearnerProgress, InsertLessonProgress, InsertProfile, InsertSkillEvidence, InsertTeacherFeedback, InsertTestAttempt, InsertUser, learnerProgress, learningEvents, lessonProgress, paymentWebhookEvents, profiles, skillEvidence, teacherAssignments, teacherAuditEvents, teacherFeedback, testAttempts, userEntitlements, users } from "../drizzle/schema";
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
  const existing = await db.select({ id: lessonProgress.id }).from(lessonProgress).where(and(
    eq(lessonProgress.userId, progress.userId),
    eq(lessonProgress.lessonId, progress.lessonId),
  )).limit(1);
  if (existing[0]) return { id: existing[0].id, alreadyCompleted: true };
  const result = await db.insert(lessonProgress).values(progress).onDuplicateKeyUpdate({
    set: { completedAt: new Date() },
  });
  if (Number(result[0].insertId) > 0) return { id: Number(result[0].insertId), alreadyCompleted: false };
  const inserted = await db.select({ id: lessonProgress.id }).from(lessonProgress).where(and(
    eq(lessonProgress.userId, progress.userId),
    eq(lessonProgress.lessonId, progress.lessonId),
  )).limit(1);
  return { id: inserted[0]?.id ?? 0, alreadyCompleted: true };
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

export async function listCommunityPostsForUser(userId: number, channelId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  if (!await canUserAccessChannel(userId, channelId)) return null;
  return db.select().from(classPosts).where(and(eq(classPosts.channelId, channelId), eq(classPosts.status, "visible"))).orderBy(desc(classPosts.createdAt)).limit(100);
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
  const post = await db.select({ channelId: classPosts.channelId }).from(classPosts).where(and(eq(classPosts.id, comment.postId), eq(classPosts.status, "visible"))).limit(1);
  if (!post[0] || !await canUserAccessChannel(comment.authorId, post[0].channelId)) return null;
  const result = await db.insert(classComments).values(comment);
  return { id: Number(result[0].insertId) };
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
