import { describe, expect, it } from "vitest";
import { teacherFeedbackSchema } from "./academyDomain";

describe("teacher feedback contract", () => {
  it("accepts bounded rubric feedback with an optional evidence id", () => {
    expect(teacherFeedbackSchema.parse({
      learnerId: 7,
      evidenceId: 12,
      skill: "writing",
      criterion: "daily-plan",
      body: "İki zaman ifadesini doğru kullandın; bir örnek daha ekleyebilirsin.",
    })).toMatchObject({ learnerId: 7, evidenceId: 12, skill: "writing" });
  });

  it("rejects empty or oversized feedback", () => {
    expect(teacherFeedbackSchema.safeParse({ learnerId: 7, skill: "writing", criterion: "x", body: "" }).success).toBe(false);
    expect(teacherFeedbackSchema.safeParse({ learnerId: 7, skill: "writing", criterion: "x", body: "x".repeat(2001) }).success).toBe(false);
  });
});
