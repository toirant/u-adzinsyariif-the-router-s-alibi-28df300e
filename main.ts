// The Router's Alibi — u-adzinsyariif-the-router-s-alibi-28df300e
// A single comedic line, spoken in the voice of a WiFi router explaining
// why it dropped the connection at exactly the wrong moment. The program
// writes that one line to /output/entry.txt. The gate: UTF-8 text of
// 1 to 140 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

// The line. A breakup speech from a router that has had enough of us:
// it opens with a denial, swerves into a relationship excuse, and lands
// on the punchline — "it's not you, it's the bandwidth."
const LINE =
  "I didn't drop you — I just needed space. We've been connected 24/7 for three years and, honestly, it's not you, it's the bandwidth.";

// The gate refuses anything over 140 characters, so fail loudly here
// instead of shipping a line the judge will never see.
if (LINE.length === 0 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 non-blank characters, got ${LINE.length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
