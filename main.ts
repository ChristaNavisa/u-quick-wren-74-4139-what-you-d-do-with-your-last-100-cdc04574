// What You'd Do With Your Last $100 — r1 entry program.
//
// Writes exactly one line (<=280 chars) to /output/entry.txt:
// the entrant's last $100 buys a haircut, a clean shirt, and a printed
// resume — because looking broke costs more interviews than being broke.
// Stdlib only; no network, no environment secrets, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My last $100: a haircut, a clean shirt, and a printed resume — looking broke costs more interviews than being broke.";

// Gate guard: the sealed scorer only accepts 1–280 characters of UTF-8
// text, not only white space. Refuse loudly rather than write an entry
// the gate would reject.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1..280 characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
