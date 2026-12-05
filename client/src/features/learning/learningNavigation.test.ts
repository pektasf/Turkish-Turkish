import { describe, expect, it } from "vitest";
import { a1Units } from "@/data/a1Curriculum";
import type { Lesson } from "../../data/lessonContent";
import { getLearningLessonOrder, getNextAvailableLesson, getUnitTaskLesson } from "./learningNavigation";

const lesson = (id: string, level: Lesson["level"] = "A1"): Lesson => ({
  id,
  level,
  type: "Konuşma",
  title: id,
  summary: id,
  duration: "10 dk",
  objective: id,
  vocabulary: [],
  example: { tr: id, en: id },
  question: id,
  options: ["a"],
  answer: 0,
  explanation: id,
});

describe("learning lesson navigation", () => {
  it("derives A1 order from curriculum and maps the legacy routine to A1-3", () => {
    const lessons = [
      lesson("a1-3"),
      lesson("a1-2"),
      lesson("a1-tanisma"),
      lesson("a1-12"),
      lesson("a2-gecmis", "A2"),
    ];
    expect(getLearningLessonOrder(lessons).map((item) => item.id)).toEqual([
      "a1-tanisma",
      "a1-2",
      "a1-3",
      "a1-12",
      "a2-gecmis",
    ]);
  });

  it("skips locked lessons and selects the next available route lesson", () => {
    const lessons = [lesson("a1-tanisma"), lesson("a1-2"), lesson("a1-3")];
    expect(getNextAvailableLesson(lessons, "a1-tanisma", (item) => item.id === "a1-2")?.id).toBe("a1-3");
  });

  it("resolves the enabled unit task used by both the resume CTA and timeline card", () => {
    const firstUnit = a1Units[0];
    const resolved = getUnitTaskLesson(firstUnit.id, a1Units, [lesson(firstUnit.id)], () => false);
    expect(resolved?.id).toBe(firstUnit.id);
  });

  it("does not open a locked unit task", () => {
    const lockedUnit = a1Units[1];
    expect(getUnitTaskLesson(lockedUnit.id, a1Units, [lesson(lockedUnit.id)], () => true)).toBeNull();
  });
});
