#!/usr/bin/env node
import { readFile, readdir } from "node:fs/promises";
import { join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const errors = [];
const required = [
  "SKILL.md",
  "manifest.json",
  "CHANGELOG.md",
  "SOURCES.md",
  "checklist.md",
  "references/visual-language.md",
  "references/roblox-implementation.md",
  "references/panel-recipes.md",
  "references/reference-library.md",
  "examples/README.md",
  "examples/rewards-panel.md",
  "examples/stats-panel.md"
];

for (const path of required) {
  try { await readFile(join(root, path), "utf8"); }
  catch { errors.push(`Missing required file: ${path}`); }
}

let manifest;
try {
  manifest = JSON.parse(await readFile(join(root, "manifest.json"), "utf8"));
} catch {
  errors.push("manifest.json is not valid JSON");
}

if (manifest) {
  for (const key of ["schemaVersion", "name", "version", "displayName", "description", "entrypoint", "license", "compatibility", "tags", "references"]) {
    if (!(key in manifest)) errors.push(`manifest.json is missing "${key}"`);
  }
  if (manifest.entrypoint !== "SKILL.md") errors.push('manifest.entrypoint must be "SKILL.md"');
  for (const path of [manifest.entrypoint, ...(manifest.references ?? [])]) {
    try { await readFile(join(root, path), "utf8"); }
    catch { errors.push(`Manifest path does not exist: ${path}`); }
  }
}

let skill = "";
try { skill = await readFile(join(root, "SKILL.md"), "utf8"); }
catch {}
if (skill && !skill.startsWith("---\n")) errors.push("SKILL.md must begin with YAML frontmatter");
if (skill && !/^name:\s*anime-panels\s*$/m.test(skill)) errors.push("SKILL.md name must match manifest");
if (skill && !/^version:\s*2\.0\.0\s*$/m.test(skill)) errors.push("SKILL.md version must match manifest");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.name.endsWith(".md")) {
      const text = await readFile(path, "utf8");
      const regex = /\]\(([^)]+)\)/g;
      for (const match of text.matchAll(regex)) {
        const target = match[1].split("#")[0];
        if (!target || /^[a-z]+:\/\//i.test(target) || target.startsWith("mailto:")) continue;
        const resolved = resolve(dir, target);
        if (!resolved.startsWith(root)) {
          errors.push(`Relative link escapes skill directory: ${relative(root, path)} -> ${target}`);
          continue;
        }
        try { await readFile(resolved); }
        catch { errors.push(`Broken relative link: ${relative(root, path)} -> ${target}`); }
      }
    }
  }
}

await walk(root);
if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log("Anime Panels skill structure: valid");
}
