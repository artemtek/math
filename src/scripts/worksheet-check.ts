type WorksheetData = {
  op: "+" | "-";
  problems: [number, number][];
};

function expectedAnswer(op: WorksheetData["op"], [a, b]: [number, number]) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  return NaN;
}

export function initWorksheetForm() {
  const dataEl = document.getElementById("worksheet-data");
  const form = document.getElementById("worksheet-form");
  const summary = document.getElementById("summary");

  if (!dataEl || !(form instanceof HTMLFormElement) || !summary) return;

  let data: WorksheetData;
  try {
    data = JSON.parse(dataEl.textContent ?? "") as WorksheetData;
  } catch {
    return;
  }

  const { problems, op } = data;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let correct = 0;

    problems.forEach((problem, index) => {
      const input = form.elements.namedItem(`problem-${index}`);
      const result = form.querySelector(`[data-result-for="${index}"]`);
      if (!(input instanceof HTMLInputElement) || !result) return;

      const value = input.value.trim();
      const expected = expectedAnswer(op, problem);
      const ok = value !== "" && Number(value) === expected;

      if (ok) correct += 1;
      result.textContent = ok ? "Correct" : "Incorrect";
    });

    summary.textContent = `${correct} of ${problems.length} correct`;
  });
}