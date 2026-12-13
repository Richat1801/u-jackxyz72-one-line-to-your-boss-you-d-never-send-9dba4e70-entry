# One Line to Your Boss You'd Never Send

[![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/Richat1801/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/Richat1801/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)

Entry for the make.fun bounty **"One Line to Your Boss You'd Never Send"**
($2, deadline 2026-12-14T12:10:00Z): one line, at most 200 characters, that
you would say to your boss if there were no consequences — judged pairwise on
humour, specificity, and relatability.

## How it works

`main.ts` (Node, standard library only, deterministic, no network) holds
eleven original candidate lines, each naming an exact boss moment — the
11:47pm cc-all, the 4:58pm Friday "quick sync", the denied-PTO beach photos.
Each candidate is scored against the published criteria (specificity markers
like clock times and quoted boss-speak, a punchline turn, relatable
typed-and-deleted situations, direct no-consequences honesty, and a penalty
for generic work jokes and sprawl). The highest-scoring line is written to
`/output/entry.txt`.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Output is byte-identical across runs.
