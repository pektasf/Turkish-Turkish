import { expect, test } from "@playwright/test";

for (const viewport of [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
]) {
  test(`A1 lesson opens as a responsive learning page on ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("/ogrenme");

    const trigger = page.locator(".resume-cta");
    await expect(trigger).toBeVisible();
    await trigger.click();

    const player = page.locator(".learning-page.is-lesson-mode .a1-lesson-player");
    await expect(page).toHaveURL(/lesson=a1-tanisma/);
    await expect(player).toBeVisible();
    await expect(page.getByRole("heading", { name: "Türkçeye başlangıç" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Dersi kapat" })).toBeVisible();

    const dimensions = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.innerWidth + 1);

    await page.getByRole("button", { name: "Dersi kapat" }).click();
    await expect(page).not.toHaveURL(/lesson=/);
    await expect(trigger).toBeVisible();
  });
}
