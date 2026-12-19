import { describe, expect, it } from "vitest";
import { deleteProfileSchema, guestMergeSchema, skillEvidenceSchema } from "./academyDomain";

describe("profile privacy contracts", () => {
  it("requires an explicit account deletion confirmation", () => {
    expect(deleteProfileSchema.safeParse({ confirmation: "DELETE" }).success).toBe(false);
    expect(deleteProfileSchema.parse({ confirmation: "DELETE MY ACCOUNT" })).toEqual({ confirmation: "DELETE MY ACCOUNT" });
  });

  it("allows guest merge only for bounded lesson progress, never email or free text", () => {
    expect(guestMergeSchema.safeParse({ progress: [{ lessonId: "a1-3", status: "completed" }] }).success).toBe(false);
    expect(guestMergeSchema.safeParse({ progress: [{ lessonId: "a1-3", status: "needs_review", contentVersion: "v1" }] }).success).toBe(true);
    expect(guestMergeSchema.safeParse({ progress: [{ lessonId: "a1-3", note: "private text" }] }).success).toBe(false);
  });

  it("keeps open-ended evidence in needs_review by default", () => {
    const parsed = skillEvidenceSchema.parse({
      lessonId: "a1-3", activityId: "writing", attemptId: "attempt-1", skill: "writing",
      criterion: "daily-plan", rubricVersion: "r1", contentVersion: "v1",
    });
    expect(parsed.status).toBe("needs_review");
  });
});
