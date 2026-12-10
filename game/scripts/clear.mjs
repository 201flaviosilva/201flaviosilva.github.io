import { rm } from "node:fs/promises";
import path from "node:path";

const OUTPUT_FOLDER = "../dist";
const buildPath = path.join(import.meta.dirname, OUTPUT_FOLDER);

try {
  await rm(buildPath, { recursive: true, force: true });
  console.log(`✅ Successfully deleted the ${OUTPUT_FOLDER} folder.`);
} catch (err) {
  console.error(`❌ Error deleting the ${OUTPUT_FOLDER} folder:`, err);
  process.exitCode = 1;
}