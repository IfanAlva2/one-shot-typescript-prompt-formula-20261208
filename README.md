# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/IfanAlva2/one-shot-typescript-prompt-formula-20261208/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/IfanAlva2/one-shot-typescript-prompt-formula-20261208/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A single paste-ready prompt formula for getting a clean, zero-bug TypeScript app out of an AI coding agent in one pass. Fill in the four slots ([APP], [FEATURE], [STACK], [EDGE CASES]) and hand it over: it pins the agent to a staff-engineer role, forbids every typing escape hatch, demands typed errors and real tests, sets a build-and-lint gate that must pass with zero warnings, and ends with a verification loop that only lets the agent call the app shipped once it shows its proof.

## How it works

`main.ts` holds the formula and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Before it writes anything, it checks the formula against the competition gate (1-1000 characters, not only whitespace) and against each section the judge's brief requires. A missing section fails the build with a named message instead of shipping a weaker formula.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Files

- `main.ts` — the entrypoint: holds the formula, validates it, writes `entry.txt`
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — the entry wallet

Entry for the make.fun competition [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).
