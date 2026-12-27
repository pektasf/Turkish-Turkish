import { describe, expect, it } from "vitest";
import {
  canAccessInvitedCommunity,
  canModerateCommunity,
  communityBlockSchema,
  communityCommentSchema,
  communityPostSchema,
  communityReportReviewSchema,
  communityReportSchema,
} from "./communityPolicy";

describe("invited community policy", () => {
  it("requires an active class membership", () => {
    expect(canAccessInvitedCommunity("learner", "active")).toBe(true);
    expect(canAccessInvitedCommunity("learner", "invited")).toBe(false);
    expect(canAccessInvitedCommunity("unknown", "active")).toBe(false);
  });

  it("keeps moderation separate from learner membership", () => {
    expect(canModerateCommunity("moderator")).toBe(true);
    expect(canModerateCommunity("owner")).toBe(true);
    expect(canModerateCommunity("teacher")).toBe(false);
    expect(canModerateCommunity("learner")).toBe(false);
  });

  it("accepts text-only bounded posts and one-level comments", () => {
    expect(communityPostSchema.safeParse({ channelId: 1, body: "Merhaba sınıf!" }).success).toBe(true);
    expect(communityPostSchema.safeParse({ channelId: 1, body: "x".repeat(2001) }).success).toBe(false);
    expect(communityCommentSchema.safeParse({ postId: 1, body: "Teşekkürler." }).success).toBe(true);
  });

  it("accepts bounded report and block requests and rejects extra fields", () => {
    expect(communityReportSchema.safeParse({ targetType: "post", targetId: 4, reason: "spam" }).success).toBe(true);
    expect(communityReportSchema.safeParse({ targetType: "user", targetId: 4, reason: "spam" }).success).toBe(false);
    expect(communityReportSchema.safeParse({ targetType: "post", targetId: 4, reason: "spam", note: "extra" }).success).toBe(false);
    expect(communityBlockSchema.safeParse({ targetUserId: 5 }).success).toBe(true);
    expect(communityBlockSchema.safeParse({ targetUserId: 0 }).success).toBe(false);
  });

  it("restricts moderator report decisions to supported actions", () => {
    expect(communityReportReviewSchema.safeParse({ reportId: 1, decision: "hide" }).success).toBe(true);
    expect(communityReportReviewSchema.safeParse({ reportId: 1, decision: "dismiss" }).success).toBe(true);
    expect(communityReportReviewSchema.safeParse({ reportId: 1, decision: "delete-user" }).success).toBe(false);
  });
});
