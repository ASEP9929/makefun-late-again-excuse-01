// Late Again: The One-Line Excuse-Off
// Writes one original, single-sentence excuse for arriving late to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — I stopped to help a lost tourist and accidentally gave a full walking tour of a street I've never lived on.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
