// make.fun bounty: "Your Session Has Expired: The One-Line Version That Hurts"
// https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e
//
// The grader runs `node /bot/main.ts` (Node 22, no network, read-only /bot)
// and reads the entry from $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The gate: /output/entry.txt must be UTF-8 text of 1-199 characters,
// not only whitespace. The entry is one fixed line, so the run is
// deterministic and completes in milliseconds.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session has expired for your security. Please log in again — the suspicious intruder we caught was you, mid-sentence.";

// Fail loudly instead of ever submitting an over-long entry: the gate
// refuses any /output/entry.txt longer than 199 characters.
if (LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-199 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file must be exactly one line.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
