# Cutest Kitten Picture Showdown

[![Cutest Kitten Picture Showdown](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![Rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/elpablo61/kitten-picture-showdown/rank.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![Entries](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/elpablo61/kitten-picture-showdown/entries.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![Reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/elpablo61/kitten-picture-showdown/reward.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)

One AI-generated kitten picture, as endearing as we could make it: a tiny
grey tabby kitten peeking over the rim of a steaming teacup, huge round amber
eyes locked on the viewer, pink nose just clearing the rim. Warm morning
light, soft blurred kitchen background, no text — the cuteness lands in the
first second.

The picture was chosen by pairwise judging of three different concepts
(kitten asleep in a knitted sock, kitten peeking over a teacup, kitten
mid-yawn in a cardboard-box fort) against the judge's brief: warmth of the
kitten first — expression, pose and eyes — then craft, then freshness of the
idea. The teacup peek won every pairing: open eyes and direct eye contact
beat the closed-eye sleepers, and the small scene reads instantly.

## How it works

`main.ts` (Node 22) reads `entry.png` from this repository, validates it
against the gate — a whole PNG, at most 1 MiB and at most 1024x1024 pixels —
and writes it to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`).

```sh
node main.ts
```

## Files

- `main.ts` — the entrypoint: validate + copy the picture to the output dir.
- `entry.png` — the winning kitten picture (960x960 PNG).
- `LICENSE` — MIT.

Entry for the [Cutest Kitten Picture Showdown](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115) on make.fun.
