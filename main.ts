// Deterministic one-line late-for-work excuse entry.
// No network, randomness, clock, or input is used; the line never changes.
// The program only creates /output and writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — HR scheduled my exit interview before my entrance, and I had to prove I still worked here.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
