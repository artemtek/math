import catalog from "../../src/data/catalog.json" with { type: "json" };

/** Site paths (leading slash, `.html` suffix) for static `build.format: 'file'`. */
export function enumerateSitePaths() {
  const paths = ["/index.html"];
  for (const grade of catalog.grades) {
    paths.push(`/${grade.id}.html`);
    for (const topic of grade.topics) {
      paths.push(`/${grade.id}/${topic.id}.html`);
      for (const skill of topic.skills) {
        paths.push(`/${grade.id}/${topic.id}/${skill.id}.html`);
        for (let w = 1; w <= 10; w++) {
          paths.push(`/${grade.id}/${topic.id}/${skill.id}/worksheet-${w}.html`);
        }
      }
    }
  }
  return paths;
}

export function sitePathToDistFile(sitePath) {
  if (sitePath === "/" || sitePath === "/index.html") return "index.html";
  return sitePath.replace(/^\//, "");
}