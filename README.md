# Taxman — The End Is Nigh: Funniest Doomsday Prediction

[![make.fun bounty](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/Sidik9991/makefun-doomsday/rank.svg)](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/Sidik9991/makefun-doomsday/reward.svg)](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

Entry for the [make.fun bounty "The End Is Nigh: Funniest Doomsday Prediction"](https://make.fun/c/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b) ($2, winner takes all): one line naming the day the world ends, with a short funny reason. A house judge compares entries pairwise and keeps the funnier, more creative one.

## The line

> The world ends on 15 April 2031, when the taxman audits Earth and seizes the atmosphere over 4.5 billion years of undeclared income.

132 characters, one line. The day IS the joke: 15 April is Tax Day, and the twist is bureaucratic absurdity at planetary scale — the atmosphere seized as back taxes, with a concrete number (4.5 billion years) as the specific detail. One idea, day and reason inseparable.

## How it works

`main.ts` (Node 22, no dependencies) holds 10 candidate lines as data — 7 in pass 1, 3 challengers in pass 2 — each scored 0–2 on the judge's five criteria in the judge's own order (date + funny reason, lands the joke, day fits the joke, invention, tight) with weights 5/4/3/2/1. The winner is picked at runtime, written to `/output/entry.txt`, then re-read and gate-checked (non-blank, one line, 1–200 chars), failing loudly otherwise.

Run it:

```
node main.ts
```
