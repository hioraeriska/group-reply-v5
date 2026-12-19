// Writes the single group-chat-ending reply to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  'Mom just read all 214 messages, screenshotted the worst one, and sent it to Dad with one word: "Discuss."';

const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).filter(Boolean).length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry length ${chars} outside 1-280`);
}
if (words > 25) {
  throw new Error(`entry word count ${words} exceeds 25`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
