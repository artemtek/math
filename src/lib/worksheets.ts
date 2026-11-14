import catalog from "../data/catalog.json";
import grade1Level1 from "../data/levels/grade-1-level-1.json";
import grade1Level2 from "../data/levels/grade-1-level-2.json";
import grade1Level3 from "../data/levels/grade-1-level-3.json";
import grade2Level1 from "../data/levels/grade-2-level-1.json";
import grade2Level2 from "../data/levels/grade-2-level-2.json";
import grade2Level3 from "../data/levels/grade-2-level-3.json";

export type Op = "+" | "-";

export type Problem = [a: number, b: number];

export type Worksheet = {
  id: string;
  name: string;
  op: Op;
  problems: Problem[];
};

export type Level = {
  id: string;
  name: string;
  worksheets: Worksheet[];
};

export type Grade = {
  id: string;
  name: string;
  levels: Level[];
};

type LevelPayload = { worksheets: Worksheet[] };

const worksheetsByLevel: Record<string, Worksheet[]> = {
  "1/1": (grade1Level1 as LevelPayload).worksheets,
  "1/2": (grade1Level2 as LevelPayload).worksheets,
  "1/3": (grade1Level3 as LevelPayload).worksheets,
  "2/1": (grade2Level1 as LevelPayload).worksheets,
  "2/2": (grade2Level2 as LevelPayload).worksheets,
  "2/3": (grade2Level3 as LevelPayload).worksheets,
};

export const grades: Grade[] = catalog.grades.map((grade) => ({
  id: grade.id,
  name: grade.name,
  levels: grade.levels.map((level) => ({
    id: level.id,
    name: level.name,
    worksheets: worksheetsByLevel[`${grade.id}/${level.id}`],
  })),
}));

export function getGrade(gradeId: string) {
  return grades.find((grade) => grade.id === gradeId);
}

export function getLevel(gradeId: string, levelId: string) {
  return getGrade(gradeId)?.levels.find((level) => level.id === levelId);
}

export function getWorksheet(gradeId: string, levelId: string, worksheetId: string) {
  return getLevel(gradeId, levelId)?.worksheets.find((worksheet) => worksheet.id === worksheetId);
}

export function formatProblem(problem: Problem, op: Op) {
  return `${problem[0]} ${op} ${problem[1]} =`;
}