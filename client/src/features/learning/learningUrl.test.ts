import { describe, expect, it } from "vitest";
import { normalizeLearningRoute, parseLearningRoute, serializeLearningRoute, SAMPLE_LESSON_ROUTE } from "./learningUrl";

describe("learning URL contract", () => {
  const levels = ["Tümü", "A1", "A2", "B1"] as const;

  it("parses valid state and preserves the sample marker", () => {
    expect(parseLearningRoute("?lesson=a1-tanisma&unit=a1-1&level=A1&sample=1", levels)).toEqual({
      level: "A1", unit: "a1-1", lesson: "a1-tanisma", sample: true,
    });
  });

  it("normalizes unknown levels and empty values to a safe public route", () => {
    expect(normalizeLearningRoute("?level=admin&unit=&lesson=&sample=0", levels)).toBe("/ogrenme?level=T%C3%BCm%C3%BC");
  });

  it("serializes keys in a stable order for shareable URLs", () => {
    expect(serializeLearningRoute({ lesson: "a1-tanisma", level: "A1", unit: "a1-1", sample: true }))
      .toBe("/ogrenme?level=A1&unit=a1-1&lesson=a1-tanisma&sample=1");
  });

  it("does not emit a route-specific query when state is empty", () => {
    expect(serializeLearningRoute({})).toBe("/ogrenme");
  });

  it("drops the sample marker once no lesson is open", () => {
    expect(serializeLearningRoute({ level: "A1", sample: true })).toBe("/ogrenme?level=A1");
  });

  it("points the guest sample route at a real lesson id inside unit a1-1", () => {
    const parsed = parseLearningRoute(SAMPLE_LESSON_ROUTE.slice(SAMPLE_LESSON_ROUTE.indexOf("?")), levels);
    expect(parsed).toEqual({ level: "A1", unit: "a1-1", lesson: "a1-tanisma", sample: true });
  });
});
