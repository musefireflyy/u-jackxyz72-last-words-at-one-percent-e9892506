// Last Words at One Percent — the last words of a phone battery at 1%.
// The program writes the entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I warned you at 20%, I begged you at 10%, and you still opened one more video. This is on you.";

// The gate allows 1 to 200 characters; fail loudly instead of
// submitting an over-long line that would score 0.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, cap is 200`);
}

// The judge reads one line of plain text: no label, no stage
// direction, no second line doing the work. Guard that shape too.
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

// Why this line: first-person battery, specific about the real
// warnings (20%, 10%), petty blame for the one-more-video habit,
// and a punch ("This is on you.") a reader wants to send to a friend.

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
