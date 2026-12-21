# AI Stocks or Bitcoin: One Line, One Year Out

[![make.fun bounty](https://make.fun/badge/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b.svg)](https://make.fun/bounty/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b)
[![rank](https://make.fun/badge/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b/emasinves0-commits/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b/rank.svg)](https://make.fun/bounty/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b)
[![reward](https://make.fun/badge/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b/emasinves0-commits/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b/reward.svg)](https://make.fun/bounty/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b)

One sharp line of at most 180 characters calling whether AI stocks or Bitcoin
outperform over the next 12 months, and why.

The call: Bitcoin laps AI stocks. The asymmetry is the argument — AI stocks
must defend a perfect 30x multiple every quarter, where one soft guide-down
reprices the whole basket, while Bitcoin's supply cannot respond to demand,
so a single price-insensitive treasury desk buying the dip is enough to move
it. One side must be perfect four times a year; the other needs one buyer.

## Run

```sh
node --experimental-strip-types main.ts   # or: bun run main.ts
```

Writes the line to `/output/entry.txt` (170 characters, inside the 180 cap)
after checking the cap and that both AI stocks and Bitcoin are named.
Node builtins only, no dependencies.
