import { describe, expect, it } from "vitest";
import { canReadAssignedLearner, canUseTeacherSurface, canWriteRubricFeedback } from "./teacherPolicy";

describe("teacher policy", () => {
  it("separates teacher role from other roles", () => {
    expect(canUseTeacherSurface("teacher")).toBe(true);
    expect(canUseTeacherSurface("admin")).toBe(false);
    expect(canUseTeacherSurface("content-editor")).toBe(false);
    expect(canUseTeacherSurface("user")).toBe(false);
  });

  it("requires an active assignment for learner data", () => {
    expect(canReadAssignedLearner("teacher", "active")).toBe(true);
    expect(canReadAssignedLearner("teacher", "ended")).toBe(false);
    expect(canReadAssignedLearner("admin", "active")).toBe(false);
  });

  it("prevents cross-learner feedback", () => {
    expect(canWriteRubricFeedback("teacher", "active", 42, 42)).toBe(true);
    expect(canWriteRubricFeedback("teacher", "active", 43, 42)).toBe(false);
    expect(canWriteRubricFeedback("teacher", "ended", 42, 42)).toBe(false);
  });
});
