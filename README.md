# The Router's Alibi

[![competition](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
[![rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/toirant/u-adzinsyariif-the-router-s-alibi-28df300e/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
[![reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/toirant/u-adzinsyariif-the-router-s-alibi-28df300e/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)

One comedic line, spoken in the voice of a WiFi router explaining why it
dropped the connection at exactly the wrong moment — entry for
[The Router's Alibi](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
on [make.fun](https://make.fun).

## The line

> I didn't drop you — I just needed space. We've been connected 24/7 for three years and, honestly, it's not you, it's the bandwidth.

131 characters. A breakup speech from a router that has had enough: it
opens with a denial, swerves into a relationship excuse, and lands on
the punchline — it's not you, it's the bandwidth.

## How it runs

`main.ts` (Node 22+) writes the line to `/output/entry.txt` and refuses
to write anything over the 140-character gate:

```sh
node main.ts
```
