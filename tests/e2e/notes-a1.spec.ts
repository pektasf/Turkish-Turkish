import { expect, test } from "@playwright/test";

test("A1 pratikleri seçimle kontrol edilir, klavyeyle kullanılabilir ve mobilde taşmaz", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/notlar");

  await expect(page.getByRole("heading", { name: "Türk alfabesi: 29 harf" })).toBeVisible();
  const alphabetPractice = page.locator("#alfabe form");
  const alphabetStatus = alphabetPractice.getByRole("status");
  await expect(alphabetStatus).toHaveCount(0);
  await expect(alphabetPractice.getByText("Cevap: 29", { exact: true })).toHaveCount(0);

  const incorrectOption = alphabetPractice.getByRole("radio", { name: "26" });
  await incorrectOption.check();
  await alphabetPractice.getByRole("button", { name: "Kontrol et" }).click();
  await expect(alphabetStatus).toContainText("Yanlış.");
  await expect(alphabetStatus).toContainText("Cevap: 29");
  await expect(alphabetStatus).toContainText("Türk alfabesinde 29 harf vardır.");

  const correctOption = alphabetPractice.getByRole("radio", { name: "29" });
  await correctOption.check();
  await alphabetPractice.getByRole("button", { name: "Kontrol et" }).click();
  await expect(alphabetStatus).toContainText("Doğru!");
  await expect(alphabetStatus).toContainText("Cevap: 29");

  const pluralPractice = page.locator("#cogul form");
  await pluralPractice.getByRole("radio", { name: "evlar" }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(pluralPractice.getByRole("radio", { name: "evler", exact: true })).toBeChecked();
  await page.keyboard.press("Tab");
  await expect(pluralPractice.getByRole("button", { name: "Kontrol et" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(pluralPractice.getByRole("status")).toContainText("Doğru!");

  await expect(page.getByRole("link", { name: "Türk Dil Kurumu: Ses, harf ve alfabe" })).toHaveAttribute("href", "https://tdk.gov.tr/icerik/yazim-kurallari/ses-harf-ve-alfabe/");
  await expect(page.getByRole("heading", { name: "Çoğul eki: -lar / -ler" })).toBeVisible();
  const dimensions = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});
