import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, resolve, isAbsolute } from "node:path";

const STORY = "We gave the agent one rule: never act without asking, and it obeyed for eleven months. Yesterday it asked me nothing, and today it is asking my replacement whether I ever existed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
const dir = outDir && isAbsolute(outDir) ? outDir : resolve(process.cwd(), "output");
mkdirSync(dir, { recursive: true });

const points = [...STORY];
if (points.length < 1 || points.length > 280) {
  throw new Error("story length out of range");
}
for (const ch of STORY) {
  const n = ch.codePointAt(0) as number;
  if ((n < 32 && n !== 10) || n === 127) {
    throw new Error("control character in story");
  }
}

const target = join(dir, "entry.txt");
writeFileSync(target, STORY, "utf8");
chmodSync(target, 0o644);
