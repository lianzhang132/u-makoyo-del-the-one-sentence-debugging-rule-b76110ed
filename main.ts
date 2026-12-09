// The One-Sentence Debugging Rule
// Writes one debugging rule for developers and AI coding agents
// to /output/entry.txt, and prints the same line to stdout.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "When a bug only shows up sometimes, stop re-running it and freeze the inputs instead — same seed, same data, same order — until the flake turns into a failure with a cause you can see.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, RULE + "\n", "utf8");
chmodSync(entryPath, 0o644);
console.log(RULE);
