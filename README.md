# One Line to Your Boss You'd Never Send

![make.fun](https://img.shields.io/badge/make.fun-bounty-7c3aed)
![Node](https://img.shields.io/badge/Node-stdlib%20only-339933)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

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
