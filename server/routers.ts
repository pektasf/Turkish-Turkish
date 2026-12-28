import { COOKIE_NAME } from "@shared/const";
import { eq } from "drizzle-orm";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, protectedProcedure, publicProcedure, router, teacherProcedure } from "./_core/trpc";
import { academyPlans, learningEvents } from "../drizzle/schema";
import { appendLearningEventForUser, completeLessonForUser, createApplication, createCommunityBlockForUser, createCommunityCommentForUser, createCommunityPostForUser, createCommunityReportForUser, createSkillEvidenceForUser, createTeacherFeedbackForLearner, createTestAttempt, deleteUserAccount, exportUserData, getAssignedLearnerOverview, getDb, getProfileForUser, listApplications, listCommunityBlocksForUser, listCommunityChannelsForUser, listCommunityCommentsForUser, listCommunityPostsForUser, listCommunityReportsForModerator, listLearnerProgressForUser, listLessonProgressForUser, listReviewQueueForUser, listSkillEvidenceForUser, listTeacherAssignmentsForUser, listTeacherReviewQueue, listTestAttempts, listTestAttemptsForUser, listUserEntitlements, removeCommunityBlockForUser, resolveCommunityReportForModerator, upsertLearnerProgressForUser, upsertProfileForUser } from "./db";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { canCompleteLesson, getLearningLesson } from "./learningCatalog";
import { claimGuest, claimGuestInput, completeLessonInput, prepareGuest, prepareGuestInput, validateStarterLessonProof } from "./guestLesson";
import { deleteProfileSchema, guestMergeSchema, learnerProgressSchema, learningEventSchema, profileUpdateSchema, skillEvidenceSchema, teacherFeedbackSchema } from "./academyDomain";
import { reviewScheduleSchema } from "./academyDomain";
import { A1_SKILLS, A1_SKILL_PILOT_LESSONS, getMissingA1Skills, isA1SkillPilotLesson } from "./a1SkillRoute";
import { scheduleReview } from "./reviewSchedule";
import { communityBlockSchema, communityCommentSchema, communityPostSchema, communityReportReviewSchema, communityReportSchema } from "./communityPolicy";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  applications: router({
    create: publicProcedure
      .input(z.object({
        name: z.string().trim().min(2).max(160),
        email: z.string().trim().email().max(320),
        level: z.string().trim().min(2).max(80),
        goal: z.string().trim().min(2).max(120),
        note: z.string().trim().max(2000).optional(),
      }))
      .mutation(({ input }) => createApplication({
        ...input,
        note: input.note || null,
      })),
  }),

  testAttempts: router({
    create: publicProcedure
      .input(z.object({
        email: z.string().trim().email().max(320),
        testType: z.enum(["placement", "grammar", "vocabulary", "reading", "conversation", "listening"]),
        score: z.number().int().min(0).max(100),
        totalQuestions: z.number().int().min(1).max(100),
        level: z.enum(["A1", "A2", "B1", "B2", "SKILL"]),
        answers: z.array(z.object({ questionId: z.string().min(1).max(60), answer: z.number().int().min(0).max(3) })).max(100),
      }).refine(value => value.score <= value.totalQuestions, {
        message: "Score cannot exceed total questions",
        path: ["score"],
      }))
      .mutation(({ ctx, input }) => createTestAttempt({
        email: input.email,
        testType: input.testType,
        score: input.score,
        totalQuestions: input.totalQuestions,
        level: input.level,
        answers: JSON.stringify(input.answers),
        userId: ctx.user?.id ?? null,
      })),
    list: adminProcedure.query(() => listTestAttempts()),
    mine: protectedProcedure.query(({ ctx }) => listTestAttemptsForUser(ctx.user.id)),
  }),

  lessonProgress: router({
    mine: protectedProcedure.query(({ ctx }) => listLessonProgressForUser(ctx.user.id)),
    prepareGuest: publicProcedure.input(prepareGuestInput).mutation(({ ctx, input }) => prepareGuest(ctx, input)),
    claimGuest: protectedProcedure.input(claimGuestInput).mutation(({ ctx, input }) => claimGuest(ctx, input)),
    complete: protectedProcedure
      .input(completeLessonInput)
      .mutation(async ({ ctx, input }) => {
        const lesson = getLearningLesson(input.lessonId);
        if (!lesson) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Bu ders öğrenme kataloğunda bulunmuyor." });
        }
        const currentProgress = await listLessonProgressForUser(ctx.user.id);
        if (!canCompleteLesson(input.lessonId, currentProgress.map((item) => item.lessonId))) {
          throw new TRPCError({ code: "FORBIDDEN", message: "Bu ders için önceki öğrenme adımlarını tamamlamalısın." });
        }
        if (input.lessonId === "a1-tanisma" && !validateStarterLessonProof(input.proof)) throw new TRPCError({ code: "BAD_REQUEST" });
        return completeLessonForUser({ userId: ctx.user.id, lessonId: lesson.id });
      }),
  }),

  academy: router({
    profile: router({
      mine: protectedProcedure.query(({ ctx }) => getProfileForUser(ctx.user.id)),
      export: protectedProcedure.query(({ ctx }) => exportUserData(ctx.user.id)),
      delete: protectedProcedure.input(deleteProfileSchema).mutation(async ({ ctx }) => {
        const result = await deleteUserAccount(ctx.user.id);
        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
        return result;
      }),
      mergeGuestProgress: protectedProcedure.input(guestMergeSchema).mutation(async ({ ctx, input }) => {
        const results = [];
        for (const item of input.progress) {
          if (!getLearningLesson(item.lessonId)) throw new TRPCError({ code: "BAD_REQUEST", message: "Misafir ilerlemesinde yayımlanmamış ders bulundu." });
          results.push(await upsertLearnerProgressForUser({
            userId: ctx.user.id,
            lessonId: item.lessonId,
            activityId: item.activityId ?? null,
            status: item.status,
            lastAttemptId: null,
            reviewDueAt: null,
            reviewCount: 0,
            reviewIntervalDays: 0,
            contentVersion: item.contentVersion,
          }));
        }
        return { merged: results.length, results };
      }),
      update: protectedProcedure.input(profileUpdateSchema).mutation(async ({ ctx, input }) => {
        const current = await getProfileForUser(ctx.user.id);
        return upsertProfileForUser({
          userId: ctx.user.id,
          nickname: input.nickname === undefined ? current?.nickname ?? null : input.nickname,
          learningGoal: input.learningGoal === undefined ? current?.learningGoal ?? null : input.learningGoal,
          targetLevel: input.targetLevel === undefined ? current?.targetLevel ?? null : input.targetLevel,
          uiLocale: input.uiLocale ?? current?.uiLocale ?? "tr",
          notificationOptIn: input.notificationOptIn === undefined ? current?.notificationOptIn ?? 1 : input.notificationOptIn ? 1 : 0,
          visibility: input.visibility ?? current?.visibility ?? "private",
        });
      }),
    }),
    progress: router({
      mine: protectedProcedure.query(({ ctx }) => listLearnerProgressForUser(ctx.user.id)),
      upsert: protectedProcedure.input(learnerProgressSchema).mutation(({ ctx, input }) => {
        if (!getLearningLesson(input.lessonId)) throw new TRPCError({ code: "BAD_REQUEST", message: "Ders yayımlanmış öğrenme kataloğunda bulunmuyor." });
        return upsertLearnerProgressForUser({ ...input, userId: ctx.user.id });
      }),
    }),
    skills: router({
      forLesson: protectedProcedure.input(z.object({ lessonId: z.string().trim().min(1).max(80) })).query(async ({ ctx, input }) => {
        if (!getLearningLesson(input.lessonId)) throw new TRPCError({ code: "BAD_REQUEST", message: "Ders yayımlanmış öğrenme kataloğunda bulunmuyor." });
        const evidence = await listSkillEvidenceForUser(ctx.user.id);
        const lessonEvidence = evidence.filter(item => item.lessonId === input.lessonId);
        const evidencedSkills = lessonEvidence.filter(item => item.status === "reviewed" || item.status === "mastered").map(item => item.skill);
        return {
          lessonId: input.lessonId,
          pilot: isA1SkillPilotLesson(input.lessonId),
          pilotLessons: A1_SKILL_PILOT_LESSONS,
          requiredSkills: isA1SkillPilotLesson(input.lessonId) ? A1_SKILLS : [],
          evidencedSkills: [...new Set(evidencedSkills)],
          missingSkills: getMissingA1Skills(input.lessonId, evidencedSkills),
          evidence: lessonEvidence,
        };
      }),
    }),
    evidence: router({
      mine: protectedProcedure.query(({ ctx }) => listSkillEvidenceForUser(ctx.user.id)),
      create: protectedProcedure.input(skillEvidenceSchema).mutation(({ ctx, input }) => {
        if (!getLearningLesson(input.lessonId)) throw new TRPCError({ code: "BAD_REQUEST", message: "Ders yayımlanmış öğrenme kataloğunda bulunmuyor." });
        return createSkillEvidenceForUser({ ...input, userId: ctx.user.id });
      }),
    }),
    review: router({
      mine: protectedProcedure.query(({ ctx }) => listReviewQueueForUser(ctx.user.id)),
      schedule: protectedProcedure.input(reviewScheduleSchema).mutation(async ({ ctx, input }) => {
        if (!getLearningLesson(input.lessonId)) throw new TRPCError({ code: "BAD_REQUEST", message: "Ders yayımlanmış öğrenme kataloğunda bulunmuyor." });
        const current = (await listLearnerProgressForUser(ctx.user.id)).find(item => item.lessonId === input.lessonId && (item.activityId ?? null) === (input.activityId ?? null));
        const next = scheduleReview(input.outcome, current?.reviewCount ?? 0);
        return upsertLearnerProgressForUser({
          userId: ctx.user.id,
          lessonId: input.lessonId,
          activityId: input.activityId ?? null,
          status: next.status,
          lastAttemptId: current?.lastAttemptId ?? null,
          reviewDueAt: next.reviewDueAt,
          reviewCount: next.reviewCount,
          reviewIntervalDays: next.reviewIntervalDays,
          contentVersion: current?.contentVersion ?? "v1",
        });
      }),
    }),
    events: router({
      append: protectedProcedure.input(learningEventSchema).mutation(({ ctx, input }) => appendLearningEventForUser({
        ...input,
        userId: ctx.user.id,
        metadata: input.metadata ? JSON.stringify(input.metadata) : null,
      } as typeof learningEvents.$inferInsert)),
    }),
  }),

  community: router({
    channels: protectedProcedure.query(({ ctx }) => listCommunityChannelsForUser(ctx.user.id)),
    posts: protectedProcedure.input(z.object({ channelId: z.number().int().positive() })).query(async ({ ctx, input }) => {
      const posts = await listCommunityPostsForUser(ctx.user.id, input.channelId);
      if (posts === null) throw new TRPCError({ code: "FORBIDDEN", message: "Bu kanala erişim iznin yok." });
      return posts;
    }),
    comments: protectedProcedure.input(z.object({ channelId: z.number().int().positive() })).query(async ({ ctx, input }) => {
      const comments = await listCommunityCommentsForUser(ctx.user.id, input.channelId);
      if (comments === null) throw new TRPCError({ code: "FORBIDDEN", message: "You do not have access to this community channel." });
      return comments;
    }),
    createPost: protectedProcedure.input(communityPostSchema).mutation(async ({ ctx, input }) => {
      const result = await createCommunityPostForUser({ ...input, authorId: ctx.user.id, status: "visible" });
      if (result === null) throw new TRPCError({ code: "FORBIDDEN", message: "Bu kanala gönderi yazma iznin yok veya engelleme ilişkisi var." });
      return result;
    }),
    createComment: protectedProcedure.input(communityCommentSchema).mutation(async ({ ctx, input }) => {
      const result = await createCommunityCommentForUser({ ...input, authorId: ctx.user.id, status: "visible" });
      if (result === null) throw new TRPCError({ code: "FORBIDDEN", message: "Bu gönderiye yorum yazma iznin yok veya engelleme ilişkisi var." });
      return result;
    }),
    report: protectedProcedure.input(communityReportSchema).mutation(async ({ ctx, input }) => {
      const result = await createCommunityReportForUser({ ...input, reporterId: ctx.user.id });
      if (!result) throw new TRPCError({ code: "FORBIDDEN", message: "Bu içeriği raporlamak için erişim iznin yok." });
      return result;
    }),
    myBlocks: protectedProcedure.query(({ ctx }) => listCommunityBlocksForUser(ctx.user.id)),
    block: protectedProcedure.input(communityBlockSchema).mutation(async ({ ctx, input }) => {
      if (ctx.user.id === input.targetUserId) throw new TRPCError({ code: "BAD_REQUEST", message: "Kendi hesabını engelleyemezsin." });
      const result = await createCommunityBlockForUser(ctx.user.id, input.targetUserId);
      if (!result) throw new TRPCError({ code: "NOT_FOUND", message: "Kullanıcı bulunamadı." });
      return result;
    }),
    unblock: protectedProcedure.input(communityBlockSchema).mutation(({ ctx, input }) =>
      removeCommunityBlockForUser(ctx.user.id, input.targetUserId)),
    moderationQueue: protectedProcedure.query(async ({ ctx }) => {
      const reports = await listCommunityReportsForModerator(ctx.user.id);
      if (reports === null) throw new TRPCError({ code: "FORBIDDEN", message: "You do not have an active moderator assignment." });
      return reports;
    }),
    reviewReport: protectedProcedure.input(communityReportReviewSchema).mutation(async ({ ctx, input }) => {
      const result = await resolveCommunityReportForModerator({ moderatorId: ctx.user.id, ...input });
      if (!result) throw new TRPCError({ code: "FORBIDDEN", message: "Bu raporu inceleme yetkin yok veya rapor artık açık değil." });
      return result;
    }),
  }),

  billing: router({
    plans: publicProcedure.query(async () => {
      const db = await getDb();
      if (!db) throw new Error("Database is not available");
      return db.select().from(academyPlans).where(eq(academyPlans.active, 1)).orderBy(academyPlans.priceMinor);
    }),
    mine: protectedProcedure.query(({ ctx }) => listUserEntitlements(ctx.user.id)),
  }),

  teacher: router({
    assignments: teacherProcedure.query(({ ctx }) => listTeacherAssignmentsForUser(ctx.user.id)),
    learnerOverview: teacherProcedure.input(z.object({ learnerId: z.number().int().positive() })).query(async ({ ctx, input }) => {
      const overview = await getAssignedLearnerOverview(ctx.user.id, input.learnerId);
      if (!overview) throw new TRPCError({ code: "FORBIDDEN", message: "Bu öğrenci sana atanmış değil." });
      return overview;
    }),
    reviewQueue: teacherProcedure.query(({ ctx }) => listTeacherReviewQueue(ctx.user.id)),
    feedback: router({
      create: teacherProcedure.input(teacherFeedbackSchema).mutation(async ({ ctx, input }) => {
        const result = await createTeacherFeedbackForLearner({ ...input, teacherId: ctx.user.id, evidenceId: input.evidenceId ?? null, status: "published" });
        if (!result) throw new TRPCError({ code: "FORBIDDEN", message: "Bu öğrenciye geri bildirim yazma iznin yok." });
        return result;
      }),
    }),
  }),

  admin: router({
    applications: adminProcedure.query(() => listApplications()),
    testAttempts: adminProcedure.query(() => listTestAttempts()),
  }),

  // TODO: add feature routers here, e.g.
  // todo: router({
  //   list: protectedProcedure.query(({ ctx }) =>
  //     db.getUserTodos(ctx.user.id)
  //   ),
  // }),
});

export type AppRouter = typeof appRouter;
