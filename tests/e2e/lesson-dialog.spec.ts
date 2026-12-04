import { expect, test } from "@playwright/test";

for (const viewport of [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
]) {
  test(`A1 lesson dialog fills the ${viewport.name} viewport and preserves modal behavior`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("/ogrenme");

    const trigger = page.locator(".resume-cta");
    await expect(trigger).toBeVisible();
    await trigger.focus();
    const previousOverflow = await page.locator("body").evaluate((body) => body.style.overflow);
    const previousInertStates = await page.evaluate(() => Array.from(document.querySelector(".learning-page")?.children ?? []).map((element) => element instanceof HTMLElement && element.inert));
    await trigger.click();

    const dialog = page.getByRole("dialog", { name: "A1 Seviye 1 dersi" });
    const panel = page.locator(".a1-lesson-player");
    const close = page.getByRole("button", { name: "Dersi kapat" });
    await expect(dialog).toBeVisible();
    await expect(close).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.activeElement?.closest('[role="dialog"]') !== null)).toBe(true);
    await expect.poll(() => page.locator("body").evaluate((body) => body.style.overflow)).toBe("hidden");

    const geometry = await dialog.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      const panelElement = element.querySelector<HTMLElement>(".a1-lesson-player")!;
      return {
        left: rect.left,
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height,
        clientHeight: panelElement.clientHeight,
        scrollHeight: panelElement.scrollHeight,
      };
    });
    expect(geometry.left).toBe(0);
    expect(geometry.top).toBe(0);
    expect(geometry.right).toBe(viewport.width);
    expect(geometry.bottom).toBe(viewport.height);
    expect(geometry.clientHeight).toBeLessThanOrEqual(viewport.height);
    expect(geometry.scrollHeight).toBeGreaterThan(geometry.clientHeight);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    // The focus loop keeps both ends of the tab sequence inside the modal.
    const focusableCount = await dialog.locator('button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])').count();
    expect(focusableCount).toBeGreaterThan(1);
    await close.focus();
    await page.keyboard.press("Shift+Tab");
    expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true);
    await page.keyboard.press("Tab");
    expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true);

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    expect(await page.locator("body").evaluate((body) => body.style.overflow)).toBe(previousOverflow);
    const restoredInertStates = await page.evaluate(() => Array.from(document.querySelector(".learning-page")?.children ?? []).map((element) => element instanceof HTMLElement && element.inert));
    expect(restoredInertStates).toEqual(previousInertStates);

    await trigger.click();
    await expect(dialog).toBeVisible();
    await close.click();
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    expect(await page.locator("body").evaluate((body) => body.style.overflow)).toBe(previousOverflow);
  });
}
