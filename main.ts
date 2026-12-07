import * as fs from "node:fs";

// The single worst sentence someone could hear in a code review,
// written as the line itself. One line, no setup, no explanation.
const LINE =
  "I ran your branch, the test suite went from 12 failures to 40, and the release notes already went out.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
