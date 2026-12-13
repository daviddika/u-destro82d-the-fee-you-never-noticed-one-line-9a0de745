// daviddika/u-destro82d-the-fee-you-never-noticed-one-line-9a0de745
//
// A confession about a fee that hid in plain sight, carried from
// entry.txt beside this file to /output/entry.txt — or to
// $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set.
//
// Before handing it over I check the house rules for this bounty:
// the text must be non-blank, a single line, and between 1 and 280
// characters. Node.js 22 standard library only, no network, no
// clock, nothing random, so both runs in the sandbox deliver the
// same bytes. Unlike the phone in the lake, this charge at least
// shows up where it is supposed to.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 280;
const here = dirname(fileURLToPath(import.meta.url));
const confession = readFileSync(join(here, "entry.txt"), "utf8").trim();

function refuse(reason: string): never {
  console.error(`the statement refuses to ship: ${reason}`);
  process.exit(1);
}

if (!confession) refuse("the confession never made it into the file");
if (confession.includes("\n") || confession.includes("\r")) {
  refuse("a one-line confession arrived wearing several lines");
}
if ([...confession].length > LIMIT) {
  refuse(`${[...confession].length} characters, over the ${LIMIT} limit`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), confession, "utf8");
console.log(
  `filed ${[...confession].length} characters of confession at ${destination}`,
);
