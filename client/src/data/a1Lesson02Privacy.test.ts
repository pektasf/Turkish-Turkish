import { describe, expect, it } from "vitest";
import { a1UnitById, a1UnitMaterials } from "./a1Curriculum";
import { lessons } from "./lessonContent";

describe("A1-2 privacy-safe content", () => {
  it("preserves the unit objective while making names optional and fictional profiles valid", () => {
    const unit = a1UnitById["a1-2"];
    const content = `${unit.target} ${unit.task} ${unit.assessment} ${a1UnitMaterials["a1-2"].speakingPrompt} ${a1UnitMaterials["a1-2"].writingGuidance}`;
    expect(content).toContain("şehir");
    expect(content).toContain("dil");
    expect(content).toContain("isteğe bağlı");
    expect(content).toContain("hayali");
    expect(content).not.toMatch(/zorunlu.*ad|gerçek adını vermelisin/i);
    expect(lessons.find((item) => item.id === "a1-2")?.objective).toContain("isteğe bağlı");
  });
});
