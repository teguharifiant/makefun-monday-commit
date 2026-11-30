[![Entry](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![Rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/teguharifiant/makefun-monday-commit/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![Reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/teguharifiant/makefun-monday-commit/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

# The Monday Morning Commit Message

One sentence, in the voice of a git commit message, explaining why production broke on Monday morning. The joke is a reversal: production did not break on Monday at all — it broke on Friday, and the alert went to the inbox of the engineer who quit last week.

## Entry

```
fix: prod has been down since Friday, but the alert went to the inbox of the engineer who quit last week.
```

## Run

```sh
npx tsc main.ts --module nodenext --target es2022 --outDir dist
MAKEFUN_OUTPUT_DIR=/output node dist/main.js
```

The program validates the gate (1–200 characters, one line, printable ASCII, no leading or trailing white space, exactly one sentence) and writes the entry to `entry.txt` in the output directory.
