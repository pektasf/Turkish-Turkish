import { z } from "zod";

export const webhookEventSchema = z.object({
  provider: z.enum(["stripe", "manual"]),
  providerEventId: z.string().trim().min(8).max(160),
  eventType: z.string().trim().min(3).max(80),
  payload: z.record(z.string(), z.unknown()),
}).strict();

export const bookingSchema = z.object({
  liveLessonId: z.number().int().positive(),
}).strict();

export function isEntitlementActive(status: string, currentPeriodEnd: Date | null, now = new Date()): boolean {
  if (status !== "active" && status !== "trialing") return false;
  return currentPeriodEnd === null || currentPeriodEnd.getTime() > now.getTime();
}

export function freeCoreRemainsAvailable(): true {
  return true;
}

export function canBookLiveLesson(status: string, capacity: number, bookedCount: number): boolean {
  return status === "scheduled" && capacity > 0 && bookedCount < capacity;
}
