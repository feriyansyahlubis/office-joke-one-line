/**
 * One-Line Office Joke Laugh-Off — entry program.
 *
 * Writes exactly one original office joke, one line, to /output/entry.txt
 * with NO trailing newline, after validating the competition gate
 * (UTF-8, 1–200 characters, not whitespace-only, single line) and then
 * verifying the file by a byte-exact read-back.
 *
 * Node 22, no dependencies. Run: `node main.ts`
 * (On Node 22.6–22.17: `node --experimental-strip-types main.ts`.)
 *
 * The output path honours OUTPUT_PATH for local testing; the default is
 * the competition path /output/entry.txt.
 */

import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "I asked HR for help with my workload \u2014 they took notes, nodded sympathetically, and assigned me the notes.";

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function fail(message: string): never {
  throw new Error(`entry gate failed: ${message}`);
}

function validateGate(joke: string): void {
  // 1–200 characters (counted as Unicode code points, as the gate counts text).
  const length = [...joke].length;
  if (length < 1 || length > 200) {
    fail(`length ${length} is outside the 1–200 character gate`);
  }
  // Not whitespace-only, and no leading/trailing whitespace padding
  // (every character of a 200-char budget must work for the joke).
  if (joke.trim().length === 0) {
    fail("text is only whitespace");
  }
  if (joke !== joke.trim()) {
    fail("text has leading or trailing whitespace");
  }
  // Exactly one line: no CR or LF anywhere.
  if (/[\r\n]/.test(joke)) {
    fail("text contains a line break");
  }
  // No control characters or invisible format characters: they are
  // invisible to a reader, count against the budget, and could make the
  // entry look different to the gate than to the judge.
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f\u00ad\u200b-\u200f\u202a-\u202e\u2060\ufeff]/.test(joke)) {
    fail("text contains a control or invisible character");
  }
  // Must be encodable as UTF-8 (a lone surrogate would break the gate).
  const bytes = Buffer.from(joke, "utf8");
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  if (decoded !== joke) {
    fail("text does not round-trip through strict UTF-8");
  }
}

function main(): void {
  validateGate(JOKE);

  const bytes = Buffer.from(JOKE, "utf8");
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, bytes);

  // Read-back verification: the file on disk must be byte-identical to
  // what we intended to write, with no trailing newline or BOM added.
  // The size check catches any extra bytes even if the content compare
  // were ever skipped; the byte compare catches any substitution.
  if (statSync(OUTPUT_PATH).size !== bytes.length) {
    fail(
      `read-back size ${statSync(OUTPUT_PATH).size} differs from intended ${bytes.length} bytes`,
    );
  }
  const onDisk = readFileSync(OUTPUT_PATH);
  if (!onDisk.equals(bytes)) {
    fail("read-back bytes differ from the intended joke");
  }
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(onDisk);
  if (decoded !== JOKE) {
    fail("read-back text differs from the intended joke");
  }

  console.log(
    `OK: wrote ${onDisk.length} bytes (${[...JOKE].length} chars) to ${OUTPUT_PATH}`,
  );
}

main();
