import { describe, expect, it } from "vitest";
import { canBookLiveLesson, freeCoreRemainsAvailable, isEntitlementActive, webhookEventSchema } from "./commercePolicy";

describe("commerce and live lesson policy", () => {
  const now = new Date("2026-12-19T00:00:00.000Z");

  it("does not treat revoked or expired access as active", () => {
    expect(isEntitlementActive("active", null, now)).toBe(true);
    expect(isEntitlementActive("trialing", new Date("2026-12-20T00:00:00.000Z"), now)).toBe(true);
    expect(isEntitlementActive("active", new Date("2026-12-18T00:00:00.000Z"), now)).toBe(false);
    expect(isEntitlementActive("revoked", null, now)).toBe(false);
  });

  it("keeps free learning independent from paid entitlement", () => {
    expect(freeCoreRemainsAvailable()).toBe(true);
  });

  it("enforces scheduled lesson capacity", () => {
    expect(canBookLiveLesson("scheduled", 2, 1)).toBe(true);
    expect(canBookLiveLesson("scheduled", 2, 2)).toBe(false);
    expect(canBookLiveLesson("cancelled", 2, 0)).toBe(false);
  });

  it("requires provider event ids for idempotent webhook handling", () => {
    expect(webhookEventSchema.safeParse({ provider: "stripe", providerEventId: "evt_12345678", eventType: "invoice.paid", payload: {} }).success).toBe(true);
    expect(webhookEventSchema.safeParse({ provider: "stripe", providerEventId: "", eventType: "invoice.paid", payload: {} }).success).toBe(false);
  });
});
