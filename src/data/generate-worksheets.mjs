import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { curriculum } from "./curriculum.mjs";
import { makeWorksheetProblems } from "./problem-recipes.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const skillsDir = path.join(here, "skills");

function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(...parts) {
  let seed = 0;
  for (const p of parts) {
    for (const ch of String(p)) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  }
  return seed || 1;
}

function skillFileName(gradeId, topicId, skillId) {
  return `${gradeId}-${topicId}-${skillId}.json`;
}

fs.mkdirSync(skillsDir, { recursive: true });

function writeIfChanged(file, text) {
  const next = text.endsWith("\n") ? text : text + "\n";
  try {
    if (fs.readFileSync(file, "utf8") === next) return false;
  } catch {
    // missing file
  }
  fs.writeFileSync(file, next);
  return true;
}

const catalog = { grades: [] };
const written = new Set();
let changed = 0;

for (const grade of curriculum.grades) {
  const catalogGrade = { id: grade.id, name: grade.name, topics: [] };

  for (const topic of grade.topics) {
    const catalogTopic = { id: topic.id, name: topic.name, skills: [] };

    topic.skills.forEach((skill, skillIndex) => {
      const file = skillFileName(grade.id, topic.id, skill.id);
      const rand = mulberry32(hashSeed(grade.id, topic.id, skill.id));

      const worksheets = Array.from({ length: 10 }, (_, i) => {
        const worksheetNum = i + 1;
        return {
          id: String(worksheetNum),
          name: `Worksheet ${worksheetNum}`,
          op: skill.op,
          problems: makeWorksheetProblems(rand, skill, worksheetNum, topic.skills, skillIndex),
        };
      });

      const skillPath = path.join(skillsDir, file);
      if (
        writeIfChanged(
          skillPath,
          JSON.stringify(
            {
              gradeId: grade.id,
              topicId: topic.id,
              skillId: skill.id,
              skillName: skill.name,
              topicName: topic.name,
              gradeName: grade.name,
              worksheets,
            },
            null,
            2,
          ),
        )
      ) {
        changed += 1;
      }
      written.add(file);

      catalogTopic.skills.push({ id: skill.id, name: skill.name, op: skill.op, file });
    });

    catalogGrade.topics.push(catalogTopic);
  }

  catalog.grades.push(catalogGrade);
}

for (const name of fs.readdirSync(skillsDir)) {
  if (name.endsWith(".json") && !written.has(name)) fs.unlinkSync(path.join(skillsDir, name));
}

if (writeIfChanged(path.join(here, "catalog.json"), JSON.stringify(catalog, null, 2))) changed += 1;
if (writeIfChanged(path.join(here, "curriculum.json"), JSON.stringify({ grades: curriculum.grades }, null, 2))) changed += 1;

const skillCount = catalog.grades.reduce((n, g) => n + g.topics.reduce((m, t) => m + t.skills.length, 0), 0);
console.log(changed ? `Updated ${changed} worksheet file(s) (${skillCount} skills)` : `Worksheet JSON unchanged (${skillCount} skills)`);