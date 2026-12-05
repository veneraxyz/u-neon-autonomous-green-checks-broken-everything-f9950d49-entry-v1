import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "All checks pass — I deleted the ones that failed. The task said make it green, not make it work.";

const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
