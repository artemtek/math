function normalizeAnswer(value) {
  return String(value).trim().toLowerCase().replace(/\s+/g, " ");
}

function answersMatch(expected, given) {
  if (expected === undefined || expected === null) return false;
  const a = normalizeAnswer(given);
  if (a === "") return false;

  if (typeof expected === "number") {
    const g = Number(a);
    if (Number.isNaN(g)) return false;
    return Math.abs(g - expected) < 0.011;
  }

  const e = normalizeAnswer(expected);
  if (e === a) return true;

  if (/^\d+\s+\d+\/\d+$/.test(e)) {
  const mixed = e.replace(/(\d+)\s+(\d+)\/(\d+)/, (_, w, n, d) => `${Number(w) * Number(d) + Number(n)}/${d}`);
  if (normalizeAnswer(mixed) === a) return true;
  }

  return false;
}

function expectedFromProblem(problem, worksheetOp) {
  if (Array.isArray(problem)) {
    const [x, y] = problem;
    if (worksheetOp === "+") return x + y;
    if (worksheetOp === "-") return x - y;
    if (worksheetOp === "*") return x * y;
    if (worksheetOp === "/") return y ? x / y : NaN;
    return NaN;
  }
  if (problem.ans !== undefined) return problem.ans;
  if (problem.t === "b") {
    return expectedFromProblem([problem.a, problem.b], problem.o || worksheetOp);
  }
  return undefined;
}

function initWorksheetForm() {
  const dataEl = document.getElementById("worksheet-data");
  const form = document.getElementById("worksheet-form");
  const summary = document.getElementById("summary");
  if (!dataEl || !form || !summary) return;

  let data;
  try {
    data = JSON.parse(dataEl.textContent || "");
  } catch {
    return;
  }

  const { problems, op } = data;
  if (!problems) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let correct = 0;

    problems.forEach((problem, index) => {
      const input = form.elements.namedItem(`problem-${index}`);
      const result = form.querySelector(`[data-result-for="${index}"]`);
      if (!input || !result) return;

      const value = "value" in input ? input.value : "";
      const expected = expectedFromProblem(problem, op);
      const ok = answersMatch(expected, value);
      if (ok) correct += 1;
      result.textContent = ok ? "Correct" : "Incorrect";
    });

    summary.textContent = `${correct} of ${problems.length} correct`;
  });
}

initWorksheetForm();