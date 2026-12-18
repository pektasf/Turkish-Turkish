import { describe, expect, it } from "vitest";
import { A1_SKILLS, A1_SKILL_PILOT_LESSONS, getMissingA1Skills, isA1SkillPilotLesson } from "./a1SkillRoute";

describe("A1 skill pilot route", () => {
  it("covers the four pilot lessons and four required skills", () => {
    expect(A1_SKILL_PILOT_LESSONS).toEqual(["a1-tanisma", "a1-2", "a1-3", "a1-12"]);
    expect(A1_SKILLS).toEqual(["reading", "listening", "writing", "speaking"]);
    expect(isA1SkillPilotLesson("a1-3")).toBe(true);
    expect(isA1SkillPilotLesson("a1-4")).toBe(false);
  });

  it("does not count needs_review evidence as mastered skill evidence", () => {
    expect(getMissingA1Skills("a1-3", ["reading", "writing"])).toEqual(["listening", "speaking"]);
    expect(getMissingA1Skills("a1-3", ["reading", "listening", "writing", "speaking"])).toEqual([]);
    expect(getMissingA1Skills("a1-4", ["reading"])).toEqual([]);
  });
});
