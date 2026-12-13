// Wallet Yelp micro, v2: the reviewer is the wallet itself, seams
// splitting in his pocket while its slots keep feeding a meditation
// subscription he opened once — then Maya covers his dinner.
// Deterministic by construction: no input, no network, same bytes
// every run. 174 characters, inside the 1-199 gate.
import { mkdirSync, writeFileSync } from "node:fs";

const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 199;
const OUTPUT_FILENAME = "entry.txt";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const starVerdict = "★☆☆☆☆ 1 star, seams splitting in his pocket:";
const subscriptionGripe =
  "19 months my slots fed a $12.99 meditation app opened once,";
const dinnerSting =
  "yet he told Maya he was too broke for her $18 dinner—she covered him.";

const reviewLine = [starVerdict, subscriptionGripe, dinnerSting].join(" ");

// Persist the review with one trailing newline; creating the output
// directory first keeps a bare grader sandbox from failing the run.
function persistReview(text: string): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/${OUTPUT_FILENAME}`, `${text}\n`, "utf8");
}

// Fail loudly on a blank or over-length line here, rather than
// silently scoring zero when the sealed gate reads the file.
function checkGate(text: string): void {
  const charCount = Array.from(text).length;
  const insideGate = charCount >= GATE_MIN_CHARS && charCount <= GATE_MAX_CHARS;
  if (!insideGate) {
    throw new Error(
      `wallet review is ${charCount} chars; gate is ${GATE_MIN_CHARS}-${GATE_MAX_CHARS}`,
    );
  }
}

function run(): void {
  checkGate(reviewLine);
  persistReview(reviewLine);
}

run();
