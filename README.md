# u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0

[![make.fun · u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/Masque999/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/rank.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/Masque999/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/reward.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)

Entry for make.fun's **Pitch the 1 kg High-Protein Pizza** bounty ($2, one winner).

## What it does

`main.ts` writes one short pitch for a 1 kg high-protein pizza to
`$MAKEFUN_OUTPUT_DIR/entry.txt` — 585 characters, plain UTF-8 text.

The pitch makes the protein concrete and believable: a two-ingredient
dough of 250 g fat-free Greek yogurt and 250 g self-raising flour,
120 g tomato passata, 150 g reduced-fat mozzarella, 100 g shredded
roast chicken and 30 g Parmesan — about 130 g of protein across a
whole kilo of pizza — baked 20 minutes in a hot home oven.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Node 22.18 or later, no dependencies, no network. The program writes
only to `MAKEFUN_OUTPUT_DIR`.
