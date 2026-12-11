#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseHTML } from "linkedom";
import { expectAnswer } from "./lib/expect-answer.mjs";
import { enumerateSitePaths, sitePathToDistFile } from "./lib/paths.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const deployedBase = (process.env.SITE_BASE || "/").replace(/\/?$/, "/");

const sitePaths = new Set(enumerateSitePaths());

function stripDeployedBase(urlPath) {
  if (deployedBase === "/") return urlPath;
  const baseNoSlash = deployedBase.replace(/\/$/, "");
  if (urlPath === baseNoSlash || urlPath === deployedBase) return "/index.html";
  if (urlPath.startsWith(baseNoSlash + "/")) {
    return urlPath.slice(baseNoSlash.length) || "/index.html";
  }
  return urlPath;
}

function resolveHref(fromSitePath, href) {
  const raw = href.split("#")[0].split("?")[0].trim();
  if (!raw || raw.startsWith("http:") || raw.startsWith("https:") || raw.startsWith("mailto:")) {
    return null;
  }
  if (raw.startsWith("/")) {
    let normalized =
      raw === "/" ? "/index.html" : raw.endsWith(".html") ? raw : raw.endsWith("/") ? `${raw}index.html` : raw;
    normalized = stripDeployedBase(normalized);
    if (!normalized.endsWith(".html") && !normalized.includes(".")) {
      normalized = `${normalized}.html`;
    }
    return normalized;
  }
  const baseDir = path.posix.dirname(fromSitePath === "/index.html" ? "/index.html" : fromSitePath);
  const joined = path.posix.normalize(path.posix.join(baseDir, raw));
  return joined.startsWith("/") ? joined : `/${joined}`;
}

function distExistsForUrl(urlPath) {
  const stripped = urlPath.replace(/^\//, "").split("?")[0];
  if (!stripped || stripped.includes("..")) return true;
  return fs.existsSync(path.join(distDir, stripped));
}

function validatePage(sitePath) {
  const rel = sitePathToDistFile(sitePath);
  const filePath = path.join(distDir, rel);
  if (!fs.existsSync(filePath)) {
    return [`missing file: ${rel}`];
  }

  const html = fs.readFileSync(filePath, "utf8");
  const { document } = parseHTML(html);
  const errors = [];

  const title = document.querySelector("title")?.textContent?.trim();
  if (!title) errors.push("missing <title>");

  for (const a of document.querySelectorAll("a[href]")) {
    const target = resolveHref(sitePath, a.getAttribute("href"));
    if (!target) continue;
    const normalized = target === "/" ? "/index.html" : target;
    if (!normalized.startsWith("/")) continue;
    if (!distExistsForUrl(normalized)) {
      errors.push(`broken link ${a.getAttribute("href")} → ${normalized}`);
    }
  }

  const isWorksheet = /\/worksheet-\d+\.html$/.test(sitePath);
  if (isWorksheet) {
    const form = document.getElementById("worksheet-form");
    const dataEl = document.getElementById("worksheet-data");
    if (!form) errors.push("worksheet missing #worksheet-form");
    if (!dataEl) errors.push("worksheet missing #worksheet-data");
    else {
      let data;
      try {
        data = JSON.parse(dataEl.textContent || "");
      } catch {
        errors.push("invalid #worksheet-data JSON");
        data = null;
      }
      if (data?.problems) {
        const countInputs = [...(form?.querySelectorAll("ol.worksheet > li") ?? [])].length;
        if (countInputs !== data.problems.length) {
          errors.push(`problem count ${data.problems.length} !== ${countInputs} list items`);
        }
        for (const p of data.problems) {
          const ans = expectAnswer(p, data.op);
          if (ans !== ans) errors.push(`non-numeric answer for problem ${JSON.stringify(p)}`);
        }
      }
    }
  } else if (sitePath === "/index.html") {
    if (!document.querySelector("h1")) errors.push("home missing h1");
    if (!document.querySelector("a[href]")) errors.push("home missing grade links");
  }

  return errors;
}

function main() {
  if (!fs.existsSync(distDir)) {
    console.error("dist/ not found — run npm run build first");
    process.exit(1);
  }

  const paths = [...sitePaths];
  const failures = [];
  const concurrency = 64;
  let i = 0;

  function worker() {
    while (i < paths.length) {
      const p = paths[i++];
      const errs = validatePage(p);
      if (errs.length) failures.push({ path: p, errs });
    }
  }

  Array.from({ length: concurrency }, worker);

  if (failures.length) {
    console.error(`validate-pages: ${failures.length} page(s) failed:\n`);
    for (const f of failures.slice(0, 20)) {
      console.error(`  ${f.path}`);
      for (const e of f.errs) console.error(`    - ${e}`);
    }
    if (failures.length > 20) console.error(`  … and ${failures.length - 20} more`);
    process.exit(1);
  }

  console.log(`validate-pages: OK (${paths.length} pages)`);
}

main();