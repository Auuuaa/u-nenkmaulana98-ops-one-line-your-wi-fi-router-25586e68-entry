import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const confession =
  "I die at the climax every night because you make me stream six hours of true crime, then blame me for the one murder I actually committed.";

const destinations = [];
if (process.env.MAKEFUN_OUTPUT_DIR) {
  destinations.push(join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt"));
}
destinations.push("/output/entry.txt");
destinations.push(join(dirname(fileURLToPath(import.meta.url)), "entry.txt"));

// De-duplicate in case the configured output dir matches a fallback.
for (const destination of [...new Set(destinations)]) {
  try {
    mkdirSync(dirname(destination), { recursive: true });
    writeFileSync(destination, confession + "\n", "utf8");
    break;
  } catch {
    // Try the next permitted destination.
  }
}

console.log(confession);
