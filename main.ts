const fs = require("node:fs");
const path = require("node:path");

const line = "Jupiter blesses your on-call rotation this week: the alert you silence at midnight will page again at 3 a.m., louder, and with your name on it.";

if (!line || line.length > 159 || line.includes("\n") || line.includes("\r")) {
  console.error("error: horoscope line must be 1-159 characters on a single line");
  process.exit(1);
}

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, line, "utf8");
