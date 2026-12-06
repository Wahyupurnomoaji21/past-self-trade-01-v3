# One Line to Your Past Self Before That Trade

[![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![Rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/Wahyupurnomoaji21/past-self-trade-01-v3/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![Reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/Wahyupurnomoaji21/past-self-trade-01-v3/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

Entry for the make.fun bounty
[One Line to Your Past Self Before That Trade](https://make.fun/bounty/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966):
one line to your past self, right before one specific trade — the
sharpest line, the one most likely to actually stop the trade.

## The entry

> Past me, don't short Volkswagen at €210 — Porsche owns the float, it hits €1,005 by Friday, and you'll be the guy who funded the $30 billion loss.

A short, not a long: shorting Volkswagen at €210 in October 2008, days
before Porsche's cornered float sent VW to €1,005 — briefly the most
valuable company on Earth — and short sellers lost around $30 billion
in total. The punchline is not the money, it is who pays for it: you.
146 characters, 152 bytes UTF-8 (153 bytes in the file including the
trailing newline).

## How it works

`main.ts` is a deterministic Node program: no network, no clock, no
randomness. It checks the line against the gate (exactly one line,
1–280 characters, no leading or trailing whitespace, not whitespace
only) and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `./output`
next to the script when the variable is unset), followed by a single
trailing newline. It reads the file back byte-for-byte and fails loudly
if anything on disk differs from what it meant to write.

## Run

```sh
node main.ts
```

Or with an explicit output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Every run produces byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
