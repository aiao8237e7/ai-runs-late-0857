import * as fs from "node:fs";

const line = "Sorry I'm late — I was on time in three parallel timelines; this one must be the beta timeline.";

// Self-check the house gate before writing: one line, 1–140 UTF-8 chars.
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error("entry must be a single line of 1-140 characters");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
