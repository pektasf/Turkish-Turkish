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
