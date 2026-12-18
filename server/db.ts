import { and, desc, eq, isNull, lte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { applications, InsertApplication, InsertLearnerProgress, InsertLessonProgress, InsertProfile, InsertSkillEvidence, InsertTestAttempt, InsertUser, learnerProgress, learningEvents, lessonProgress, profiles, skillEvidence, testAttempts, users } from "../drizzle/schema";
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
