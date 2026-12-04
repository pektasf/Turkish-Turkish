import { describe, expect, it } from "vitest";
import { getRouteContract } from "./siteNavigation";
import { getShellPolicy } from "./shellPolicy";

describe("route shell audience policy", () => {
  it("keeps the five public routes on public navigation with the sample CTA", () => {
    for (const path of ["/", "/dersler", "/seviye-testi", "/mufredat", "/notlar"]) {
      const policy = getShellPolicy(path);
      expect(getRouteContract(path)?.audience, path).toBe("public");
      expect(policy.audience, path).toBe("public");
      expect(policy.showSampleLessonCta, path).toBe(true);
      expect(policy.navigation.some((route) => route.path === "/dersler"), path).toBe(true);
    }
  });

  it("uses member navigation without the public sample CTA on the three member routes", () => {
    for (const path of ["/ogrenme", "/yazma", "/konusma"]) {
      const contract = getRouteContract(path);
      const policy = getShellPolicy(path);
      expect(contract?.audience, path).toBe("member");
      expect(contract?.authRequired ?? false, path).toBe(false);
      expect(policy.audience, path).toBe("member");
      expect(policy.showSampleLessonCta, path).toBe(false);
      expect(policy.navigation.some((route) => route.path === path), path).toBe(true);
      expect(policy.navigation.every((route) => route.audience === "member"), path).toBe(true);
    }
  });
});
