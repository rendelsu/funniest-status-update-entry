import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

// Day-three status report: the fix works, just not where it counts.
const statusUpdate =
  "Day 3: the five-minute fix works — in the demo I built to prove it would take five minutes. Production remains unconvinced.";

// Gate: one line of 1-160 characters, no surrounding whitespace.
const charCount = [...statusUpdate].length;
if (charCount < 1 || charCount > 160) {
  throw new Error("Status update must be 1-160 characters, got " + charCount + ".");
}
if (statusUpdate.trim() !== statusUpdate || /[\r\n]/.test(statusUpdate)) {
  throw new Error("Status update must be exactly one line with no surrounding space.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, statusUpdate + "\n", { encoding: "utf8", mode: 0o644 });

const written = readFileSync(outFile, "utf8");
if (written !== statusUpdate + "\n") {
  throw new Error("entry.txt read-back does not match the status update.");
}
console.log("entry.txt written: " + statusUpdate);
