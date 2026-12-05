import { describe, expect, it } from "vitest";
import { a1UnitById, a1UnitMaterials, a1UnitReadingChecks, a1UnitWritingCriteria } from "./a1Curriculum";
import { a1LessonDesigns, a1RemainingLessonIds } from "./a1LessonDesigns";

describe("A1 expanded lesson designs", () => {
  const expected = Array.from({ length: 10 }, (_, i) => `a1-${i + 3}`);
  it("contains exactly the remaining ten A1 units with complete instructional content", () => {
    expect([...a1RemainingLessonIds].sort((a, b) => Number(a.slice(3)) - Number(b.slice(3)))).toEqual(expected);
    for (const id of expected) {
      const d = a1LessonDesigns[id];
      expect(d.lesson_id).toBe(id);
      expect(d.title.length).toBeGreaterThan(5);
      expect(d.goal).toBeTruthy();
      expect(d.can_do.length).toBeGreaterThanOrEqual(2);
      expect(d.vocabulary.length).toBeGreaterThanOrEqual(6);
      expect(d.vocabulary.every(w => w.term && w.meaning && w.example)).toBe(true);
      expect(d.patterns.length).toBeGreaterThanOrEqual(2);
      expect(d.input_text.length).toBeGreaterThan(80);
      expect(d.flow.length).toBeGreaterThanOrEqual(6);
      expect(d.practices.length).toBeGreaterThanOrEqual(2);
      expect(d.practices.every(p => p.prompt && p.options.length >= 2 && p.correctAnswer && p.hint && p.feedback)).toBe(true);
      expect(d.output_task).toBeTruthy();
      expect(d.assessment).toBeTruthy();
      expect(d.existing_data_alignment).toContain(id);
      expect(d.privacy_accessibility.length).toBeGreaterThanOrEqual(3);
      expect(a1UnitById[id]).toBeTruthy();
      expect(a1UnitMaterials[id]).toBeTruthy();
      expect(a1UnitWritingCriteria[id]).toBeTruthy();
    }
  });
  it("keeps the known legacy a1-5/a1-6 mismatches out of the new practice configuration", () => {
    expect(a1UnitReadingChecks["a1-5"].question).toContain("Çarşamba");
    expect(a1UnitReadingChecks["a1-6"].question).toContain("Alışveriş");
    expect(a1LessonDesigns["a1-5"].practices.map(p => p.prompt).join(" ")).not.toContain("Çarşamba saat 16.00");
    expect(a1LessonDesigns["a1-6"].practices.map(p => p.prompt).join(" ")).not.toContain("45 lira");
    expect(a1LessonDesigns["a1-5"].existing_data_alignment).toContain("uyuşmaz");
    expect(a1LessonDesigns["a1-6"].existing_data_alignment).toContain("uyumsuz");
  });
  it("preserves A1-1 and A1-2 as outside the shared renderer data", () => {
    expect(a1LessonDesigns["a1-1"]).toBeUndefined();
    expect(a1LessonDesigns["a1-2"]).toBeUndefined();
  });
});
