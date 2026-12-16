// Load-Bearing Excuse: The One-Line Contest — a make.fun entry.
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry is this one line: the temporary fix that quietly
// acquired dependents, a dashboard, and an on-call pager rotation,
// so removing it has become a migration, not a cleanup.
const line =
  "That 'temporary' fix now has dependents, a dashboard, and a pager rotation — removing it isn't cleanup, it's a migration with witnesses.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
