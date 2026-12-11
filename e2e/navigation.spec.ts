import { test, expect } from "@playwright/test";

test("home → grade → topic → skill → worksheet", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("Math Worksheets");

  await page.getByRole("link", { name: "Grade 1", exact: true }).click();
  await expect(page).toHaveURL(/\/grade-1\.html$/);
  await expect(page.locator("h1")).toHaveText("Grade 1");

  await page.getByRole("link", { name: "Single-Digit Addition (+1 to +10)", exact: true }).click();
  await expect(page).toHaveURL(/\/grade-1\/single-digit-addition\.html$/);

  await page.getByRole("link", { name: "Adding 1", exact: true }).click();
  await expect(page).toHaveURL(/\/grade-1\/single-digit-addition\/adding-1\.html$/);
  await expect(page.locator("#progress")).toBeVisible();

  await page.getByRole("link", { name: "Worksheet 1", exact: true }).click();
  await expect(page).toHaveURL(/\/worksheet-1\.html$/);
  await expect(page.locator("#worksheet-form")).toBeVisible();
  await expect(page.locator("ol.worksheet > li").first()).toBeVisible();
});