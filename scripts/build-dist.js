import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUTPUT = path.join(ROOT, "dist");

// CV page, served at the site root: only the files it loads at runtime
const CV = {
  dir: "PDF",
  files: ["index.html", "app.js", "translations.js", "style.css", "FlavioSticker.png"],
};

// Built projects, served under /s/<name>
const PROJECTS = [{ name: "game", build: "game/dist" }];

try {
  await rm(OUTPUT, { recursive: true, force: true });
  await mkdir(path.join(OUTPUT, "s"), { recursive: true });

  for (const file of CV.files) {
    await cp(path.join(ROOT, CV.dir, file), path.join(OUTPUT, file));
  }
  console.log(`✅ CV: ${CV.files.join(", ")} → dist/`);

  for (const project of PROJECTS) {
    await cp(path.join(ROOT, project.build), path.join(OUTPUT, "s", project.name), { recursive: true });
    console.log(`✅ ${project.name}: ${project.build} → dist/s/${project.name}`);
  }
} catch (err) {
  console.error("❌ Error building dist/:", err);
  process.exitCode = 1;
}