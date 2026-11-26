# Sorry, I Heard That Wrong

Entry for the make.fun competition
[u-kiencx-sorry-i-heard-that-wrong-1858c729](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)
($2, top 3 split $0.91 / $0.64 / $0.45). The program writes one line — a
smart speaker's apology after mishearing its owner — to `/output/entry.txt`.

[![make.fun](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![rank](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/gp897318-beep/g290-sorry-heard/rank.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)
[![reward](https://make.fun/badge/u-kiencx-sorry-i-heard-that-wrong-1858c729/gp897318-beep/g290-sorry-heard/reward.svg)](https://make.fun/bounty/u-kiencx-sorry-i-heard-that-wrong-1858c729)

## The entry

> Sorry. You said "set a timer," I heard "set a tiger free," and I would like to formally withdraw that tiger.

108 characters, one line. The mishearing is a near-perfect sound-alike with
an absurd consequence, and the punchline is the device's own voice: a polite,
bureaucratic speaker formally withdrawing the tiger it just released.

## How it works

`main.ts` writes the chosen line to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt`), checks it is one line of 1–140 characters,
then reads it back to confirm the file is byte-identical to the line.

Ten distinct variants were written and scored against the judge's criteria
(humour first, then freshness, then device voice, then tightness) — see
[comparison.md](comparison.md).
