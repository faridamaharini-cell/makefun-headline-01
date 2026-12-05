// The Headline From Crypto's Last Day — make.fun entry.
// Writes one newspaper headline to /output/entry.txt (gate: 1–200 chars).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Script-relative anchor: this entry reads no input files, but every path
// below is built from the script location, never from the working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

// The headline: an obituary-style death notice. Crypto dies young (17);
// the holders' denial ("just a dip") is the dark joke. Newspaper voice:
// all caps, semicolon join, no explanation.
const HEADLINE = "CRYPTO DIES AT 17; HOLDERS INSIST IT'S JUST A DIP";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, HEADLINE, "utf8");
console.log(`wrote ${outPath}: ${HEADLINE.length} chars`);

// Read back and verify: the gate requires UTF-8 text of 1–200 chars,
// not only whitespace. Fail loudly instead of shipping a bad file.
const written = readFileSync(outPath, "utf8");
if (written.length < 1 || written.length > 200 || /^\s*$/.test(written)) {
  console.error(`invalid entry: ${written.length} chars`);
  process.exit(1);
}
console.log(`verified ${outPath}: ${written.length} chars, valid`);
console.log(HEADLINE);
