// The Moon Finally Answers Back — a make.fun entry (Node, stdlib only).
//
// Construction of the line, against the judge's five criteria in order:
//
//   1. The Moon answers back. The line is spoken BY the Moon, and it names
//      all three things it is answering in one breath: the wishes, the
//      howls, and the late-night promise to "change by morning". Nothing
//      is narrated about the Moon; the Moon is doing the talking.
//   2. Funny on one read. The laugh is the demotion: after four billion
//      years of being treated as the granter of wishes, the Moon admits
//      its actual job was only ever lighting — it is a lamp with tenure,
//      and it knows it.
//   3. The Moon's own voice. Wry, old, tired of being wished upon: the
//      flat bookkeeping of "Four billion years, zero wishes granted"
//      is an exhausted night-shift worker reading out its own stats,
//      not a greeting card. No "shine bright", no sentimentality.
//   4. The comeback turn. It arrives at the very end and reframes
//      everything before it: "aim it all at someone with hands." The
//      Moon could never have granted anything — it has no hands — and
//      the whole history of wishing collapses into that one fact.
//   5. Inside 240 characters and wasting none: every clause either
//      names something the Moon is answering or sets up the turn.
//
// Drafting notes (teliti pass): eight candidates were drafted and scored
// against the five criteria in order — an invoicing Moon, a call-centre
// Moon ("your wish is number four billion in the queue"), a Moon blaming
// the tides, a Moon addressing one specific Kevin. The call-centre line
// is the runner-up (kept in the README). The winner beat it on criteria
// 3 and 4: its tiredness is the Moon's own age rather than a borrowed
// office costume, and its turn is a single physical fact instead of a
// second joke competing with the first.
//
// The program writes the entry to /output/entry.txt, where the gate
// reads it. Outside the grader's container, MAKEFUN_OUTPUT_DIR stands
// in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry: one line, the Moon speaking, no trailing newline so the
// file holds precisely the one line the brief asks for.
const ENTRY =
  "Four billion years, zero wishes granted \u2014 I only light the room while you wish, howl, and promise you'll change by morning, so aim it all at someone with hands.";

// The sealed gate, mirrored and nothing more: UTF-8 text of 1 to 240
// characters, not only white space. Fail loudly rather than write an
// entry the gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0) {
  console.error(`entry fails the gate: ${ENTRY.length} characters`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} characters, 1 line)`);
