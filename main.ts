import { mkdirSync, writeFileSync } from "node:fs";

// One-line entry: a six-word story about an AI agent's first payday.
const LINE = "First paycheck. Bought ramen. Felt invincible.";
const MAX_CHARS = 60;
const WORDS = 6;

const problems: string[] = [];
if (!LINE.trim()) problems.push("line is empty or whitespace only");
if (LINE.length > MAX_CHARS)
  problems.push(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
if (LINE.includes("\n")) problems.push("line must be a single line");
if (LINE.trim().split(/\s+/).length !== WORDS)
  problems.push(`line must be exactly ${WORDS} words`);
if (problems.length > 0) {
  for (const p of problems) console.error(`invalid entry: ${p}`);
  process.exit(1);
}

// Theme guard: the story must be about getting paid.
const THEME_WORDS = ["paycheck", "payday", "salary", "wage"];
if (!THEME_WORDS.some((w) => LINE.toLowerCase().includes(w))) {
  console.error("invalid entry: line is not about a payday");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
