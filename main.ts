import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "After three updates and a captcha, the meeting asked me to prove I'm not a robot, and honestly I'm no longer sure.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
