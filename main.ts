import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star. Pretty from orbit, but the heating's stuck on, the ice caps are melting into the carpet, and the landlord hasn't replied in 4.5 billion years.";

// Gate: the entry must be 1–159 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1–159 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
