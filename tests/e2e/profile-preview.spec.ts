import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { siteRoutes } from "../../client/src/navigation/siteNavigation";

const manifestPath = fileURLToPath(new URL("../../public/manus-routes.json", import.meta.url));
const routeManifest = JSON.parse(readFileSync(manifestPath, "utf8")) as { routes: Array<{ path: string; title: string }> };

async function mockAuth(page: import("@playwright/test").Page, user: object | null) {
  await page.route("**/api/trpc/auth.me**", route => route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify({ result: { data: { json: user } } }),
  }));
}

test("profile route is registered as planned and excluded from navigation", async () => {
  expect(routeManifest.routes.some(route => route.path === "/profil")).toBe(true);
  const profile = siteRoutes.find(route => route.path === "/profil");
  expect(profile).toMatchObject({ audience: "member", phase: "planned", authRequired: true });
});

test("logged-out profile offers login and returns to /profil", async ({ page }) => {
  await mockAuth(page, null);
  await page.goto("/profil");
  await expect(page.getByRole("heading", { name: "Profilini görüntüle" })).toBeVisible();
  await page.evaluate(() => {
    window.__MANUS_CONFIG__ = { oauthPortalUrl: "https://login.example.test", projectId: "profile-preview-test", apiUrl: "", apiBrowserKey: "" };
  });
  const oauthNavigation = page.waitForRequest(request => request.url().includes("login.example.test/app-auth"));
  await page.getByRole("button", { name: "Giriş yap" }).click();
  const oauthRequest = await oauthNavigation;
  const state = new URL(oauthRequest.url()).searchParams.get("state");
  expect(state).toBeTruthy();
  expect(JSON.parse(atob(state!)).returnPath).toBe("/profil");
});

test("authenticated profile saves only blank-by-default preferences to local preview storage", async ({ page }) => {
  await mockAuth(page, { id: 17, name: "Not shown", email: "private@example.test" });
  await page.goto("/profil");
  await expect(page.getByRole("heading", { name: "Profilin" })).toBeVisible();
  await expect(page.getByText("Bu önizleme tercihleri yalnızca bu tarayıcıda saklar; hesaba eşitlenmez.")).toBeVisible();
  await expect(page.getByLabel("Takma ad")).toHaveValue("");
  await expect(page.getByLabel("Öğrenme hedefi")).toHaveValue("");
  await expect(page.getByText("private@example.test")).toHaveCount(0);
  await page.getByLabel("Takma ad").fill("Ada");
  await page.getByLabel("Öğrenme hedefi").fill("Günlük konuşma");
  await page.getByLabel("Hedef seviye").selectOption("A1");
  await page.getByLabel("Arayüz dili").selectOption("tr");
  await page.getByRole("button", { name: "Tercihleri bu tarayıcıda kaydet" }).click();
  await expect(page.getByRole("status")).toContainText("Bu tarayıcıya kaydedildi");
  const stored = await page.evaluate(() => localStorage.getItem("turkce-akademi-profile-preview-v1"));
  expect(JSON.parse(stored!)).toEqual({ nickname: "Ada", learningGoal: "Günlük konuşma", targetLevel: "A1", uiLocale: "tr" });
  await page.reload();
  await expect(page.getByLabel("Takma ad")).toHaveValue("Ada");
});

test("profile preview has no horizontal overflow at 390px", async ({ page }) => {
  await mockAuth(page, { id: 17 });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/profil");
  await expect(page.getByRole("heading", { name: "Profilin" })).toBeVisible();
  const widths = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth }));
  expect(widths.scrollWidth).toBeLessThanOrEqual(widths.innerWidth + 1);
});
