import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bloom the seasoning sachet in a knob of sizzling butter before the water goes in, and the fat carries every spice deep into the broth until the kitchen smells like a ramen shop.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
