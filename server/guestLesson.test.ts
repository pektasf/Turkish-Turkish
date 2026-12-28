import { beforeEach, describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";
import { GUEST_ACCOUNT_COOKIE, GUEST_LOGIN_COOKIE, claimGuest, guestAccountBinding, prepareGuest } from "./guestLesson";

const db = vi.hoisted(() => ({
  claimGuestLesson: vi.fn(),
  prepareGuestLesson: vi.fn(),
}));
vi.mock("./db", () => db);

const proof = {
  version: "v1" as const,
  answer: "Merhaba",
  fill: " merhaba ",
  finalAnswer: "Merhaba",
  roleAnswers: ["Merhaba, ben Lina.", "Ben de memnun oldum.", "Hoşça kal."],
  productionChecked: true as const,
  canDoChecked: true as const,
};

function context(user: TrpcContext["user"], cookie = "") {
  return {
    user,
    req: { headers: { cookie } },
    res: { cookie: vi.fn() },
  } as unknown as TrpcContext & { res: { cookie: ReturnType<typeof vi.fn> } };
}

describe("guest sample lesson transfer policy", () => {
  beforeEach(() => vi.clearAllMocks());
  it("accepts the structured proof and rejects incomplete or changed answers", async () => {
    const { completeLessonInput } = await import("./guestLesson");
    expect(completeLessonInput.safeParse({ lessonId: "a1-tanisma", proof }).success).toBe(true);
    expect(completeLessonInput.safeParse({ lessonId: "a1-tanisma" }).success).toBe(false);
    expect(completeLessonInput.safeParse({ lessonId: "a1-tanisma", proof: { ...proof, answer: "Hoşça kal" } }).success).toBe(false);
    expect(completeLessonInput.safeParse({ lessonId: "a1-2" }).success).toBe(true);
  });

  it("binds transfer preparation to its nonce and sets a secure httpOnly cookie", async () => {
    const { prepareGuestLesson } = await import("./db");
    const prepare = vi.mocked(prepareGuestLesson);
    prepare.mockResolvedValueOnce(undefined);
    const ctx = context(null);
    const nonce = "b8f9f461-1fa4-450c-a327-87a7981dc031";
    const result = await prepareGuest(ctx, { proof, loginNonce: nonce });
    expect(result.transferId).toMatch(/^[a-f0-9]{64}$/);
    expect(prepare).toHaveBeenCalledWith(expect.any(String), expect.any(String));
    expect(ctx.res.cookie).toHaveBeenCalledWith(GUEST_LOGIN_COOKIE, nonce, expect.objectContaining({
      httpOnly: true, secure: true, path: "/", maxAge: 600_000,
    }));
  });

  it("accepts a transfer only for the signed-in account and matching session binding", async () => {
    const { claimGuestLesson } = await import("./db");
    db.claimGuestLesson.mockResolvedValueOnce({ id: 8, alreadyCompleted: false });
    const nonce = "b8f9f461-1fa4-450c-a327-87a7981dc031";
    const session = "signed-session";
    const user = { id: 17 } as TrpcContext["user"];
    const ctx = context(user, `${GUEST_LOGIN_COOKIE}=${nonce}; ${GUEST_ACCOUNT_COOKIE}=${guestAccountBinding(nonce, 17, session)}; webdev_app_session=${session}`);
    await expect(claimGuest(ctx, { transferId: "a".repeat(64), expectedUserId: 17 })).resolves.toMatchObject({ id: 8 });
    await expect(claimGuest(ctx, { transferId: "a".repeat(64), expectedUserId: 18 })).rejects.toThrow();
  });
});
