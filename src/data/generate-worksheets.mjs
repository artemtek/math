import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const levelsDir = path.join(here, "levels");

function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function int(rand, min, max) {
  return min + Math.floor(rand() * (max - min + 1));
}

function pairAddWithin(rand, maxSum, minA = 0) {
  const a = int(rand, minA, maxSum);
  const b = int(rand, 0, maxSum - a);
  return [a, b];
}

function pairAddRange(rand, min, max) {
  return [int(rand, min, max), int(rand, min, max)];
}

function pairSubtract(rand, max) {
  const a = int(rand, 1, max);
  const b = int(rand, 0, a);
  return [a, b];
}

function worksheetOp(rand, kind) {
  if (kind === "g2l2") return "-";
  if (kind === "g2l3") return rand() < 0.5 ? "+" : "-";
  return "+";
}

function makeProblems(rand, kind, op) {
  const problems = [];
  const seen = new Set();
  let guard = 0;
  while (problems.length < 10 && guard < 500) {
    guard += 1;
    let pair;
    if (op === "+") {
      if (kind === "g1l1") pair = pairAddWithin(rand, 10);
      else if (kind === "g1l2") pair = pairAddWithin(rand, 20);
      else if (kind === "g1l3") pair = pairAddRange(rand, 6, 20);
      else if (kind === "g2l1") pair = pairAddRange(rand, 10, 50);
      else pair = pairAddRange(rand, 10, 99);
    } else {
      const max = kind === "g2l2" ? 50 : 99;
      pair = pairSubtract(rand, max);
    }

    const key = `${pair[0]}${op}${pair[1]}`;
    if (seen.has(key)) continue;
    seen.add(key);
    problems.push(pair);
  }
  return problems;
}

const grades = [
  {
    id: "1",
    name: "1st Grade",
    levels: [
      { id: "1", name: "Level 1", kind: "g1l1" },
      { id: "2", name: "Level 2", kind: "g1l2" },
      { id: "3", name: "Level 3", kind: "g1l3" },
    ],
  },
  {
    id: "2",
    name: "2nd Grade",
    levels: [
      { id: "1", name: "Level 1", kind: "g2l1" },
      { id: "2", name: "Level 2", kind: "g2l2" },
      { id: "3", name: "Level 3", kind: "g2l3" },
    ],
  },
];

fs.mkdirSync(levelsDir, { recursive: true });

const catalog = {
  grades: grades.map((grade) => ({
    id: grade.id,
    name: grade.name,
    levels: grade.levels.map((level) => {
      const file = `grade-${grade.id}-level-${level.id}.json`;
      const rand = mulberry32(Number(grade.id) * 100 + Number(level.id) * 17);
      const worksheets = Array.from({ length: 10 }, (_, i) => {
        const op = worksheetOp(rand, level.kind);
        return {
          id: String(i + 1),
          name: `Worksheet ${i + 1}`,
          op,
          problems: makeProblems(rand, level.kind, op),
        };
      });

      const levelPath = path.join(levelsDir, file);
      fs.writeFileSync(
        levelPath,
        JSON.stringify({ gradeId: grade.id, levelId: level.id, worksheets }, null, 2) + "\n",
      );

      return { id: level.id, name: level.name, file };
    }),
  })),
};

fs.writeFileSync(path.join(here, "catalog.json"), JSON.stringify(catalog, null, 2) + "\n");