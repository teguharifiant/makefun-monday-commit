// The Monday Morning Commit Message
// make.fun bounty u-carbon-forge-the-monday-morning-commit-message-e1c0ff59
// One sentence, in the voice of a git commit message, explaining why
// production broke on Monday morning. Written from scratch in this session.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "fix: prod has been down since Friday, but the alert went to the inbox of the engineer who quit last week.";

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

function validateGate(text: string): void {
  // Gate: /output/entry.txt is UTF-8 text of 1 to 200 characters,
  // not only white space. One sentence, one line, git commit voice.
  if (text.length < 1 || text.length > 200) {
    fail(`length ${text.length} is outside 1-200 characters`);
  }
  if (text.trim().length === 0) {
    fail("entry is only white space");
  }
  if (text !== text.trim()) {
    fail("entry has leading or trailing white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be a single line");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0) as number;
    if (code < 0x20 || code > 0x7e) {
      fail(`non-printable ASCII character U+${code.toString(16)}`);
    }
  }
  if (!text.endsWith(".")) {
    // A commit message that is one sentence ends with a full stop.
    fail("entry must be exactly one sentence ending with a period");
  }
  if (text.slice(0, -1).includes(".")) {
    fail("entry must be exactly one sentence");
  }
}

function main(): void {
  validateGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${outPath} (${ENTRY.length} characters)`);
}

main();
