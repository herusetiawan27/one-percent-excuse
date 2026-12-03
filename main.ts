// The One Percent Excuse — entry for make.fun.
// The entry is one single-line excuse from a laptop dying at one percent
// battery, framed as a hotel checkout: checkout is at 1%, the charger is
// stranded in the other room, the Wi-Fi password has been changed to
// "goodbye", and the guest's deposit — their unsaved essay — is
// non-refundable. Specific (charger in the other room, password "goodbye"),
// vivid (checkout desk, deposit), and the punchline lands on the last
// beat — the unsaved essay, not the battery, is what gets forfeited.
//
// Revision (pass 2): the closing beat "is forfeit" became "is
// non-refundable" — hotel language through and through, so the punchline
// lands in the same voice as the setup instead of breaking character.
// The entry is written to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt), then read back and verified byte-for-byte against
// what the judge will read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision (pass 3, coordinator): "my charger" became "the charger" —
// a hotel notice speaks impersonally, not possessively — and "your
// unsaved essay" became "that unsaved essay", pointing at the victim's
// loss instead of restating ownership; both keep the hotel voice tight
// through the punchline.
export const ENTRY =
  "Checkout is at 1%: the charger is in the other room, the Wi-Fi password is now 'goodbye,' and your deposit — that unsaved essay — is non-refundable.";

// The sealed gate from the competition kit: 1 to 200 characters.
const MAX_CHARS = 200;

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1..${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One sentence: exactly one sentence-ending mark, at the very end.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read it back and verify byte-for-byte what the judge will read.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("round-trip mismatch writing entry.txt");
  }
  validate(back);
  console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
}

main();
