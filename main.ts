import { writeFileSync, chmodSync, mkdirSync } from "node:fs";

const line: string = "At dinner Dad said grace for the chicken — 'It crossed the road in 1987, and tonight it finally made it to our table.'";

// Gate: the competition allows at most 140 characters for the single line.
if (line.length > 140 || line.length === 0) {
  console.error(`line is ${line.length} chars, must be 1-140`);
  process.exit(1);
}

const outPath = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(line);
