import { z } from "zod";

export const communityPostSchema = z.object({
  channelId: z.number().int().positive(),
  body: z.string().trim().min(1).max(2000),
}).strict();

export const communityCommentSchema = z.object({
  postId: z.number().int().positive(),
  body: z.string().trim().min(1).max(1000),
}).strict();

export type CommunityRole = "owner" | "teacher" | "moderator" | "learner";

export function canAccessInvitedCommunity(role: string, status: string): boolean {
  return status === "active" && ["owner", "teacher", "moderator", "learner"].includes(role);
}

export function canModerateCommunity(role: string): boolean {
  return ["owner", "moderator"].includes(role);
}
