// One Line to Your Past Self Before That Trade — make.fun entry, v3.
//
// The program prints one line to entry.txt. It is fully deterministic:
// no network, no clock, no randomness. The same invocation always
// produces the same bytes, wherever it is started from.
//
// The line is addressed to the author's past self in October 2008,
// seconds before shorting Volkswagen at EUR 210. Porsche had quietly
// cornered the free float, so within days VW spiked to EUR 1,005 —
// briefly the most valuable company on Earth — and short sellers
// collectively lost around $30 billion. The joke is that the speaker
// is not a victim of the squeeze: he IS one of the people paying for it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Past me, don't short Volkswagen at €210 — Porsche owns the float, it hits €1,005 by Friday, and you'll be the guy who funded the $30 billion loss.";

const LIMIT = 280;

function fail(message: string): never {
  throw new Error(`entry gate: ${message}`);
}

function checkLine(line: string): void {
  if (line.length < 1) fail("empty");
  if (line.trim() === "") fail("whitespace only");
  if (/[\r\n]/.test(line)) fail("must be exactly one line");
  if (line.length > LIMIT) fail(`${line.length} chars exceeds ${LIMIT}`);
  if (line.trim() !== line) fail("leading or trailing whitespace");
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return resolve(fromEnv);
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  checkLine(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  const payload = new TextEncoder().encode(LINE + "\n");
  writeFileSync(target, payload);
  const seen = readFileSync(target);
  if (!seen.equals(payload)) {
    fail(`read-back mismatch at ${target}`);
  }
  // Exactly one trailing newline: the file must not end with two, and
  // the entry itself must contain none.
  if (seen[seen.length - 1] !== 0x0a || seen[seen.length - 2] === 0x0a) {
    fail("file must end with exactly one newline");
  }
  console.log(
    `wrote ${target} — ${LINE.length} chars, ${payload.length} bytes`,
  );
}

main();
