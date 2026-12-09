import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I had it done on time — then my laptop auto-updated, my backup drive died, and my cat sat on the charger for six hours.";

// Gate: entry.txt must be 1–140 UTF-8 characters, not only whitespace, single line.
if (
  [...entry].length < 1 ||
  [...entry].length > 140 ||
  entry.trim().length === 0 ||
  entry.includes("\n")
) {
  throw new Error(
    `entry must be 1-140 chars, single line, got ${[...entry].length} chars`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
