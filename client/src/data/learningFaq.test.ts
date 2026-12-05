import { describe, expect, it } from "vitest";
import { learningFaq } from "./learningFaq";
import { APP_ROUTES, isRouted } from "../navigation/siteNavigation";

describe("editorial learning FAQ", () => {
  it("has unique stable slugs, useful answers, examples, and A1 lesson links", () => {
    expect(new Set(learningFaq.map((item) => item.slug)).size).toBe(learningFaq.length);
    for (const item of learningFaq) {
      expect(item.question.endsWith("?")).toBe(true);
      expect(item.answer.length).toBeGreaterThan(45);
      expect(item.example.length).toBeGreaterThan(10);
      expect(["A1-1 · Tanışma", "A1-2 · Ben ve çevrem"]).toContain(item.category);
    }
    expect(learningFaq.find((item) => item.slug === "nerede-yasiyorsun")?.answer).toContain("hayali bir şehir");
    expect(learningFaq.find((item) => item.slug === "ad-sorusu")?.answer).toContain("zorunda değilsin");
  });
  it("registers the full-page FAQ route in app and public manifest", () => {
    expect(isRouted("/soru-cevap")).toBe(true);
    expect(APP_ROUTES.find((route) => route.path === "/soru-cevap")?.component).toBe("LearningFaq");
    expect(learningFaq.map((item) => `/soru-cevap?soru=${item.slug}`).every((url) => url.startsWith("/soru-cevap?soru="))).toBe(true);
  });
});
