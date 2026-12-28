import { z } from "zod";

export const profileUpdateSchema = z.object({
  nickname: z.string().trim().min(2).max(80).nullable().optional(),
  learningGoal: z.string().trim().max(240).nullable().optional(),
  targetLevel: z.enum(["A1", "A2", "B1", "B2", "C1"]).nullable().optional(),
  uiLocale: z.enum(["tr", "en"]).optional(),
  notificationOptIn: z.boolean().optional(),
  visibility: z.enum(["private", "classmates"]).optional(),
}).strict();

export const deleteProfileSchema = z.object({
  confirmation: z.literal("DELETE MY ACCOUNT"),
}).strict();

export const guestMergeSchema = z.object({
  progress: z.array(z.object({
    lessonId: z.string().trim().min(1).max(80),
    activityId: z.string().trim().min(1).max(120).nullable().optional(),
    status: z.enum(["in_progress", "needs_review"]).default("in_progress"),
    contentVersion: z.string().trim().min(1).max(40).default("v1"),
  }).strict()).max(50),
}).strict();

export const teacherFeedbackSchema = z.object({
  learnerId: z.number().int().positive(),
  evidenceId: z.number().int().positive().nullable().optional(),
  skill: z.enum(["reading", "listening", "writing", "speaking"]),
  criterion: z.string().trim().min(1).max(120),
  body: z.string().trim().min(1).max(2000),
}).strict();

export const learnerProgressSchema = z.object({
  lessonId: z.string().trim().min(1).max(80),
  activityId: z.string().trim().min(1).max(120).nullable().optional(),
  status: z.enum(["in_progress", "needs_review"]).default("in_progress"),
  lastAttemptId: z.string().trim().min(1).max(80).nullable().optional(),
  reviewDueAt: z.coerce.date().nullable().optional(),
  contentVersion: z.string().trim().min(1).max(40).default("v1"),
}).strict();

export const reviewScheduleSchema = z.object({
  lessonId: z.string().trim().min(1).max(80),
  activityId: z.string().trim().min(1).max(120).nullable().optional(),
  outcome: z.enum(["again", "hard", "good"]),
}).strict();

export const skillEvidenceSchema = z.object({
  lessonId: z.string().trim().min(1).max(80),
  activityId: z.string().trim().min(1).max(120),
  attemptId: z.string().trim().min(1).max(80),
  skill: z.enum(["reading", "listening", "writing", "speaking"]),
  criterion: z.string().trim().min(1).max(120),
  status: z.literal("needs_review").default("needs_review"),
  rubricVersion: z.string().trim().min(1).max(40),
  contentVersion: z.string().trim().min(1).max(40),
  evidenceRef: z.string().trim().max(255).nullable().optional(),
  reviewDueAt: z.coerce.date().nullable().optional(),
}).strict();

export const learningEventSchema = z.object({
  idempotencyKey: z.string().trim().min(8).max(120),
  lessonId: z.string().trim().min(1).max(80).nullable().optional(),
  activityId: z.string().trim().min(1).max(120).nullable().optional(),
  attemptId: z.string().trim().min(1).max(80).nullable().optional(),
  eventType: z.enum(["lesson_started", "activity_started", "activity_completed", "review_scheduled"]),
  skill: z.enum(["reading", "listening", "writing", "speaking"]).nullable().optional(),
  contentVersion: z.string().trim().max(40).nullable().optional(),
  metadata: z.record(z.string(), z.unknown()).nullable().optional(),
}).strict();

export function assertCatalogLesson(lessonId: string, isKnownLesson: (id: string) => boolean): void {
  if (!isKnownLesson(lessonId)) throw new Error("Lesson is not in the published learning catalog");
}

export function normalizeNullable(value: string | null | undefined): string | null | undefined {
  return value === undefined ? undefined : value || null;
}
