import { index, int, mysqlEnum, mysqlTable, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "teacher", "content-editor", "support-readonly", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const applications = mysqlTable("applications", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  level: varchar("level", { length: 80 }).notNull(),
  goal: varchar("goal", { length: 120 }).notNull(),
  note: text("note"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Application = typeof applications.$inferSelect;
export type InsertApplication = typeof applications.$inferInsert;

export const testAttempts = mysqlTable("test_attempts", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull(),
  testType: varchar("testType", { length: 32 }).notNull().default("placement"),
  score: int("score").notNull(),
  totalQuestions: int("totalQuestions").notNull().default(12),
  level: varchar("level", { length: 16 }).notNull(),
  answers: text("answers").notNull(),
  userId: int("userId").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type TestAttempt = typeof testAttempts.$inferSelect;
export type InsertTestAttempt = typeof testAttempts.$inferInsert;

export const lessonProgress = mysqlTable("lesson_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  lessonId: varchar("lessonId", { length: 80 }).notNull(),
  completedAt: timestamp("completedAt").defaultNow().notNull(),
}, table => ({
  userLessonUnique: uniqueIndex("lesson_progress_user_lesson_unique").on(table.userId, table.lessonId),
}));

export type LessonProgress = typeof lessonProgress.$inferSelect;
export type InsertLessonProgress = typeof lessonProgress.$inferInsert;

export const guestLessonTransfers = mysqlTable("guest_lesson_transfers", {
  transferHash: varchar("transferHash", { length: 64 }).primaryKey(),
  nonceHash: varchar("nonceHash", { length: 64 }).notNull().unique(),
  expiresAt: timestamp("expiresAt").notNull(),
  claimedBy: int("claimedBy").references(() => users.id, { onDelete: "cascade" }),
  claimedAt: timestamp("claimedAt"),
}, table => ({
  expiration: index("guest_lesson_transfers_expiration").on(table.expiresAt),
}));

export const profiles = mysqlTable("profiles", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }).unique(),
  nickname: varchar("nickname", { length: 80 }),
  learningGoal: varchar("learningGoal", { length: 240 }),
  targetLevel: varchar("targetLevel", { length: 16 }),
  uiLocale: varchar("uiLocale", { length: 16 }).default("tr").notNull(),
  notificationOptIn: int("notificationOptIn").default(1).notNull(),
  visibility: varchar("visibility", { length: 24 }).default("private").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Profile = typeof profiles.$inferSelect;
export type InsertProfile = typeof profiles.$inferInsert;

export const learnerProgress = mysqlTable("learner_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  lessonId: varchar("lessonId", { length: 80 }).notNull(),
  activityId: varchar("activityId", { length: 120 }),
  status: varchar("status", { length: 24 }).default("in_progress").notNull(),
  lastAttemptId: varchar("lastAttemptId", { length: 80 }),
  reviewDueAt: timestamp("reviewDueAt"),
  reviewCount: int("reviewCount").default(0).notNull(),
  reviewIntervalDays: int("reviewIntervalDays").default(0).notNull(),
  contentVersion: varchar("contentVersion", { length: 40 }).default("v1").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, table => ({
  userLessonActivityUnique: uniqueIndex("learner_progress_user_lesson_activity_unique").on(table.userId, table.lessonId, table.activityId),
}));

export type LearnerProgress = typeof learnerProgress.$inferSelect;
export type InsertLearnerProgress = typeof learnerProgress.$inferInsert;

export const skillEvidence = mysqlTable("skill_evidence", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  lessonId: varchar("lessonId", { length: 80 }).notNull(),
  activityId: varchar("activityId", { length: 120 }).notNull(),
  attemptId: varchar("attemptId", { length: 80 }).notNull(),
  skill: varchar("skill", { length: 24 }).notNull(),
  criterion: varchar("criterion", { length: 120 }).notNull(),
  status: varchar("status", { length: 24 }).default("needs_review").notNull(),
  rubricVersion: varchar("rubricVersion", { length: 40 }).notNull(),
  contentVersion: varchar("contentVersion", { length: 40 }).notNull(),
  evidenceRef: varchar("evidenceRef", { length: 255 }),
  reviewDueAt: timestamp("reviewDueAt"),
  reviewedBy: int("reviewedBy").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, table => ({
  evidenceAttemptCriterionUnique: uniqueIndex("skill_evidence_attempt_criterion_unique").on(table.userId, table.attemptId, table.criterion),
}));

export type SkillEvidence = typeof skillEvidence.$inferSelect;
export type InsertSkillEvidence = typeof skillEvidence.$inferInsert;

export const learningEvents = mysqlTable("learning_events", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  idempotencyKey: varchar("idempotencyKey", { length: 120 }),
  lessonId: varchar("lessonId", { length: 80 }),
  activityId: varchar("activityId", { length: 120 }),
  attemptId: varchar("attemptId", { length: 80 }),
  eventType: varchar("eventType", { length: 40 }).notNull(),
  skill: varchar("skill", { length: 24 }),
  contentVersion: varchar("contentVersion", { length: 40 }),
  metadata: text("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => ({
  userIdempotencyUnique: uniqueIndex("learning_events_user_idempotency_unique").on(table.userId, table.idempotencyKey),
}));

export type LearningEvent = typeof learningEvents.$inferSelect;
export type InsertLearningEvent = typeof learningEvents.$inferInsert;

export const academyClasses = mysqlTable("academy_classes", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  inviteCodeHash: varchar("inviteCodeHash", { length: 128 }).notNull().unique(),
  status: varchar("status", { length: 24 }).default("invited_pilot").notNull(),
  createdBy: int("createdBy").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AcademyClass = typeof academyClasses.$inferSelect;
export type InsertAcademyClass = typeof academyClasses.$inferInsert;

export const classMemberships = mysqlTable("class_memberships", {
  id: int("id").autoincrement().primaryKey(),
  classId: int("classId").notNull().references(() => academyClasses.id, { onDelete: "cascade" }),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  role: varchar("role", { length: 24 }).default("learner").notNull(),
  status: varchar("status", { length: 24 }).default("active").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => ({
  classUserUnique: uniqueIndex("class_memberships_class_user_unique").on(table.classId, table.userId),
}));

export type ClassMembership = typeof classMemberships.$inferSelect;
export type InsertClassMembership = typeof classMemberships.$inferInsert;

export const classChannels = mysqlTable("class_channels", {
  id: int("id").autoincrement().primaryKey(),
  classId: int("classId").notNull().references(() => academyClasses.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 80 }).notNull(),
  status: varchar("status", { length: 24 }).default("active").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => ({
  classChannelNameUnique: uniqueIndex("class_channels_class_name_unique").on(table.classId, table.name),
}));

export type ClassChannel = typeof classChannels.$inferSelect;
export type InsertClassChannel = typeof classChannels.$inferInsert;

export const classPosts = mysqlTable("class_posts", {
  id: int("id").autoincrement().primaryKey(),
  channelId: int("channelId").notNull().references(() => classChannels.id, { onDelete: "cascade" }),
  authorId: int("authorId").notNull().references(() => users.id, { onDelete: "cascade" }),
  body: text("body").notNull(),
  status: varchar("status", { length: 24 }).default("visible").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ClassPost = typeof classPosts.$inferSelect;
export type InsertClassPost = typeof classPosts.$inferInsert;

export const classComments = mysqlTable("class_comments", {
  id: int("id").autoincrement().primaryKey(),
  postId: int("postId").notNull().references(() => classPosts.id, { onDelete: "cascade" }),
  authorId: int("authorId").notNull().references(() => users.id, { onDelete: "cascade" }),
  body: text("body").notNull(),
  status: varchar("status", { length: 24 }).default("visible").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ClassComment = typeof classComments.$inferSelect;
export type InsertClassComment = typeof classComments.$inferInsert;

export const communityReports = mysqlTable("community_reports", {
  id: int("id").autoincrement().primaryKey(),
  reporterId: int("reporterId").notNull().references(() => users.id, { onDelete: "cascade" }),
  targetType: varchar("targetType", { length: 24 }).notNull(),
  targetId: int("targetId").notNull(),
  reason: varchar("reason", { length: 80 }).notNull(),
  status: varchar("status", { length: 24 }).default("open").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const communityBlocks = mysqlTable("community_blocks", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  targetUserId: int("targetUserId").notNull().references(() => users.id, { onDelete: "cascade" }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => ({
  blockUnique: uniqueIndex("community_blocks_user_target_unique").on(table.userId, table.targetUserId),
}));

export const communityMutes = mysqlTable("community_mutes", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  targetUserId: int("targetUserId").notNull().references(() => users.id, { onDelete: "cascade" }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => ({
  muteUnique: uniqueIndex("community_mutes_user_target_unique").on(table.userId, table.targetUserId),
}));

export const communityAuditEvents = mysqlTable("community_audit_events", {
  id: int("id").autoincrement().primaryKey(),
  actorId: int("actorId").references(() => users.id, { onDelete: "set null" }),
  action: varchar("action", { length: 60 }).notNull(),
  entityType: varchar("entityType", { length: 40 }).notNull(),
  entityId: int("entityId"),
  metadata: text("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const communityNotifications = mysqlTable("community_notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  type: varchar("type", { length: 40 }).notNull(),
  entityType: varchar("entityType", { length: 40 }),
  entityId: int("entityId"),
  readAt: timestamp("readAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const teacherAssignments = mysqlTable("teacher_assignments", {
  id: int("id").autoincrement().primaryKey(),
  teacherId: int("teacherId").notNull().references(() => users.id, { onDelete: "cascade" }),
  learnerId: int("learnerId").notNull().references(() => users.id, { onDelete: "cascade" }),
  classId: int("classId").references(() => academyClasses.id, { onDelete: "set null" }),
  status: varchar("status", { length: 24 }).default("active").notNull(),
  assignedAt: timestamp("assignedAt").defaultNow().notNull(),
  endedAt: timestamp("endedAt"),
}, table => ({
  teacherLearnerClassUnique: uniqueIndex("teacher_assignments_teacher_learner_class_unique").on(table.teacherId, table.learnerId, table.classId),
}));

export type TeacherAssignment = typeof teacherAssignments.$inferSelect;
export type InsertTeacherAssignment = typeof teacherAssignments.$inferInsert;

export const teacherFeedback = mysqlTable("teacher_feedback", {
  id: int("id").autoincrement().primaryKey(),
  teacherId: int("teacherId").notNull().references(() => users.id, { onDelete: "cascade" }),
  learnerId: int("learnerId").notNull().references(() => users.id, { onDelete: "cascade" }),
  evidenceId: int("evidenceId").references(() => skillEvidence.id, { onDelete: "set null" }),
  skill: varchar("skill", { length: 24 }).notNull(),
  criterion: varchar("criterion", { length: 120 }).notNull(),
  body: text("body").notNull(),
  status: varchar("status", { length: 24 }).default("published").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TeacherFeedback = typeof teacherFeedback.$inferSelect;
export type InsertTeacherFeedback = typeof teacherFeedback.$inferInsert;

export const teacherTaskAssignments = mysqlTable("teacher_task_assignments", {
  id: int("id").autoincrement().primaryKey(),
  teacherId: int("teacherId").notNull().references(() => users.id, { onDelete: "cascade" }),
  learnerId: int("learnerId").notNull().references(() => users.id, { onDelete: "cascade" }),
  classId: int("classId").references(() => academyClasses.id, { onDelete: "set null" }),
  lessonId: varchar("lessonId", { length: 80 }).notNull(),
  activityId: varchar("activityId", { length: 120 }),
  dueAt: timestamp("dueAt"),
  status: varchar("status", { length: 24 }).default("assigned").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const teacherAuditEvents = mysqlTable("teacher_audit_events", {
  id: int("id").autoincrement().primaryKey(),
  teacherId: int("teacherId").references(() => users.id, { onDelete: "set null" }),
  action: varchar("action", { length: 60 }).notNull(),
  learnerId: int("learnerId").references(() => users.id, { onDelete: "set null" }),
  entityId: int("entityId"),
  metadata: text("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const academyPlans = mysqlTable("academy_plans", {
  id: int("id").autoincrement().primaryKey(),
  code: varchar("code", { length: 40 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  currency: varchar("currency", { length: 3 }).notNull().default("EUR"),
  priceMinor: int("priceMinor").notNull().default(0),
  billingInterval: varchar("billingInterval", { length: 16 }).notNull().default("month"),
  active: int("active").notNull().default(1),
  metadata: text("metadata"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AcademyPlan = typeof academyPlans.$inferSelect;
export type InsertAcademyPlan = typeof academyPlans.$inferInsert;

export const userEntitlements = mysqlTable("user_entitlements", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  planId: int("planId").notNull().references(() => academyPlans.id, { onDelete: "restrict" }),
  status: varchar("status", { length: 24 }).notNull().default("active"),
  source: varchar("source", { length: 24 }).notNull().default("manual"),
  providerCustomerId: varchar("providerCustomerId", { length: 120 }),
  providerSubscriptionId: varchar("providerSubscriptionId", { length: 120 }),
  currentPeriodEnd: timestamp("currentPeriodEnd"),
  revokedAt: timestamp("revokedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, table => ({
  providerSubscriptionUnique: uniqueIndex("user_entitlements_provider_subscription_unique").on(table.providerSubscriptionId),
}));

export type UserEntitlement = typeof userEntitlements.$inferSelect;
export type InsertUserEntitlement = typeof userEntitlements.$inferInsert;

export const paymentWebhookEvents = mysqlTable("payment_webhook_events", {
  id: int("id").autoincrement().primaryKey(),
  provider: varchar("provider", { length: 24 }).notNull(),
  providerEventId: varchar("providerEventId", { length: 160 }).notNull(),
  eventType: varchar("eventType", { length: 80 }).notNull(),
  status: varchar("status", { length: 24 }).notNull().default("received"),
  payload: text("payload").notNull(),
  processedAt: timestamp("processedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => ({
  providerEventUnique: uniqueIndex("payment_webhook_provider_event_unique").on(table.provider, table.providerEventId),
}));

export const paymentTransactions = mysqlTable("payment_transactions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
  entitlementId: int("entitlementId").references(() => userEntitlements.id, { onDelete: "set null" }),
  provider: varchar("provider", { length: 24 }).notNull(),
  providerPaymentId: varchar("providerPaymentId", { length: 160 }).notNull(),
  amountMinor: int("amountMinor").notNull(),
  currency: varchar("currency", { length: 3 }).notNull(),
  status: varchar("status", { length: 24 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, table => ({
  providerPaymentUnique: uniqueIndex("payment_transactions_provider_payment_unique").on(table.provider, table.providerPaymentId),
}));

export const liveLessons = mysqlTable("live_lessons", {
  id: int("id").autoincrement().primaryKey(),
  teacherId: int("teacherId").notNull().references(() => users.id, { onDelete: "cascade" }),
  classId: int("classId").references(() => academyClasses.id, { onDelete: "set null" }),
  title: varchar("title", { length: 160 }).notNull(),
  startsAt: timestamp("startsAt").notNull(),
  endsAt: timestamp("endsAt").notNull(),
  capacity: int("capacity").notNull().default(1),
  status: varchar("status", { length: 24 }).notNull().default("scheduled"),
  providerMeetingRef: varchar("providerMeetingRef", { length: 160 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const liveLessonBookings = mysqlTable("live_lesson_bookings", {
  id: int("id").autoincrement().primaryKey(),
  liveLessonId: int("liveLessonId").notNull().references(() => liveLessons.id, { onDelete: "cascade" }),
  learnerId: int("learnerId").notNull().references(() => users.id, { onDelete: "cascade" }),
  status: varchar("status", { length: 24 }).notNull().default("reserved"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  cancelledAt: timestamp("cancelledAt"),
}, table => ({
  lessonLearnerUnique: uniqueIndex("live_lesson_bookings_lesson_learner_unique").on(table.liveLessonId, table.learnerId),
}));
