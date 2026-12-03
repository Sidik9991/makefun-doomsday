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
// Two passes, composed fresh in this session: pass 1 scores 7 candidates;
// pass 2 adds 3 challengers that only displace the pass-1 winner if they
// score strictly higher. Weekdays verified against the calendar where a
// weekday is named (Friday 13 August 2032 is a Friday).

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
    text: "The world ends on 15 April 2031, when the taxman audits Earth and seizes the atmosphere over 4.5 billion years of undeclared income.",
    scores: { gate: 2, funny: 2, fit: 2, invent: 2, tight: 2 },
    pass: 1,
  },
  {
    text: "The world ends on 1 January 2032, when the planet's New Year's resolution is to stop existing — and it actually keeps one for once.",
    scores: { gate: 2, funny: 2, fit: 2, invent: 2, tight: 1 },
    pass: 1,
  },
  {
    text: "The world ends on 2 February 2032, when the groundhog sees its shadow and orders six more weeks of winter — forever.",
    scores: { gate: 2, funny: 2, fit: 2, invent: 1, tight: 2 },
    pass: 1,
  },
  {
    text: "The world ends on 1 April 2031, when every calendar on Earth flips to 'just kidding' at once — and means it.",
    scores: { gate: 2, funny: 2, fit: 2, invent: 1, tight: 2 },
    pass: 1,
  },
  {
    text: "The world ends on 25 December 2030, when the last present under the tree turns out to be the receipt for the planet — and someone kept it.",
    scores: { gate: 2, funny: 2, fit: 1, invent: 2, tight: 1 },
    pass: 1,
  },
  {
    text: "The world ends on 29 February 2032, when Leap Day turns up four years late, finds no one saved it a seat, and leaves with the planet.",
    scores: { gate: 2, funny: 1, fit: 2, invent: 2, tight: 1 },
    pass: 1,
  },
  {
    text: "The world ends on Friday 13 August 2032, when Friday the 13th finally lives up to its reputation and nobody is even surprised.",
    scores: { gate: 2, funny: 1, fit: 2, invent: 1, tight: 2 },
    pass: 1,
  },
];

// Pass 2 — three challengers, judged after pass 1.
const challengers: Candidate[] = [
  {
    text: "The world ends on 21 December 2031, when the shortest day of the year decides not to come back.",
    scores: { gate: 2, funny: 1, fit: 2, invent: 2, tight: 2 },
    pass: 2,
  },
  {
    text: "The world ends on 31 December 2031, when the countdown hits zero and the Times Square ball just keeps falling.",
    scores: { gate: 2, funny: 1, fit: 2, invent: 1, tight: 2 },
    pass: 2,
  },
  {
    text: "The world ends on 14 February 2032, when Cupid's arrow misses, hits the planet instead, and love finally does us in.",
    scores: { gate: 2, funny: 1, fit: 2, invent: 1, tight: 1 },
    pass: 2,
  },
];

// Tie-break, per the competition's own rule: on equal score the smaller
// text (fewer bytes) wins; a still-equal length keeps the earlier
// candidate (earlier receipt). A challenger only displaces the incumbent
// if it beats it on score, or ties on score and is shorter.
function byteLen(t: string): number {
  return Buffer.byteLength(t, "utf8");
}

function beats(a: Candidate, b: Candidate): boolean {
  if (total(a.scores) !== total(b.scores)) return total(a.scores) > total(b.scores);
  return byteLen(a.text) < byteLen(b.text);
}

function pick(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    if (beats(c, best)) best = c;
  }
  return best;
}

const pass1Winner = pick(candidates);
let winner = pass1Winner;
for (const c of challengers) {
  if (beats(c, winner)) winner = c;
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
