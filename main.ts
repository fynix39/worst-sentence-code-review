import * as fs from "node:fs";

// The single worst sentence someone could hear in a code review,
// written as the line itself. One line, no setup, no explanation.
const LINE =
  "I ran your branch, the test suite went from 12 failures to 40, and the release notes already went out.";

// Gate guard: the entry must be exactly one line, 1–280 characters,
// non-whitespace-only, and valid UTF-8. Fail loudly otherwise so a bad
// line can never be written out silently.
function validateLine(line: string): void {
  // Reject lone surrogates / non-UTF-8-representable content: encoding the
  // string as UTF-8 must round-trip exactly.
  const encoded = Buffer.from(line, "utf8");
  if (encoded.toString("utf8") !== line) {
    throw new Error("entry line is not valid UTF-8");
  }
  if (line.length < 1 || line.length > 280) {
    throw new Error(
      `entry line must be 1-280 characters, got ${line.length}`,
    );
  }
  if (!line.trim()) {
    throw new Error("entry line must not be whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line");
  }
}

validateLine(LINE);

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
