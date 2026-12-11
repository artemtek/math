import { test, expect } from "@playwright/test";
import catalog from "../src/data/catalog.json" with { type: "json" };
import { expectAnswer, solveWorksheet } from "./helpers";

const samples = catalog.grades.map((grade) => {
  const topic = grade.topics[0];
  const skill = topic.skills[0];
  return {
    label: grade.name,
    path: `/${grade.id}/${topic.id}/${skill.id}/worksheet-1.html`,
  };
});

test.describe("worksheet interaction", () => {
  test("grade 1 adding 1 — keypad and perfect score", async ({ page }) => {
    await page.goto("/grade-1/single-digit-addition/adding-1/worksheet-1.html");
    await page.evaluate(() => {
      localStorage.clear();
    });
    await page.reload();

    const first = page.locator("ol.worksheet > li").first();
    await first.locator("input:not(.part)").click();
    await page.locator('.pad button[data-k="3"]').click();
    await page.locator('.pad button[data-k="bk"]').click();
    await page.locator('.pad button[data-k="2"]').click();

    const { op, problems } = JSON.parse(
      (await page.locator("#worksheet-data").textContent()) ?? "{}",
    ) as { op: string; problems: Parameters<typeof expectAnswer>[0][] };
    const expected = expectAnswer(problems[0], op);
    await expect(first.locator("input:not(.part)")).toHaveValue(String(expected));
    await expect(first).toHaveClass(/ok/);

    await solveWorksheet(page);
    await expect(page.locator(".next.go")).toBeVisible();
  });

  for (const { label, path } of samples) {
    test(`solve worksheet 1 — ${label}`, async ({ page }) => {
      await page.goto(path);
      await page.evaluate(() => localStorage.clear());
      await page.reload();
      await solveWorksheet(page);
    });
  }
});