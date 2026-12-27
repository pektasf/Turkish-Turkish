import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { siteRoutes } from "../../client/src/navigation/siteNavigation";
import { SAMPLE_LESSON_ROUTE } from "../../client/src/features/learning/learningUrl";

type Route = { path: string; title: string };
const manifestPath = fileURLToPath(new URL("../../public/manus-routes.json", import.meta.url));
const routes = (JSON.parse(readFileSync(manifestPath, "utf8")) as { routes: Route[] }).routes;
const responsiveWidths = [320, 390, 768, 1440];

test("homepage presents the guest sample lesson and product-first navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Türkçeyi günlük hayatında kullanmaya başla.");
  await expect(page.locator("main").getByRole("link", { name: "Ücretsiz örnek dersi dene" })).toHaveAttribute("href", SAMPLE_LESSON_ROUTE);

  const navLinks = page.locator(".public-desktop-nav a");
  await expect(navLinks).toHaveCount(5);
  await expect(navLinks.nth(0)).toHaveText("Kurslar");
  await expect(navLinks.nth(1)).toHaveText("Üyelik");
  await expect(navLinks.nth(2)).toHaveText("Topluluk");
  await expect(navLinks.nth(3)).toHaveText("Seviye testi");
  await expect(navLinks.nth(3)).toHaveAttribute("href", "/seviye-testi");
});

test("course catalog separates the available free A1 start from planned paid courses", async ({ page }) => {
  await page.goto("/dersler");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Hedefini seç.");
  await expect(page.getByText("Şimdi erişilebilir")).toBeVisible();
  await expect(page.getByText("Katalog hazırlanıyor")).toBeVisible();
  await expect(page.getByRole("link", { name: "Ücretsiz derse başla" })).toHaveAttribute("href", SAMPLE_LESSON_ROUTE);
  await expect(page.getByRole("link", { name: "Üyelik seçeneklerini gör" })).toHaveAttribute("href", "/uyelik");
});

test("homepage describes the current free start without invented audience metrics", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Ücretsiz A1 başlangıcı")).toBeVisible();
  await expect(page.locator("main")).not.toContainText("4.9 / 5");
  await expect(page.locator("main")).not.toContainText("12 ülkeden öğrenciler");
  await expect(page.locator("main")).not.toContainText("En çok tercih edilen");
});

for (const route of routes) {
  const contract = siteRoutes.find((siteRoute) => siteRoute.path === route.path);
  test(`public route ${route.path} renders its route marker and primary content`, async ({ page }) => {
    expect(contract, `Missing siteRoutes contract for manifest route ${route.path}`).toBeDefined();
    await page.goto(route.path);
    await expect(page.locator("[data-route]").first()).toHaveAttribute("data-route", route.path);
    if (!contract!.authRequired) {
      await expect(page.locator("main").first()).toBeVisible();
      await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
    }
  });
}

test("/404 renders the explicit Turkish not-found page", async ({ page }) => {
  await page.goto("/404");
  await expect(page).toHaveURL(/\/404$/);
  const notFound = page.locator('[data-not-found="true"]');
  await expect(notFound).toBeVisible();
  await expect(notFound).toContainText(/sayfa bulunamadı/i);
  await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
});

test("unknown paths preserve the URL and render the Turkish not-found contract", async ({ page }) => {
  const unknownPath = "/e2e-bilinmeyen-yol-7f39";
  await page.goto(unknownPath);
  await expect(page).toHaveURL(new RegExp(`${unknownPath}$`));
  const notFound = page.locator('[data-not-found="true"]');
  await expect(notFound).toBeVisible();
  await expect(notFound).toContainText(/sayfa bulunamadı/i);
  await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
});

for (const route of routes) {
  test(`public route ${route.path} has no horizontal overflow at supported widths`, async ({ page }) => {
    for (const width of responsiveWidths) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route.path);
      await expect(page.locator("[data-route]").first()).toHaveAttribute("data-route", route.path);
      const dimensions = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(
        dimensions.scrollWidth,
        `${route.path} overflows at ${width}px: ${dimensions.scrollWidth}px > ${dimensions.innerWidth}px`,
      ).toBeLessThanOrEqual(dimensions.innerWidth + 1);
    }
  });
}
