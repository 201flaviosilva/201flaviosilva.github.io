import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUTPUT = path.join(ROOT, "dist");
const OUTPUT_PROJECTS = "s";
const PROJECTS = [{ path: "game", build: "dist" }];

try {
  await rm(OUTPUT, { recursive: true, force: true });
  console.log(`✅ Successfully deleted the ${OUTPUT} folder.`);

  const pdfDir = path.join(ROOT, "PDF");
  await cp(pdfDir, OUTPUT, { recursive: true, force: true });
  console.log(`✅ Copied all contents from "${pdfDir}" to "${OUTPUT}"`);

  for (const project of PROJECTS) {
    const sourceDir = path.join(ROOT, project.path, project.build);
    const targetDir = path.join(OUTPUT, OUTPUT_PROJECTS, project.path);

    await mkdir(path.dirname(targetDir), { recursive: true });
    await cp(sourceDir, targetDir, { recursive: true, force: true });
    console.log(`✅ Successfully copied "${sourceDir}" to "${targetDir}"`);
  }
} catch (err) {
  console.error("❌ Error building the deploy folder:", err);
  process.exitCode = 1;
}