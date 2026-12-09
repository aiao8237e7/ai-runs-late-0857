import * as fs from "node:fs";

const line = "Sorry I'm late — I was on time in three parallel timelines, just not this one.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
