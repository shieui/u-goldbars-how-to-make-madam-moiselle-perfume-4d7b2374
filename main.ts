// Entry for make.fun competition u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374
// "How to Make Madam Moiselle Perfume" — a short DIY recipe for an original
// "inspired by" recreation of the scent from its public notes.
// Node 22 stdlib only: no external packages, no network, no child processes,
// no reading files outside the repo. Deterministic output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const RECIPE =
  "Madam Moiselle DIY: 20% oils in alcohol — top: orange, mandarin, bergamot, orange blossom; heart: Turkish rose, jasmine, ylang ylang, mimosa; base: patchouli, white musk, vanilla, vetiver, tonka, opoponax. Macerate 4 weeks; shake weekly. Patch-test; never use undiluted.";

const rawOutputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (rawOutputDir !== undefined && rawOutputDir.trim().length === 0) {
  console.error("error: MAKEFUN_OUTPUT_DIR is set but empty");
  process.exit(1);
}
const outPath = rawOutputDir
  ? join(resolve(rawOutputDir), "entry.txt")
  : "/output/entry.txt";

// Strict validation: fail loudly, never silently write a bad file.
if (RECIPE.length === 0 || RECIPE.trim().length === 0) {
  console.error("error: recipe text is empty or whitespace-only");
  process.exit(1);
}
if (RECIPE.length > 280) {
  console.error(
    `error: recipe text is ${RECIPE.length} characters, over the 280-character gate`,
  );
  process.exit(1);
}
// The gate counts characters, so control characters or a stray NUL would
// corrupt the entry even at a legal length; reject them outright.
if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(RECIPE)) {
  console.error("error: recipe text contains control characters");
  process.exit(1);
}

const payload = RECIPE + "\n";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, payload, "utf8");

// Read back what was written and verify byte identity before exiting:
// a partial or re-encoded write must fail loudly, never pass silently.
const written = readFileSync(outPath);
if (!written.equals(Buffer.from(payload, "utf8"))) {
  console.error(
    `error: read-back of ${outPath} does not match the recipe byte for byte`,
  );
  process.exit(1);
}
console.log(`wrote ${RECIPE.length} characters to ${outPath}`);
