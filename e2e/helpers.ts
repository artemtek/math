import { expect, type Page } from "@playwright/test";

type Problem =
  | [number, number]
  | {
      t?: string;
      o?: string;
      a?: number;
      b?: number;
      ans?: number | string;
    };

type WorksheetData = { op: string; problems: Problem[] };

export function expectAnswer(problem: Problem, worksheetOp: string): number | string {
  if (Array.isArray(problem)) {
    const [n, s] = problem;
    if (worksheetOp === "+") return n + s;
    if (worksheetOp === "-") return n - s;
    if (worksheetOp === "*") return n * s;
    if (worksheetOp === "/" && s) return n / s;
    return NaN;
  }
  if (problem.ans !== undefined) return problem.ans;
  if (problem.t === "b" && problem.a !== undefined && problem.b !== undefined) {
    return expectAnswer([problem.a, problem.b], problem.o || worksheetOp);
  }
  return NaN;
}

export async function readWorksheetData(page: Page): Promise<WorksheetData> {
  const raw = await page.locator("#worksheet-data").textContent();
  if (!raw) throw new Error("missing #worksheet-data");
  return JSON.parse(raw) as WorksheetData;
}

/** Fill every problem correctly; wait until the sheet shows a perfect score. */
export async function solveWorksheet(page: Page) {
  const { op, problems } = await readWorksheetData(page);
  const items = page.locator("ol.worksheet > li");
  const count = await items.count();
  if (count !== problems.length) {
    throw new Error(`expected ${problems.length} problems, found ${count}`);
  }

  for (let i = 0; i < problems.length; i++) {
    const problem = problems[i];
    const ans = expectAnswer(problem, op);
    const li = items.nth(i);
    const frac = li.locator(".frac-in");
    if (await frac.count()) {
      const s = String(ans);
      const m = s.match(/^(\d+)\/(\d+)$/);
      if (!m) throw new Error(`expected fraction answer at problem ${i + 1}, got ${s}`);
      await li.locator('[data-part="n"]').fill(m[1]);
      await li.locator('[data-part="d"]').fill(m[2]);
    } else {
      await li.locator("input:not(.part)").fill(String(ans));
    }
    await expect(li).toHaveClass(/ok/);
  }

  await expect(page.locator("#summary")).toHaveClass(/win/);
  await expect(page.locator("#score-count")).toHaveText(`${problems.length} / ${problems.length}`);
}