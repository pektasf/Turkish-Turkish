import { describe, expect, it } from "vitest";
import { lessons } from "./lessonContent";
import {
  a1UnitById,
  a1UnitMaterials,
  a1UnitReadingChecks,
  a1UnitWritingCriteria,
  a1Units,
} from "./a1Curriculum";

describe("A1 içerik kalite kapısı", () => {
  it("12 üniteyi sıralı ve eksiksiz içerik kayıtlarıyla sunar", () => {
    expect(a1Units).toHaveLength(12);
    expect(a1Units.map((unit) => unit.number)).toEqual(
      Array.from({ length: 12 }, (_, index) => index + 1),
    );

    for (const unit of a1Units) {
      expect(unit.id).toBe(`a1-${unit.number}`);
      expect(unit.title.length).toBeGreaterThan(3);
      expect(unit.target.length).toBeGreaterThan(20);
      expect(unit.vocabulary.length).toBeGreaterThan(10);
      expect(unit.grammar.length).toBeGreaterThan(5);
      expect(unit.listening.length).toBeGreaterThan(10);
      expect(unit.speaking.length).toBeGreaterThan(10);
      expect(unit.reading.length).toBeGreaterThan(10);
      expect(unit.writing.length).toBeGreaterThan(10);
      expect(unit.task.length).toBeGreaterThan(20);
      expect(unit.assessment.length).toBeGreaterThan(20);
    }
  });

  it("her A1 ünitesinde dinleme, okuma, yazma ve ölçme malzemesi bulunur", () => {
    for (const unit of a1Units) {
      const material = a1UnitMaterials[unit.id];
      const readingCheck = a1UnitReadingChecks[unit.id];
      const writingCriteria = a1UnitWritingCriteria[unit.id];

      expect(material).toBeDefined();
      expect(material.listeningText.length).toBeGreaterThan(20);
      expect(material.readingText.length).toBeGreaterThan(20);
      expect(material.speakingPrompt.length).toBeGreaterThan(15);
      expect(material.writingGuidance.length).toBeGreaterThan(15);

      expect(readingCheck).toBeDefined();
      expect(readingCheck.question.endsWith("?")).toBe(true);
      expect(readingCheck.answer.length).toBeGreaterThan(2);
      expect(readingCheck.distractor.length).toBeGreaterThan(2);
      expect(readingCheck.answer).not.toBe(readingCheck.distractor);

      expect(writingCriteria).toBeDefined();
      expect(writingCriteria.groups.length).toBeGreaterThanOrEqual(2);
      expect(writingCriteria.groups.every((group) => group.length > 0)).toBe(true);
      expect(writingCriteria.minimumGroups).toBeGreaterThanOrEqual(2);
      expect(writingCriteria.minimumGroups).toBeLessThanOrEqual(writingCriteria.groups.length);
      expect(writingCriteria.minimumLength).toBeGreaterThanOrEqual(20);
      expect(writingCriteria.minimumSentences).toBeGreaterThanOrEqual(1);
    }
  });

  it("A1-1 referans dersi rota ve mini pratik ile eşleşir", () => {
    const referenceLesson = lessons.find((lesson) => lesson.id === "a1-tanisma");
    const firstUnit = a1UnitById["a1-1"];

    expect(referenceLesson).toBeDefined();
    if (!referenceLesson) throw new Error("A1-1 referans dersi bulunamadı");
    expect(firstUnit.lessonIds).toContain("a1-tanisma");
    expect(referenceLesson.level).toBe("A1");
    expect(referenceLesson.options).toHaveLength(4);
    expect(referenceLesson.answer).toBeGreaterThanOrEqual(0);
    expect(referenceLesson.answer).toBeLessThan(referenceLesson.options.length);
    expect(referenceLesson.explanation.length).toBeGreaterThan(20);

    const material = a1UnitMaterials["a1-1"];
    expect(material.listeningText).toContain("Memnun oldum");
    expect(material.readingText).toContain("İspanya");
    expect(a1UnitReadingChecks["a1-1"].answer).toContain("İspanya");
  });

  it("önemli A1 ünitelerinin yapılandırılmış ders bağlantıları vardır", () => {
    for (const lessonId of ["a1-tanisma", "a1-2", "a1-10", "a1-11"]) {
      expect(lessons.find((lesson) => lesson.id === lessonId)).toBeDefined();
    }
    expect(a1UnitById["a1-2"].lessonIds).toContain("a1-2");
    expect(a1UnitById["a1-10"].lessonIds).toContain("a1-10");
    expect(a1UnitById["a1-11"].lessonIds).toContain("a1-11");
  });

  it("ikinci uzman turunun must-fix içerik hizalamalarını korur", () => {
    expect(a1UnitById["a1-3"].task).toContain("altı eylemi");
    expect(a1UnitById["a1-3"].assessment).toContain("Altı eylemi");

    expect(a1UnitById["a1-6"].task).toContain("gün, saat ve yer");
    expect(a1UnitById["a1-6"].assessment).toContain("daveti");

    expect(a1UnitById["a1-8"].task).toContain("etkinliği öner");
    expect(a1UnitMaterials["a1-8"].writingGuidance).toContain("neden");

    expect(a1UnitById["a1-9"].task).toContain("Merkez durağını");
    expect(a1UnitById["a1-9"].task).toContain("Kursu");
    expect(a1UnitById["a1-9"].assessment).toContain("üç ayrı kısa cümlede");

    expect(a1UnitWritingCriteria["a1-10"].requireDistinctGroupSentences).toBe(true);
    expect(a1UnitById["a1-10"].task).toContain("birinci cümlede");
    expect(a1UnitById["a1-10"].assessment).toContain("Üç ayrı cümlede");

    expect(a1UnitById["a1-11"].speaking).toContain("tam dört");
    expect(a1UnitById["a1-11"].writing).toContain("tam dört");
    expect(a1UnitById["a1-11"].assessment).toContain("Tam dört");

    expect(a1UnitById["a1-12"].task).toContain("20 dakikada dört bölümlü");
    expect(a1UnitById["a1-12"].task).toContain("yarın veya gelecek hafta");
    expect(a1UnitById["a1-12"].assessment).toContain("dinleme ve okuma");
  });

  it("Ünite 5–6 yemek ve hobi/davet standardını eksiksiz taşır", () => {
    const unit5 = a1UnitById["a1-5"];
    const unit6 = a1UnitById["a1-6"];
    for (const unit of [unit5, unit6]) {
      expect(unit.noticing?.length).toBeGreaterThan(20);
      expect(unit.controlledPractice?.length).toBeGreaterThan(20);
      expect(unit.reflection?.length).toBeGreaterThan(20);
      expect(unit.task.length).toBeGreaterThan(40);
      expect(unit.assessment.length).toBeGreaterThan(30);
    }
    expect(unit5.title).toContain("Yemek");
    expect(unit5.grammar).toContain("belirtme");
    expect(unit6.title).toContain("Hobiler");
    expect(unit6.grammar).toContain("ister misin");
    expect(a1UnitMaterials["a1-5"].readingText).toContain("fiyat");
    expect(a1UnitMaterials["a1-6"].readingText).toContain("davet");
  });
});
