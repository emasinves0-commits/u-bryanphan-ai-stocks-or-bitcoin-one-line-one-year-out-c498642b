// AI Stocks or Bitcoin: One Line, One Year Out
// One sharp line, at most 180 characters, calling the next 12 months.
//
// The asymmetry the line is built on: AI stocks must defend a perfection
// multiple every single quarter — one soft guide-down reprices the whole
// basket. Bitcoin's supply cannot respond to demand, so a single
// price-insensitive buyer (one treasury desk) is enough to move it.
// One side must be perfect four times a year; the other needs one buyer.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "AI stocks get four chances a year to miss perfection at 30x earnings; Bitcoin needs " +
  "one treasury desk bidding for supply that cannot grow. Bitcoin laps them in 12 months.";

if (line.length > 180) {
  throw new Error(`entry line is ${line.length} characters, over the 180 cap`);
}
if (!line.includes("AI stocks") || !line.includes("Bitcoin")) {
  throw new Error("entry line must name both AI stocks and Bitcoin");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
