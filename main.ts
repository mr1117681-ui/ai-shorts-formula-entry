// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// A 30-second faceless Short, "I Let My AI Farm a Testnet While I Slept":
// one repeatable formula. The hook locks the first two seconds, the
// captions lock the words, the beats lock the watch to the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "HOOK 0-2s: 06:00 alarm, wallet $0→$4.12, voice 'My AI farmed while I slept.'",
  "CAPTIONS: word-by-word Anton, centre-low, yellow $/times.",
  "BEATS: 02:00 stake, 03:30 swap, 05:00 glitch; re-hook 'then it broke' 15s.",
  "END: balance now, 'Tomorrow buys what?'",
  "TOOLS: GPT+ElevenLabs+CapCut",
].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
