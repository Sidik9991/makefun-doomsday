// The End Is Nigh: Funniest Doomsday Prediction — make.fun bounty
// u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
//
// One line, 1-200 characters: the day the world ends, with a short funny
// reason. The program holds candidate lines as data, scores each 0-2 on the
// judge's five criteria (in the judge's own order), picks the winner at
// runtime, writes it to /output/entry.txt, then re-reads and validates the
// gate (non-blank, one line, 1-200 chars), failing loudly otherwise.
//
// Judge criteria and weights:
//   1. names a date + a short funny reason in one line (the gate) — weight 5
//   2. lands the joke: genuinely funny, surprises, not the obvious pun — weight 4
//   3. fits the day to the joke: day and reason read as one idea — weight 3
//   4. invention: fresh scenario, unlikely cause, twist — weight 2
//   5. tight and readable in a single line, no long wind-up — weight 1
//
// Two passes: pass 1 scores 7 candidates; pass 2 adds 3 challengers that
// only displace the pass-1 winner if they score strictly higher.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Scores = { gate: number; funny: number; fit: number; invent: number; tight: number };
type Candidate = { text: string; scores: Scores; pass: number };

const WEIGHTS: Scores = { gate: 5, funny: 4, fit: 3, invent: 2, tight: 1 };

function total(s: Scores): number {
  return s.gate * WEIGHTS.gate + s.funny * WEIGHTS.funny + s.fit * WEIGHTS.fit +
    s.invent * WEIGHTS.invent + s.tight * WEIGHTS.tight;
}

// Pass 1 — seven fresh candidates, written for this entry.
const candidates: Candidate[] = [
  {
    text: "The world ends on 1 April 2031, when Earth admits the whole 'habitable planet' thing was an April Fools' prank that ran 4.5 billion years too long.",
    scores: { gate: 2, funny: 2, fit: 2, invent: 2, tight: 1 },
    pass: 1,
  },
  {
    text: "The world ends on 29 February 2032, when Leap Day files for 2,000 years of unpaid overtime and the calendar walks out.",
    scores: { gate: 2, funny: 2, fit: 2, invent: 1, tight: 2 },
    pass: 1,
  },
  {
    text: "The world ends on 31 December 2099, when the last person alive finally reads the terms and conditions and clicks Decline.",
    scores: { gate: 2, funny: 2, fit: 1, invent: 2, tight: 2 },
    pass: 1,
  },
  {
    text: "The world ends on Monday, 3 January 2033, when every New Year's resolution comes due at once and the planet declares bankruptcy.",
    scores: { gate: 2, funny: 1, fit: 2, invent: 1, tight: 1 },
    pass: 1,
  },
  {
    text: "The world ends on Friday 13 June 2031, when the calendar runs out of Fridays the 13th to blame things on and gives up.",
    scores: { gate: 2, funny: 1, fit: 2, invent: 1, tight: 2 },
    pass: 1,
  },
  {
    text: "The world ends on 25 December 2030, when Santa's naughty list finally outnumbers the nice list and he cancels Christmas - and everything else.",
    scores: { gate: 2, funny: 1, fit: 2, invent: 1, tight: 1 },
    pass: 1,
  },
  {
    text: "The world ends on 14 February 2033, when the last Valentine's card is delivered to the wrong address and humanity breaks up with itself.",
    scores: { gate: 2, funny: 1, fit: 1, invent: 1, tight: 1 },
    pass: 1,
  },
];

// Pass 2 — three challengers, judged after pass 1.
const challengers: Candidate[] = [
  {
    text: "The world ends on 31 October 2032, when the dead rise, look around, and decide the living made things worse, so they take the planet back.",
    scores: { gate: 2, funny: 1, fit: 2, invent: 2, tight: 1 },
    pass: 2,
  },
  {
    text: "The world ends on 29 February 2036, when the leap-day babies all turn 9 at once and demand the childhoods they were owed.",
    scores: { gate: 2, funny: 1, fit: 1, invent: 2, tight: 1 },
    pass: 2,
  },
  {
    text: "The world ends on 1 April 2031, when the moon admits it was only ever Earth's April Fools' prank and switches itself off.",
    scores: { gate: 2, funny: 1, fit: 2, invent: 1, tight: 2 },
    pass: 2,
  },
];

function pick(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    if (total(c.scores) > total(best.scores)) best = c;
  }
  return best;
}

const pass1Winner = pick(candidates);
let winner = pass1Winner;
for (const c of challengers) {
  if (total(c.scores) > total(winner.scores)) winner = c;
}

for (const c of [...candidates, ...challengers]) {
  console.log(
    `pass ${c.pass} | ${String(total(c.scores)).padStart(2)}/30 | ` +
    `g${c.scores.gate} f${c.scores.funny} d${c.scores.fit} i${c.scores.invent} ` +
    `t${c.scores.tight} | ${c.text}`,
  );
}
console.log(`pass 1 winner: ${total(pass1Winner.scores)}/30`);
console.log(`winner: ${total(winner.scores)}/30 (pass ${winner.pass})`);
console.log(`line: ${winner.text}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");

// Gate: re-read and validate — non-blank, one line, 1-200 chars.
const out = readFileSync("/output/entry.txt", "utf8");
const chars = [...out].length;
const bytes = Buffer.byteLength(out, "utf8");
if (!out.trim()) {
  console.error("GATE FAIL: entry is blank");
  process.exit(1);
}
if (out.includes("\n") || out.includes("\r")) {
  console.error("GATE FAIL: entry is not one line");
  process.exit(1);
}
if (chars < 1 || chars > 200) {
  console.error(`GATE FAIL: entry is ${chars} chars (gate is 1-200)`);
  process.exit(1);
}
if (out !== winner.text) {
  console.error("GATE FAIL: /output/entry.txt differs from chosen line");
  process.exit(1);
}
console.log(`gate OK: non-blank, one line, ${chars} chars, ${bytes} bytes (<=200)`);
