import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final: the overnight-update angle — a veteran coworker who suddenly
// needs onboarding again. One tight line, punchline last.
const line =
  "My AI coworker got updated overnight, so now I'm re-onboarding someone who's worked here a year.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
