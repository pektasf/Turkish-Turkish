import { describe, expect, it } from "vitest";
import { isReviewDue, scheduleReview } from "./reviewSchedule";

describe("review schedule", () => {
  const now = new Date("2026-12-19T00:00:00.000Z");

  it("schedules the first three good reviews at 1, 3 and 7 days", () => {
    expect(scheduleReview("good", 0, now).reviewIntervalDays).toBe(1);
    expect(scheduleReview("good", 1, now).reviewIntervalDays).toBe(3);
    expect(scheduleReview("good", 2, now).reviewIntervalDays).toBe(7);
  });

  it("keeps a difficult item in the short review loop and resets again", () => {
    expect(scheduleReview("hard", 2, now).reviewIntervalDays).toBe(3);
    const again = scheduleReview("again", 3, now);
    expect(again).toMatchObject({ reviewCount: 0, reviewIntervalDays: 1, status: "needs_review" });
    expect(again.reviewDueAt.toISOString()).toBe("2026-12-20T00:00:00.000Z");
  });

  it("identifies due items without treating missing dates as due", () => {
    expect(isReviewDue(new Date("2026-12-18T00:00:00.000Z"), now)).toBe(true);
    expect(isReviewDue(new Date("2026-12-20T00:00:00.000Z"), now)).toBe(false);
    expect(isReviewDue(null, now)).toBe(false);
  });
});
