// One Emoji for the Market Today — make.fun entry.
// The market today, 2026-12-06: BTC ~$43,100, down ~3% on the day and ~24%
// in five sessions after the flush to $40,833; ETH ~$1,332, down ~4.6%.
// One emoji, no words: the chart going down. That is the whole entry.
// Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `📉`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one emoji, no words, UTF-8 — exactly what the brief asks.
// Revision: header wording reviewed once more before submission; entry text unchanged.
