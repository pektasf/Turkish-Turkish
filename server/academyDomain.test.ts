import { describe, expect, it } from "vitest";
import { learnerProgressSchema, learningEventSchema, profileUpdateSchema, skillEvidenceSchema, assertCatalogLesson } from "./academyDomain";

const known = (id: string) => id === "a1-tanisma";

describe("academy domain contracts", () => {
  it("rejects malformed profile updates and accepts privacy-safe values", () => {
    expect(profileUpdateSchema.safeParse({ visibility: "public" }).success).toBe(false);
    expect(profileUpdateSchema.parse({ nickname: "Fatih", visibility: "private", notificationOptIn: false })).toMatchObject({
      nickname: "Fatih",
      visibility: "private",
      notificationOptIn: false,
    });
  });

  it("requires a published lesson for progress and evidence at the router boundary", () => {
    expect(() => assertCatalogLesson("unknown", known)).toThrow();
    expect(() => assertCatalogLesson("a1-tanisma", known)).not.toThrow();
    expect(learnerProgressSchema.parse({ lessonId: "a1-tanisma" })).toMatchObject({ status: "in_progress", contentVersion: "v1" });
    expect(skillEvidenceSchema.safeParse({
      lessonId: "a1-tanisma", activityId: "greeting", attemptId: "attempt-1", skill: "writing",
      criterion: "self-introduction", rubricVersion: "r1", contentVersion: "v1",
    }).success).toBe(true);
  });

  it("does not permit anonymous event appends without an idempotency key", () => {
    expect(learningEventSchema.safeParse({ eventType: "lesson_started" }).success).toBe(false);
    expect(learningEventSchema.parse({ idempotencyKey: "lesson-start-1", eventType: "lesson_started" })).toMatchObject({
      idempotencyKey: "lesson-start-1",
      eventType: "lesson_started",
    });
  });
});
