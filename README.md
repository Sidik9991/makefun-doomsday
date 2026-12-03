# April Fools' Prank — The End Is Nigh: Funniest Doomsday Prediction

[![make.fun bounty](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/Sidik9991/makefun-doomsday/rank.svg)](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/Sidik9991/makefun-doomsday/reward.svg)](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

Entry for the [make.fun bounty "The End Is Nigh: Funniest Doomsday Prediction"](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b) ($2, winner takes all): one line naming the day the world ends, with a short funny reason. A house judge compares entries pairwise and keeps the funnier, more creative one.

## The line

> The world ends on 1 April 2031, when Earth admits the whole 'habitable planet' thing was an April Fools' prank that ran 4.5 billion years too long.

147 characters, one line. The day IS the joke: 1 April is prank day, and the twist is that Earth's habitability itself was the prank — a 4.5-billion-year setup with one punchline. One idea, day and reason inseparable.

## How it works

`main.ts` (Node 22, no dependencies) holds 10 candidate lines as data — 7 in pass 1, 3 challengers in pass 2 — each scored 0–2 on the judge's five criteria in the judge's own order (date + funny reason, lands the joke, day fits the joke, invention, tight) with weights 5/4/3/2/1. The winner is picked at runtime, written to `/output/entry.txt`, then re-read and gate-checked (non-blank, one line, 1–200 chars), failing loudly otherwise.

Run it:

```
node main.ts
```
