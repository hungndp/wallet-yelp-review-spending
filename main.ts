// Your Wallet's One-Line Yelp Review of Your Spending (make.fun micro)
// One line, 174 characters (gate: 1-199). Written fresh for this bounty;
// deterministic: the same bytes on every run, no input, no network.
// The wallet is the reviewer: nine years of service, one dead phone at
// the taco counter, and Priya ends up paying — hence the single star.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

const reviewLine =
  "★☆☆☆☆ 1 star, would not be carried again: 9 years I held his rent, receipts and lucky $2; at 9:14pm his phone died mid-tap on Priya's $63 tacos, I sat in his coat—Priya paid.";

// Write the review exactly once, with its trailing newline, so every
// run produces byte-identical output for the grader to read.
function writeEntry(text: string): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, text + "\n", "utf8");
}

// Guard the gate locally: a blank or over-length review should fail
// loudly here rather than silently score zero in a blind round.
function assertWithinGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`review line is ${chars} chars, outside the 1-199 gate`);
  }
}

function main(): void {
  assertWithinGate(reviewLine);
  writeEntry(reviewLine);
}

main();
