export type ReviewOutcome = "again" | "hard" | "good";

const REVIEW_INTERVALS = [1, 3, 7] as const;

export type ReviewSchedule = {
  reviewCount: number;
  reviewIntervalDays: number;
  reviewDueAt: Date;
  status: "in_progress" | "needs_review";
};

export function scheduleReview(outcome: ReviewOutcome, previousCount: number, now = new Date()): ReviewSchedule {
  const safeCount = Math.max(0, Math.floor(previousCount));
  if (outcome === "again") {
    return {
      reviewCount: 0,
      reviewIntervalDays: 1,
      reviewDueAt: addDays(now, 1),
      status: "needs_review",
    };
  }

  const nextCount = Math.min(safeCount + 1, REVIEW_INTERVALS.length);
  const interval = outcome === "hard"
    ? REVIEW_INTERVALS[Math.max(0, nextCount - 2)]
    : REVIEW_INTERVALS[nextCount - 1];
  return {
    reviewCount: nextCount,
    reviewIntervalDays: interval,
    reviewDueAt: addDays(now, interval),
    status: "in_progress",
  };
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result;
}

export function isReviewDue(reviewDueAt: Date | null | undefined, now = new Date()): boolean {
  return reviewDueAt !== null && reviewDueAt !== undefined && reviewDueAt.getTime() <= now.getTime();
}
