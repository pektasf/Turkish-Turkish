import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { completeLessonForUser, createApplication, createTestAttempt, listApplications, listLessonProgressForUser, listTestAttempts, listTestAttemptsForUser } from "./db";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { canCompleteLesson, getLearningLesson } from "./learningCatalog";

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
    complete: protectedProcedure
      .input(z.object({ lessonId: z.string().trim().min(1).max(80) }))
      .mutation(async ({ ctx, input }) => {
        const lesson = getLearningLesson(input.lessonId);
        if (!lesson) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Bu ders öğrenme kataloğunda bulunmuyor." });
        }
        const currentProgress = await listLessonProgressForUser(ctx.user.id);
        if (!canCompleteLesson(input.lessonId, currentProgress.map((item) => item.lessonId))) {
          throw new TRPCError({ code: "FORBIDDEN", message: "Bu ders için önceki öğrenme adımlarını tamamlamalısın." });
        }
        return completeLessonForUser({ userId: ctx.user.id, lessonId: lesson.id });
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
