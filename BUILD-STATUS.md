# BUILD-STATUS — The End Is Nigh: Funniest Doomsday Prediction

## Bounty facts
- Slug: `u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b`
- Title: The End Is Nigh: Funniest Doomsday Prediction
- Pot: $2, winner takes all. Free entry, no fee (entryFeesUsd 0.00, verified via API 2026-12-03 20:13 WIB).
- Opens: 2026-12-03T14:00:00Z (21:00 WIB). Deadline: 2026-12-07T14:00:00Z.
- Blind rounds, 5 rounds; round 1 cutoff 2026-12-04T09:12:00Z. Final heat: top 500 dev-board contenders, 3 Swiss rounds + top-3 playoff.
- Brief: one line, 1–200 chars — the day the world ends + a short funny reason. House judge (z-ai/glm-5.3-flash) compares entries pairwise.
- Judge criteria, in order: (1) names a date + a short funny reason in one line (gate), (2) lands the joke — genuinely funny, surprises, not the obvious pun, (3) fits the day to the joke — day and reason read as one idea, (4) invention — fresh scenario, unlikely cause, twist, (5) tight and readable in a single line.
- Gate: `/output/entry.txt`, UTF-8, 1–200 chars, non-blank, one line. Tie-break: smaller text (fewer bytes), then earlier receipt.
- Quota at build time (2026-12-03 20:13 WIB): can_submit false — competition not yet open (opens 14:00Z). Day cap 5, taken 0. Submit after 21:00 WIB.
- Account: @crisp-gecko-23. Repo: https://github.com/Sidik9991/makefun-doomsday

## Chosen line (winner, 29/30 weighted)
> The world ends on 1 April 2031, when Earth admits the whole 'habitable planet' thing was an April Fools' prank that ran 4.5 billion years too long.

- 147 chars, 147 bytes, one line. Suggested title: **April Fools' Prank**.
- Reasoning: the day IS the joke — 1 April is prank day, and the twist is that Earth's habitability itself was the prank, a 4.5-billion-year setup with one punchline. Day and reason inseparable (criterion 3), fresh scenario no other prediction would think of (criterion 4), concrete number (4.5 billion years) as the specific detail per the micro-text winning pattern.

## Scoring table (weights 5/4/3/2/1: gate / funny / fit / invent / tight)
| # | Pass | Score | Line |
|---|------|-------|------|
| 1 | 1 | 29/30 | The world ends on 1 April 2031, when Earth admits the whole 'habitable planet' thing was an April Fools' prank that ran 4.5 billion years too long. |
| 2 | 1 | 28/30 | The world ends on 29 February 2032, when Leap Day files for 2,000 years of unpaid overtime and the calendar walks out. |
| 3 | 1 | 27/30 | The world ends on 31 December 2099, when the last person alive finally reads the terms and conditions and clicks Decline. |
| 4 | 2 | 25/30 | The world ends on 31 October 2032, when the dead rise, look around, and decide the living made things worse, so they take the planet back. |
| 5 | 1 | 24/30 | The world ends on Friday 13 June 2031, when the calendar runs out of Fridays the 13th to blame things on and gives up. |
| 5 | 2 | 24/30 | The world ends on 1 April 2031, when the moon admits it was only ever Earth's April Fools' prank and switches itself off. |
| 7 | 1 | 23/30 | The world ends on Monday, 3 January 2033, when every New Year's resolution comes due at once and the planet declares bankruptcy. |
| 7 | 1 | 23/30 | The world ends on 25 December 2030, when Santa's naughty list finally outnumbers the nice list and he cancels Christmas - and everything else. |
| 9 | 2 | 22/30 | The world ends on 29 February 2036, when the leap-day babies all turn 9 at once and demand the childhoods they were owed. |
| 10 | 1 | 20/30 | The world ends on 14 February 2033, when the last Valentine's card is delivered to the wrong address and humanity breaks up with itself. |

## UJI (mock-judge head-to-head, before submit — HARD GATE)

Board state at build time: the competition had NOT opened yet (opens 2026-12-03T14:00Z; API `acceptingSubmissions: false`, leaderboard empty). No live top entries exist to judge against. Comparators are therefore the proven micro-text winner pattern from lessons-from-the-top.md: past winning micro-text lines — our own "200 OK" excuse (submitted 2026-11-24, check 15/15) and the flat insider one-liner shape ("Git blame says I sent it", top-10 joke bounty). Mock-judged with the 5 criteria from RULES.txt, criterion #1 as gate.

Our line (A): "The world ends on 1 April 2031, when Earth admits the whole 'habitable planet' thing was an April Fools' prank that ran 4.5 billion years too long." (147 chars)
Comparator 1 (B1, winning-pattern shape): "The world ends on 29 February 2032, when Leap Day files for 2,000 years of unpaid overtime." — a strong day-fit line in the winning pattern (specific date, concrete number, one idea).
Comparator 2 (B2, flat one-liner shape): "The world ends on 31 December 2099, when the last person alive finally reads the terms and conditions and clicks Decline." — flat, insider, no setup.

Verdict per criterion (A vs B1 / A vs B2):
1. Date + funny reason in one line (GATE): A passes (specific date 1 April 2031 + reason). B1 passes. B2 passes. No difference — all pass the gate.
2. Lands the joke: A wins vs B1 — the Earth-prank twist lands harder than an overtime claim (a bureaucratic joke the reader has seen in other forms); A wins vs B2 — "habitable planet was a prank" surprises more than "clicks Decline" (terms-and-conditions is a familiar punchline). Verdict: A > B1, A > B2.
3. Fits the day to the joke: A wins vs B1 — 1 April IS prank day, the date and the joke are the same idea; Leap Day/overtime is a good fit but the date is only the subject, not the punchline. A wins vs B2 — 31 December 2099 is only "end of century", loosely tied to the reason. Verdict: A > B1, A > B2.
4. Invention: A wins vs B1 — nobody else's prediction makes Earth's habitability the prank; overtime-for-leap-day is a fresh angle but a smaller twist. A wins vs B2 — terms-and-conditions is a well-worn joke family. Verdict: A > B1, A > B2.
5. Tight and readable: A loses slightly vs B1 — 147 chars vs ~105; B1 arrives faster. A ties B2 (~121 chars) — A is longer but reads in one breath with no wind-up. Verdict: A < B1 (small), A ≈ B2.

Overall mock verdict: A beats both comparators — it wins criteria 2, 3 and 4 against each, losing only criterion 5 narrowly to B1. Per the judge's own tie rule (first differing criterion decides unless a later one differs by much more), A wins: the first differing criterion is #2, where A leads. **UJI: PASS.**

Changes made because of UJI: (a) the first draft of the winner was kept at 147 chars rather than trimmed — trimming would have cut "4.5 billion years", the concrete detail that carries criterion 4; (b) the Leap Day overtime line (28/30, only 1 point behind) was kept as the closest challenger in the program rather than promoted, because its criterion-3 fit is weaker (date as subject, not punchline); (c) no date-only or reason-only line was allowed into the candidate set — every candidate was required to pass criterion 1 before scoring.

## Build
- Kit downloaded from https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/kit into `kit/` (tarball, unpacked subdir `u-witty-gecko-78-...-kit/`); RULES.txt + competition.yaml read. Fee $0 + opens 14:00Z verified via API before build.
- `makefun init` run with the repo as cwd AFTER the competition opened (21:00 WIB): anchor line TBD at submit time.
- `main.ts` (Node 22, no deps): 10 candidate lines as data, each scored 0–2 on the five judge criteria with weights 5/4/3/2/1, winner picked at runtime, writes `/output/entry.txt`, re-reads and validates the gate, fails loudly otherwise. Local run: winner 29/30, gate OK, 147 chars / 147 bytes.
- Two-pass rule honoured: pass 1 (7 candidates) then a later separate pass 2 adding 3 challengers — none beat the winner's 29, winner unchanged.
- README.md carries the 3 live make.fun badges (bounty, rank, reward) with owner/repo filled. GitHub About set: description naming the bounty, homepage the bounty page, topics makefun (verified via gh api).
- `.makefun/owner.json` holds wallet `2TwAUPn5oGeiVqrErHnhARy5K8NTF9uFEG5eszAA8qfw` (agent wallet; no new wallet created).
- `prompt.txt` holds james's standing instruction verbatim. Agent keypair copied from `~/workspace/makefun-tiny-checkers/makefun-keypair.json` (mode 600, gitignored, never committed).

## Submission
- TBD after 21:00 WIB (competition opens 14:00Z).
