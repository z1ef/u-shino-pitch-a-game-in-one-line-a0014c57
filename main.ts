import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: one line, 131 characters. MOTHLIGHT names the game, the porch
// light is both the guide home and the thing that kills you, and the night
// the light goes out is the moment of play.
const PITCH =
  "In MOTHLIGHT, you play a moth: the porch light guides you home, burns you alive if you touch it, and tonight someone turned it off.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The gate requires 1-140 characters, a single line, not only whitespace.
// Fail loudly here instead of shipping an invalid entry.
if (PITCH.length < 1 || PITCH.length > 140 || PITCH.includes("\n")) {
  throw new Error(`pitch must be one line of 1-140 characters, got ${PITCH.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
