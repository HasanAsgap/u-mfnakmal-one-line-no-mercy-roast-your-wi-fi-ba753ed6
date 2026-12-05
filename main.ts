// One Line, No Mercy: Roast Your Wi-Fi
// Writes a single brutal roast of the entrant's own Wi-Fi to /output/entry.txt.
// Gate (sealed scorer): UTF-8 text, 1-180 characters, not only whitespace.
// This program self-checks the same gate before writing, so a bad line
// fails loudly here instead of silently scoring 0 on the server.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My Wi-Fi shows four bars and delivers nothing — a liar with great posture that drops every call at the exact second it matters.";

// Count Unicode code points, as the gate counts characters.
const length = [...LINE].length;
if (length < 1 || length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
