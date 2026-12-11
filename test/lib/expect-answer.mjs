/** Mirror of answer logic in public/app.js for tests. */
export function expectAnswer(problem, worksheetOp) {
  if (Array.isArray(problem)) {
    const [n, s] = problem;
    if (worksheetOp === "+") return n + s;
    if (worksheetOp === "-") return n - s;
    if (worksheetOp === "*") return n * s;
    if (worksheetOp === "/" && s) return n / s;
    return NaN;
  }
  if (problem.ans !== undefined) return problem.ans;
  if (problem.t === "b") return expectAnswer([problem.a, problem.b], problem.o || worksheetOp);
  return NaN;
}