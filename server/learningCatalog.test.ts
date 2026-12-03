import { describe, expect, it } from "vitest";
import { a1LessonIds, canCompleteLesson, getLearningLesson, isA1Complete } from "./learningCatalog";

describe("server learning catalog", () => {
  it("contains the published A1 route and rejects unknown lessons", () => {
    expect(a1LessonIds).toHaveLength(12);
    expect(getLearningLesson("a1-tanisma")?.level).toBe("A1");
    expect(getLearningLesson("a1-rutin")).toBeUndefined();
    expect(getLearningLesson("unknown-lesson")).toBeUndefined();
  });

  it("requires all A1 lessons before non-A1 completion", () => {
    expect(isA1Complete(a1LessonIds)).toBe(true);
    expect(canCompleteLesson("a2-gecmis", a1LessonIds)).toBe(true);
    expect(canCompleteLesson("a2-gecmis", a1LessonIds.slice(0, -1))).toBe(false);
    expect(canCompleteLesson("a1-tanisma", [])).toBe(true);
    expect(canCompleteLesson("a1-2", [])).toBe(false);
    expect(canCompleteLesson("a1-2", ["a1-tanisma"])).toBe(true);
  });
});
