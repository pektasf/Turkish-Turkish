import { describe, expect, it } from "vitest";
import { canAccessInvitedCommunity, canModerateCommunity, communityCommentSchema, communityPostSchema } from "./communityPolicy";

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
});
