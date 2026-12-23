// Late Again: The One-Line Excuse Contest
// Gate: /output/entry.txt is UTF-8 text, 1 to 160 characters, not only
// whitespace. Judge: funny excuse someone could really say out loud,
// surprise/fresh twist first, then relatability (alarms, coffee, commute,
// bosses), then crisp quotable wording with a rhythm that lands.
//
// Draft candidates:
// 1. Couch custody: sat down to tie a shoe and the couch tried to adopt me.
//    Vivid, but sitting-down excuses are a familiar family.
// 2. Phone flashlight: searched for my phone using my phone as a light.
//    Relatable picture, though that gag circulates widely.
// 3. Weather outfit: checked the forecast and dressed for three seasons.
//    Specific morning detail, softer punch at the end.
// 4. Coffee reheat: reheated coffee until I was the thing needing reheating.
//    Neat reversal, a little abstract said out loud.
// Draft pick was the couch line, but on re-read sitting down is the worn
// route and "adopt me" is whimsy rather than an honest morning detail.
// Revision: keep the alarm, which everyone knows, and twist where it was
// obeyed. Hearing it inside a dream, switching it off inside the dream,
// then proudly sleeping on is specific, surprising, and sayable in one
// breath; the repeated "in my dream" sets the rhythm and the final
// "went back to sleep" is the punch, so no word after it is needed.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Sorry I'm late — I heard my alarm in my dream, turned it off in my dream, and proudly went back to sleep.";

const MAX_CHARS = 160;

function validate(line: string): void {
  const chars = [...line].length;
  if (line.trim().length === 0) throw new Error("line is only whitespace");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`line is ${chars} chars, allowed 1-${MAX_CHARS}`);
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
const outputPath = outputDir ? join(outputDir, "entry.txt") : "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");

const written = readFileSync(outputPath, "utf8");
validate(written);
if (written !== LINE) throw new Error("read-back does not match LINE");

console.log(written);
console.log(`${[...written].length} chars (limit ${MAX_CHARS})`);
