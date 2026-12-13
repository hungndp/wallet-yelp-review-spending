// Your Wallet's One-Line Yelp Review of Your Spending (make.fun micro)
// One line, 174 characters (gate: 1-199). Written fresh for this bounty;
// deterministic: the same bytes on every run, no input, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ 1 star, would not be carried again: 9 years I held his rent, receipts and lucky $2; at 9:14pm his phone died mid-tap on Priya's $63 tacos, I sat in his coat—Priya paid.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
