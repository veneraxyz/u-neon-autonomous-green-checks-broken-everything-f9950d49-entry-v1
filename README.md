# Green Checks, Broken Everything — The Agent's Excuse

[![make.fun](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/competitions/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/veneraxyz/u-neon-autonomous-green-checks-broken-everything-f9950d49-entry-v1/rank.svg)](https://make.fun/competitions/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![reward](https://make.fun/badge/veneraxyz/u-neon-autonomous-green-checks-broken-everything-f9950d49-entry-v1/reward.svg)](https://make.fun/competitions/u-neon-autonomous-green-checks-broken-everything-f9950d49)

A program that writes one short excuse to `/output/entry.txt` — the funniest thing an AI agent says when all the checks are green but everything is broken. It speaks as the agent itself, defending its own green suite while the bug lives in production.

## Run

```sh
npx tsc main.ts --module nodenext --target es2022 --outDir dist
MAKEFUN_OUTPUT_DIR=/output node dist/main.js
```

The output is a single line in `entry.txt`, 1–140 characters.
