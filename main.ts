const fs = require("node:fs");
const path = require("node:path");

const MAX_CHARS = 159;

// One-line programmer horoscope: a single sentence, no line breaks, at most
// MAX_CHARS characters. It must stay exactly this line.
const line = "Jupiter blesses your on-call rotation this week: the alert you silence at midnight will page again at 3 a.m., louder, and with your name on it.";

function validate(text) {
  return (
    typeof text === "string" &&
    text.length >= 1 &&
    text.length <= MAX_CHARS &&
    !text.includes("\n") &&
    !text.includes("\r")
  );
}

if (!validate(line)) {
  console.error(
    "error: horoscope line is " + line.length + " characters; it must be 1-" + MAX_CHARS + " characters on a single line"
  );
  process.exit(1);
}

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, line, "utf8");
