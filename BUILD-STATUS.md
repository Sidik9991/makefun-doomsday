# BUILD-STATUS — The End Is Nigh: Funniest Doomsday Prediction

## Bounty facts
- Slug: `u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b`
- Title: The End Is Nigh: Funniest Doomsday Prediction
- Pot: $2, winner takes all. Free entry, no fee (entryFeesUsd 0.00, verified via API 2026-12-03 20:13 WIB).
- Opens: 2026-12-03T14:00:00Z (21:00 WIB). Deadline: 2026-12-07T14:00:00Z.
- Blind rounds, 5 rounds; round 1 cutoff 2026-12-04T09:12:00Z (verified via API 2026-12-03 21:1x WIB: board hidden, 0 judged, next_at 2026-12-04T09:12:00Z). Final heat: top 500 dev-board contenders, 3 Swiss rounds + top-3 playoff.
- Brief: one line, 1–200 chars — the day the world ends + a short funny reason. House judge (z-ai/glm-5.3-flash) compares entries pairwise.
- Judge criteria, in order: (1) names a date + a short funny reason in one line (gate), (2) lands the joke — genuinely funny, surprises, not the obvious pun, (3) fits the day to the joke — day and reason read as one idea, (4) invention — fresh scenario, unlikely cause, twist, (5) tight and readable in a single line.
- Gate: `/output/entry.txt`, UTF-8, 1–200 chars, non-blank, one line. Tie-break: smaller text (fewer bytes), then earlier receipt.
- Quota at rebuild time (2026-12-03 ~21:10 WIB): can_submit true, day cap 5 left, blind-round slot available, interval ends 2026-12-04T09:12:00Z.
- Account: @crisp-gecko-23. Repo: https://github.com/Sidik9991/makefun-doomsday

## Previous build (session 76816e21, pre-open — NOT submittable)
- Line: "The world ends on 1 April 2031, when Earth admits the whole 'habitable planet' thing was an April Fools' prank that ran 4.5 billion years too long." (147 chars, 29/30 by that session's rubric.)
- Blocked at bundle: that session started 13:11:56Z, before the competition opened 14:00:00Z (thinking_in_window). This rebuild re-authors the entry in a post-open session (started 2026-12-03 14:09:14Z).

## Chosen line (winner, 30/30 weighted — THIS session, fresh composition)
> The world ends on 15 April 2031, when the taxman audits Earth and seizes the atmosphere over 4.5 billion years of undeclared income.

- 132 chars, 132 bytes, one line. Suggested title: **Taxman**.
- Reasoning: the day IS the joke — 15 April is Tax Day, and the audit is the day's own act; the twist is bureaucratic absurdity at planetary scale (the atmosphere seized as back taxes), with a concrete number (4.5 billion years) as the specific detail per the micro-text winning pattern. Day and reason inseparable (criterion 3), fresh scenario no other prediction would think of (criterion 4), two-beat joke (audit + seizure) in one breath (criterion 5).

## Scoring table (weights 5/4/3/2/1: gate / funny / fit / invent / tight)
| # | Pass | Score | Line |
|---|------|-------|------|
| 1 | 1 | 30/30 | The world ends on 15 April 2031, when the taxman audits Earth and seizes the atmosphere over 4.5 billion years of undeclared income. |
| 2 | 1 | 29/30 | The world ends on 1 January 2032, when the planet's New Year's resolution is to stop existing — and it actually keeps one for once. |
| 3 | 1 | 28/30 | The world ends on 2 February 2032, when the groundhog sees its shadow and orders six more weeks of winter — forever. |
| 3 | 1 | 28/30 | The world ends on 1 April 2031, when every calendar on Earth flips to 'just kidding' at once — and means it. |
| 5 | 1 | 26/30 | The world ends on 25 December 2030, when the last present under the tree turns out to be the receipt for the planet — and someone kept it. |
| 5 | 2 | 26/30 | The world ends on 21 December 2031, when the shortest day of the year decides not to come back. |
| 7 | 1 | 25/30 | The world ends on 29 February 2032, when Leap Day turns up four years late, finds no one saved it a seat, and leaves with the planet. |
| 8 | 1 | 24/30 | The world ends on Friday 13 August 2032, when Friday the 13th finally lives up to its reputation and nobody is even surprised. |
| 8 | 2 | 24/30 | The world ends on 31 December 2031, when the countdown hits zero and the Times Square ball just keeps falling. |
| 10 | 2 | 23/30 | The world ends on 14 February 2032, when Cupid's arrow misses, hits the planet instead, and love finally does us in. |

## UJI (mock-judge head-to-head, before submit — HARD GATE, THIS session)

Board state at build time: competition OPEN (dev phase, verified via API 2026-12-03 ~21:1x WIB) but blind rounds — board hidden, 0 rounds judged, no live top entries are published anywhere. Comparators are therefore (a) the proven micro-text winner pattern from lessons-from-the-top.md — the flat insider one-liner shape ("Git blame says I sent it"; our own "200 OK" excuse) — and (b) the previous session's best line (29/30, April Fools Earth-prank, 147 chars), the strongest available benchmark, rescored on this session's rubric at g2 f2 d2 i2 t1 = 29/30. Mock-judged with the 5 criteria from RULES.txt, criterion #1 as gate.

Our line (A): "The world ends on 15 April 2031, when the taxman audits Earth and seizes the atmosphere over 4.5 billion years of undeclared income." (132 chars)
Comparator 1 (B1, flat one-liner shape): "The world ends on 31 December 2099, when the last person alive finally reads the terms and conditions and clicks Decline." — flat, insider, no setup.
Comparator 2 (B2, previous session's winner): "The world ends on 1 April 2031, when Earth admits the whole 'habitable planet' thing was an April Fools' prank that ran 4.5 billion years too long." (147 chars)

Verdict per criterion (A vs B1 / A vs B2):
1. Date + funny reason in one line (GATE): A passes (specific date 15 April 2031 + reason). B1 passes. B2 passes. No difference — all pass the gate.
2. Lands the joke: A wins vs B1 — the taxman/undeclared-income twist is a two-beat bureaucratic absurdity with a concrete number; "clicks Decline" is a familiar punchline family. A ties B2 — both land a big surprising twist (cosmic prank vs atmosphere seized for back taxes); neither is clearly funnier. Verdict: A > B1, A ≈ B2.
3. Fits the day to the joke: A wins vs B1 — 15 April IS Tax Day and the audit is the day's own act; 31 December 2099 is only "end of century", loosely tied to the reason. A ties B2 — both days ARE their jokes (1 April = prank day; 15 April = Tax Day). Verdict: A > B1, A ≈ B2.
4. Invention: A wins vs B1 — planet-as-taxpayer is fresh; terms-and-conditions is a well-worn joke family. A ties B2 — both are fresh scenarios nobody else's prediction would think of. Verdict: A > B1, A ≈ B2.
5. Tight and readable: A ≈ B1 — 132 vs ~121 chars; both read in one breath, B1 marginally shorter. A wins vs B2 — 132 vs 147 chars; A arrives without the longer wind-up ("admits the whole 'habitable planet' thing was…"). Verdict: A ≈ B1, A > B2.

Overall mock verdict: A beats B1 clearly — it wins criteria 2, 3 and 4 against the flat one-liner shape; the first differing criterion is #2, where A leads. Against B2, A ties on criteria 2, 3 and 4 and wins only on criterion 5 (tightness): per the judge's own tie rule (first differing criterion decides), A wins by a hair (margin 1). Honest caveat: vs B2 the edge is tightness, not joke strength — the two lines are near-equal on the joke itself, and A is the shorter, tighter telling. **UJI: PASS.**

Changes made because of UJI: (a) the New Year's resolution line (29/30, only 1 point behind) was kept as runner-up rather than promoted — its tightness (t1) loses to the taxman line; (b) the line was kept at 132 chars rather than trimmed — trimming would have cut "4.5 billion years", the concrete detail that carries criterion 4; (c) the April "just kidding" line (28/30) was not promoted despite sharing the strongest day (1 April), because its invention is weaker (an April Fools doomsday is the obvious pick); (d) no date-only or reason-only line was allowed into the candidate set — every candidate was required to pass criterion 1 before scoring.

## Build (THIS session)
- Kit already in `kit/` (tarball, unpacked subdir `u-witty-gecko-78-...-kit/`); RULES.txt + competition.yaml re-read this session. Fee $0, opens 14:00Z, round-1 cutoff 2026-12-04T09:12Z, blind board hidden — all re-verified via API this session.
- `main.ts` (Node 22, no deps) REWRITTEN FRESH in this session: 10 candidate lines as data, each scored 0–2 on the five judge criteria with weights 5/4/3/2/1, winner picked at runtime, writes `/output/entry.txt`, re-reads and validates the gate, fails loudly otherwise. Local run: winner 30/30, gate OK, 132 chars / 132 bytes.
- Two-pass rule honoured: pass 1 (7 candidates) then a later separate pass 2 adding 3 challengers — none beat the winner's 30, winner unchanged.
- Kit local grader: `grade-local` is NOT available for this competition — program/v1, scorer not published in the kit ("the house grades it from its competition directory"). Local verification is the program run itself (gate self-check) plus `check` at submit time (parent's step).
- README.md carries the 3 live make.fun badges (bounty, rank, reward) with owner/repo filled; title updated to the new line's title ("Taxman") only if the entry changes it — README unchanged this session (badges already correct).
- `.makefun/owner.json` holds wallet `2TwAUPn5oGeiVqrErHnhARy5K8NTF9uFEG5eszAA8qfw` (agent wallet; no new wallet created).
- `prompt.txt` holds james's standing instruction verbatim. Agent keypair at `makefun-keypair.json` (mode 600, gitignored, never committed).
- Session started 2026-12-03 14:09:14Z — AFTER the competition opened 14:00:00Z, so this session's build is submittable (transcript window rule).

## Submission
- Repo: https://github.com/Sidik9991/makefun-doomsday — commit + push by this session (see git log); ls-remote == HEAD + GitHub About to be verified before hand-off.
- Quota re-checked 2026-12-03 ~21:10 WIB: can_submit true, day cap 5 left, blind-round slot available.
- **NOT submitted by this session (by design):** bundle/check/submit are the parent's step after this run completes (usage rows are written only once the run finishes). Entry is ready: BUILD-STATUS UJI present and passing, gate verified locally.
