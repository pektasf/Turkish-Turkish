import { describe, expect, it } from "vitest";
import { a1LearningNotes } from "./a1LearningNotes";

describe("A1 learning notes", () => {
  it("provides readable A1 notes with answers and claim-related source links", () => {
    expect(a1LearningNotes).toHaveLength(4);
    for (const note of a1LearningNotes) {
      expect(note.level).toBe("A1");
      expect(note.summary.length).toBeGreaterThan(10);
      expect(note.sections.length).toBeGreaterThan(0);
      expect(note.practice.answer).toBeTruthy();
      expect(note.practice.feedback).toContain(note.practice.answer);
      expect(note.sources.length).toBeGreaterThan(0);
      for (const source of note.sources) {
        expect(source.url).toMatch(/^https:\/\//);
        expect(source.supports.length).toBeGreaterThan(10);
      }
    }
    expect(a1LearningNotes.find((note) => note.id === "cogul")?.sections.flatMap((section) => section.paragraphs).join(" ")).toContain("çoğu");
  });
});
