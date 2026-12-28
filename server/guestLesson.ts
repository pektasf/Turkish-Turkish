import { createHash, randomBytes } from "node:crypto";
import { parse } from "cookie";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { STARTER_LESSON_ID, type StarterLessonProof } from "@shared/starterLesson";
import type { TrpcContext } from "./_core/context";
import { claimGuestLesson, prepareGuestLesson } from "./db";

export const GUEST_LOGIN_COOKIE = "__Host-guest_login";
export const GUEST_ACCOUNT_COOKIE = "__Host-guest_account";
export const guestCookieOptions = {
  httpOnly: true, secure: true, path: "/", sameSite: "none", maxAge: 600_000,
} as const;

const proof = z.object({
  version: z.literal("v1"),
  answer: z.literal("Merhaba"),
  fill: z.string().max(80).trim().toLowerCase().refine(value => value === "merhaba"),
  finalAnswer: z.literal("Merhaba"),
  roleAnswers: z.array(z.string().max(80)).length(3).refine(answers =>
    answers[0] === "Merhaba, ben Lina." &&
    answers[1] === "Ben de memnun oldum." &&
    answers[2] === "Hoşça kal."
  ),
  productionChecked: z.literal(true),
  canDoChecked: z.literal(true),
}).strict() satisfies z.ZodType<StarterLessonProof>;

export const completeLessonInput = z.object({
  lessonId: z.string().trim().min(1).max(80),
  proof: proof.optional(),
}).strict().refine(input => input.lessonId !== STARTER_LESSON_ID || input.proof !== undefined, {
  message: "Complete the starter lesson checks first.",
});

export const validateStarterLessonProof = (value: unknown) => proof.safeParse(value).success;

const loginNonce = z.string().uuid();
export const prepareGuestInput = z.object({ proof, loginNonce }).strict();
export const claimGuestInput = z.object({
  transferId: z.string().regex(/^[a-f0-9]{64}$/),
  expectedUserId: z.number().int().positive(),
}).strict();

function digest(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export function guestAccountBinding(nonce: string, userId: number, sessionToken: string) {
  return digest(`${nonce}:${userId}:${sessionToken}`);
}

export async function prepareGuest(ctx: TrpcContext, input: z.infer<typeof prepareGuestInput>) {
  if (ctx.user) throw new TRPCError({ code: "FORBIDDEN" });
  const transferId = randomBytes(32).toString("hex");
  await prepareGuestLesson(digest(transferId), digest(input.loginNonce));
  ctx.res.cookie(GUEST_LOGIN_COOKIE, input.loginNonce, guestCookieOptions);
  return { transferId };
}

export async function claimGuest(ctx: TrpcContext, input: z.infer<typeof claimGuestInput>) {
  const cookies = parse(ctx.req.headers.cookie ?? "");
  const nonce = cookies[GUEST_LOGIN_COOKIE];
  const session = cookies[COOKIE_NAME];
  if (!ctx.user || ctx.user.id !== input.expectedUserId || !nonce || !session ||
      !loginNonce.safeParse(nonce).success ||
      cookies[GUEST_ACCOUNT_COOKIE] !== guestAccountBinding(nonce, ctx.user.id, session)) {
    throw new TRPCError({ code: "FORBIDDEN", message: "Please sign in again to transfer progress." });
  }
  const result = await claimGuestLesson(digest(input.transferId), digest(nonce), ctx.user.id);
  if (!result) throw new TRPCError({ code: "FORBIDDEN", message: "Progress transfer unavailable." });
  return result;
}
