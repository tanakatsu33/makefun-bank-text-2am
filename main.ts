import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = "BANK ALERT, 2:00 a.m.: your $0.00 purchase was declined for insufficient funds — even your dreams are overdrafting, and the fee for finding out is $35.";

// Count Unicode code points rather than UTF-16 code units.
const characterCount = Array.from(entry).length;
if (characterCount < 1 || characterCount > 179) {
  throw new Error("Entry must contain between 1 and 179 characters.");
}
if (/[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry + "\n", "utf8");
