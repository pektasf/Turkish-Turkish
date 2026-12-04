import { describe, expect, it } from "vitest";
import { MOBILE_MENU_ID, mobileMenuButtonLabel, shouldCloseMobileMenuOnKeydown } from "./mobileMenu";

describe("mobile navigation contract", () => {
  it("exposes a stable controlled navigation id and state labels", () => {
    expect(MOBILE_MENU_ID).toBe("mobile-primary-navigation");
    expect(mobileMenuButtonLabel(false)).toBe("Menüyü aç");
    expect(mobileMenuButtonLabel(true)).toBe("Menüyü kapat");
  });

  it("closes only for Escape", () => {
    expect(shouldCloseMobileMenuOnKeydown({ key: "Escape" })).toBe(true);
    expect(shouldCloseMobileMenuOnKeydown({ key: "Enter" })).toBe(false);
    expect(shouldCloseMobileMenuOnKeydown({ key: "Tab" })).toBe(false);
  });
});
