import catalog from "../data/catalog.json";

export type WorksheetOp = string;

export type Problem =
  | [a: number, b: number]
  | {
      t: string;
      o?: string;
      a?: number;
      b?: number;
      c?: number;
      s?: number;
      p?: number;
      d?: string;
      ans?: number | string;
    };

export type Worksheet = {
  id: string;
  name: string;
  op: WorksheetOp;
  problems: Problem[];
};

export type Skill = {
  id: string;
  name: string;
  op: WorksheetOp;
  file: string;
  worksheets: Worksheet[];
};

export type Topic = {
  id: string;
  name: string;
  skills: Skill[];
};

export type Grade = {
  id: string;
  name: string;
  topics: Topic[];
};

type SkillPayload = {
  gradeId: string;
  topicId: string;
  skillId: string;
  skillName: string;
  topicName: string;
  gradeName: string;
  worksheets: Worksheet[];
};

const skillModules = import.meta.glob<SkillPayload>("../data/skills/*.json", { eager: true });

function loadSkill(file: string): Worksheet[] {
  const entry = Object.entries(skillModules).find(([path]) => path.endsWith(`/${file}`));
  return entry ? entry[1].worksheets : [];
}

export const grades: Grade[] = catalog.grades.map((grade) => ({
  id: grade.id,
  name: grade.name,
  topics: grade.topics.map((topic) => ({
    id: topic.id,
    name: topic.name,
    skills: topic.skills.map((skill) => ({
      id: skill.id,
      name: skill.name,
      op: skill.op,
      file: skill.file,
      worksheets: loadSkill(skill.file),
    })),
  })),
}));

export type NavRef = {
  gradeId: string;
  topicId: string;
  skillId: string;
  worksheetId: string;
  href: string;
  label: string;
};

export type SkillContext = {
  grade: Grade;
  topic: Topic;
  skill: Skill;
};

function isRich(problem: Problem): problem is Exclude<Problem, [number, number]> {
  return !Array.isArray(problem);
}

export function formatProblem(problem: Problem, worksheetOp: WorksheetOp): string {
  if (Array.isArray(problem)) {
    return `${problem[0]} ${worksheetOp} ${problem[1]} =`;
  }
  if (problem.d) return problem.d;
  if (problem.t === "b" && problem.a !== undefined && problem.b !== undefined) {
    return `${problem.a} ${problem.o ?? worksheetOp} ${problem.b} =`;
  }
  if (problem.t === "c" && problem.a !== undefined && problem.b !== undefined) {
    return `${problem.a} ___ ${problem.b}`;
  }
  if (problem.t === "m" && problem.a !== undefined && problem.s !== undefined) {
    return `${problem.a} ${problem.o ?? "+"} ___ = ${problem.s}`;
  }
  if (problem.t === "3" && problem.a !== undefined && problem.b !== undefined && problem.c !== undefined) {
    return `${problem.a} + ${problem.b} + ${problem.c} =`;
  }
  if (problem.t === "mf" && problem.a !== undefined && problem.p !== undefined) {
    return `${problem.a} × ___ = ${problem.p}`;
  }
  return "Solve:";
}

export function problemInputType(problem: Problem): "text" | "number" {
  if (Array.isArray(problem)) return "number";
  if (!isRich(problem)) return "number";
  if (["c", "fc", "dc", "num", "fs", "fx", "fa", "fe", "dr"].includes(problem.t)) return "text";
  if (problem.d && problem.d.includes("___") && problem.t !== "b") return "text";
  return "number";
}

export function getGrade(gradeId: string) {
  return grades.find((g) => g.id === gradeId);
}

export function getTopic(gradeId: string, topicId: string) {
  return getGrade(gradeId)?.topics.find((t) => t.id === topicId);
}

export function getSkill(gradeId: string, topicId: string, skillId: string) {
  return getTopic(gradeId, topicId)?.skills.find((s) => s.id === skillId);
}

export function getWorksheet(gradeId: string, topicId: string, skillId: string, worksheetId: string) {
  return getSkill(gradeId, topicId, skillId)?.worksheets.find((w) => w.id === worksheetId);
}

function sitePath(relative: string) {
  const base = import.meta.env.BASE_URL;
  const segment = relative.replace(/^\//, "");
  return `${base}${segment}`;
}

export function homePath() {
  return import.meta.env.BASE_URL;
}

export function gradePath(gradeId: string) {
  return sitePath(`${gradeId}.html`);
}

export function topicPath(gradeId: string, topicId: string) {
  return sitePath(`${gradeId}/${topicId}.html`);
}

export function skillPath(gradeId: string, topicId: string, skillId: string) {
  return sitePath(`${gradeId}/${topicId}/${skillId}.html`);
}

export function worksheetPath(gradeId: string, topicId: string, skillId: string, worksheetId: string) {
  return sitePath(`${gradeId}/${topicId}/${skillId}/worksheet-${worksheetId}.html`);
}

export function flattenSkills(): SkillContext[] {
  const list: SkillContext[] = [];
  for (const grade of grades) {
    for (const topic of grade.topics) {
      for (const skill of topic.skills) {
        list.push({ grade, topic, skill });
      }
    }
  }
  return list;
}

export function getNextWorksheet(
  gradeId: string,
  topicId: string,
  skillId: string,
  worksheetId: string,
): NavRef | null {
  const skill = getSkill(gradeId, topicId, skillId);
  if (!skill) return null;

  const wsNum = Number(worksheetId);
  if (wsNum < 5) {
    const nextId = String(wsNum + 1);
    return {
      gradeId,
      topicId,
      skillId,
      worksheetId: nextId,
      href: worksheetPath(gradeId, topicId, skillId, nextId),
      label: `Worksheet ${nextId}`,
    };
  }

  const order = flattenSkills();
  const idx = order.findIndex(
    (s) => s.grade.id === gradeId && s.topic.id === topicId && s.skill.id === skillId,
  );
  if (idx < 0 || idx >= order.length - 1) return null;

  const next = order[idx + 1];
  return {
    gradeId: next.grade.id,
    topicId: next.topic.id,
    skillId: next.skill.id,
    worksheetId: "1",
    href: worksheetPath(next.grade.id, next.topic.id, next.skill.id, "1"),
    label: `${next.skill.name} — Worksheet 1`,
  };
}